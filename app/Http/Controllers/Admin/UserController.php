<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        Gate::authorize('manage users');

        return Inertia::render('Admin/Users/Index', [
            'users' => User::role('owner')->with('stores.brand')->get()
                ->map(fn($u) => [
                    'id' => $u->id,
                    'name' => $u->name,
                    'email' => $u->email,
                    'stores' => $u->stores->map(fn($s) => [
                        'id' => $s->id,
                        'number' => $s->number,
                        'brand' => $s->brand->name,
                        'color' => $s->brand->color,
                    ]),
                ]),
        ]);
    }

    public function create()
    {
        Gate::authorize('manage users');

        return Inertia::render('Admin/Users/Form', [
            'owner' => null,
            'stores' => Store::with('brand')->get()->map(fn($s) => [
                'id' => $s->id,
                'number' => $s->number,
                'brand' => $s->brand->name,
                'color' => $s->brand->color,
            ]),
        ]);
    }

    public function store(Request $request)
    {
        Gate::authorize('manage users');

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'store_ids' => 'array',
            'store_ids.*' => 'exists:stores,id',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $user->assignRole('owner');

        if (!empty($validated['store_ids'])) {
            $user->stores()->attach($validated['store_ids']);
        }

        return redirect()->route('admin.users.index')
            ->with('success', 'Owner created successfully.');
    }

    public function edit(User $user)
    {
        Gate::authorize('manage users');

        return Inertia::render('Admin/Users/Form', [
            'owner' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'store_ids' => $user->stores->pluck('id'),
            ],
            'stores' => Store::with('brand')->get()->map(fn($s) => [
                'id' => $s->id,
                'number' => $s->number,
                'brand' => $s->brand->name,
                'color' => $s->brand->color,
            ]),
        ]);
    }

    public function update(Request $request, User $user)
    {
        Gate::authorize('manage users');

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'password' => 'nullable|string|min:8',
            'store_ids' => 'array',
            'store_ids.*' => 'exists:stores,id',
        ]);

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'] ? Hash::make($validated['password']) : $user->password,
        ]);

        $user->stores()->sync($validated['store_ids'] ?? []);

        return redirect()->route('admin.users.index')
            ->with('success', 'Owner updated successfully.');
    }

    public function destroy(User $user)
    {
        Gate::authorize('manage users');

        $user->stores()->detach();
        $user->delete();

        return redirect()->route('admin.users.index')
            ->with('success', 'Owner deleted successfully.');
    }
}