<?php
namespace App\Policies;

use App\Models\Store;
use App\Models\User;

class StorePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRole('admin') || $user->can('view stores');
    }

    public function view(User $user, Store $store): bool
    {
        if ($user->hasRole('admin')) {
            return true;
        }

        return $user->can('view stores') &&
            $user->stores()->where('store_id', $store->id)->exists();
    }

    public function create(User $user): bool
    {
        return $user->can('manage stores');
    }

    public function update(User $user, Store $store): bool
    {
        return $user->can('manage stores');
    }

    public function delete(User $user, Store $store): bool
    {
        return $user->can('manage stores');
    }

    public function export(User $user, Store $store): bool
    {
        return $user->can('export store data') &&
            $user->stores()->where('store_id', $store->id)->exists();
    }
}