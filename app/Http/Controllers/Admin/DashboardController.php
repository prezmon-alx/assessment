<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Store;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        Gate::authorize('admin');

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'brands' => Brand::count(),
                'stores' => Store::count(),
                'owners' => User::role('owner')->count(),
            ],
            'brands' => Brand::withCount('stores')->get(),
        ]);
    }
}