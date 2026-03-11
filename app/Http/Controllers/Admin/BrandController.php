<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class BrandController extends Controller
{
    public function index()
    {
        Gate::authorize('viewAny', Brand::class);

        return Inertia::render('Admin/Brands/Index', [
            'brands' => Brand::withCount('stores')->get(),
        ]);
    }

    public function create()
    {
        Gate::authorize('create', Brand::class);

        return Inertia::render('Admin/Brands/Form', [
            'brand' => null,
        ]);
    }

    public function store(Request $request)
    {
        Gate::authorize('create', Brand::class);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:brands,slug',
            'color' => 'required|string|max:7',
        ]);

        Brand::create($validated);

        return redirect()->route('admin.brands.index')
            ->with('success', 'Brand created successfully.');
    }

    public function edit(Brand $brand)
    {
        Gate::authorize('update', $brand);

        return Inertia::render('Admin/Brands/Form', [
            'brand' => $brand,
        ]);
    }

    public function update(Request $request, Brand $brand)
    {
        Gate::authorize('update', $brand);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:brands,slug,' . $brand->id,
            'color' => 'required|string|max:7',
        ]);

        $brand->update($validated);

        return redirect()->route('admin.brands.index')
            ->with('success', 'Brand updated successfully.');
    }

    public function destroy(Brand $brand)
    {
        Gate::authorize('delete', $brand);

        $brand->delete();

        return redirect()->route('admin.brands.index')
            ->with('success', 'Brand deleted successfully.');
    }
}