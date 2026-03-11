<?php
namespace App\Http\Controllers;

use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class BrandContextController extends Controller
{
    public function switch(Request $request)
    {
        Gate::authorize('viewAny', \App\Models\Store::class);

        $request->validate(['slug' => 'required|string']);

        $brand = Brand::where('slug', $request->slug)->firstOrFail();

        $hasStores = $request->user()->stores()
            ->where('brand_id', $brand->id)
            ->exists();

        abort_unless($hasStores, 403);

        session(['active_brand' => $brand->slug]);

        return redirect()->route('dashboard');
    }
}