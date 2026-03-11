<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Store;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class StoreController extends Controller
{
    public function index()
    {
        Gate::authorize('viewAny', Store::class);

        return Inertia::render('Admin/Stores/Index', [
            'stores' => Store::with('brand')->get()->map(fn($s) => [
                'id' => $s->id,
                'number' => $s->number,
                'address' => $s->address,
                'city' => $s->city,
                'state' => $s->state,
                'zip_code' => $s->zip_code,
                'brand' => ['name' => $s->brand->name, 'color' => $s->brand->color],
            ]),
        ]);
    }

    public function create()
    {
        Gate::authorize('create', Store::class);

        return Inertia::render('Admin/Stores/Form', [
            'store' => null,
            'brands' => Brand::all(['id', 'name']),
        ]);
    }

    public function store(Request $request)
    {
        Gate::authorize('create', Store::class);

        $validated = $request->validate([
            'brand_id' => 'required|exists:brands,id',
            'number' => 'required|integer|unique:stores,number',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'state' => 'required|string|max:2',
            'zip_code' => 'required|string|max:10',
        ]);

        Store::create($validated);

        return redirect()->route('admin.stores.index')
            ->with('success', 'Store created successfully.');
    }

    public function edit(Store $store)
    {
        Gate::authorize('update', $store);

        return Inertia::render('Admin/Stores/Form', [
            'store' => $store,
            'brands' => Brand::all(['id', 'name']),
        ]);
    }

    public function update(Request $request, Store $store)
    {
        Gate::authorize('update', $store);

        $validated = $request->validate([
            'brand_id' => 'required|exists:brands,id',
            'number' => 'required|integer|unique:stores,number,' . $store->id,
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'state' => 'required|string|max:2',
            'zip_code' => 'required|string|max:10',
        ]);

        $store->update($validated);

        return redirect()->route('admin.stores.index')
            ->with('success', 'Store updated successfully.');
    }

    public function destroy(Store $store)
    {
        Gate::authorize('delete', $store);

        $store->delete();

        return redirect()->route('admin.stores.index')
            ->with('success', 'Store deleted successfully.');
    }
}