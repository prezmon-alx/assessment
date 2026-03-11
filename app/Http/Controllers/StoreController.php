<?php
namespace App\Http\Controllers;

use App\Models\Store;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class StoreController extends Controller
{
    public function show(Request $request, Store $store)
    {
       Gate::authorize('view', $store);

        $journals = $store->journals()
            ->orderBy('date', 'asc')
            ->get()
            ->map(fn($j) => [
                'date' => $j->date->toDateString(),
                'revenue' => $j->revenue,
                'food_cost' => $j->food_cost,
                'labor_cost' => $j->labor_cost,
                'profit' => $j->profit,
            ]);

        $activeBrand = $store->brand;

        return Inertia::render('Store/Show', [
            'store' => [
                'id' => $store->id,
                'number' => $store->number,
                'address' => $store->address,
                'city' => $store->city,
                'state' => $store->state,
                'zip_code' => $store->zip_code,
                'total_revenue' => $journals->sum('revenue'),
                'total_profit' => $journals->sum('profit'),
                'brand' => [
                    'name' => $activeBrand->name,
                    'slug' => $activeBrand->slug,
                    'color' => $activeBrand->color,
                ],
            ],
            'journals' => $journals,
            'activeBrand' => [
                'name' => $activeBrand->name,
                'slug' => $activeBrand->slug,
                'color' => $activeBrand->color,
            ],
        ]);
    }
}