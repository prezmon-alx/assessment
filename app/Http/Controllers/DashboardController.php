<?php
namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        if ($request->user()->hasRole('admin')) {
            return redirect()->route('admin.dashboard');
        }
        
        Gate::authorize('viewAny', \App\Models\Store::class);

        $user = $request->user();
        $brands = $user->brands();
        $activeBrandSlug = session('active_brand');

        $activeBrand = $brands->firstWhere('slug', $activeBrandSlug) ?? $brands->first();

        if (!$activeBrand) {
            return Inertia::render('Dashboard', [
                'brands' => [],
                'activeBrand' => null,
                'stores' => [],
            ]);
        }

        if (!$activeBrandSlug) {
            session(['active_brand' => $activeBrand->slug]);
        }

        $stores = $user->stores()
            ->where('brand_id', $activeBrand->id)
            ->with('journals')
            ->get()
            ->map(function ($store) {
                return [
                    'id' => $store->id,
                    'number' => $store->number,
                    'address' => $store->address,
                    'city' => $store->city,
                    'state' => $store->state,
                    'zip_code' => $store->zip_code,
                    'total_revenue' => $store->journals->sum('revenue'),
                    'total_profit' => $store->journals->sum('profit'),
                ];
            });

        return Inertia::render('Dashboard', [
            'brands' => $brands->map(fn($b) => [
                'id' => $b->id,
                'name' => $b->name,
                'slug' => $b->slug,
                'color' => $b->color,
            ]),
            'activeBrand' => [
                'id' => $activeBrand->id,
                'name' => $activeBrand->name,
                'slug' => $activeBrand->slug,
                'color' => $activeBrand->color,
            ],
            'stores' => $stores,
        ]);
    }
}