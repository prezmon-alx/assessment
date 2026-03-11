<?php
namespace App\Providers;

use App\Models\Brand;
use App\Models\Store;
use App\Policies\BrandPolicy;
use App\Policies\StorePolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Vite;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Gate::policy(Brand::class, BrandPolicy::class);
        Gate::policy(Store::class, StorePolicy::class);

        Gate::define('admin', fn($user) => $user->hasRole('admin'));
        Vite::prefetch(concurrency: 3);
    }
}