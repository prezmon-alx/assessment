<?php
namespace App\Http\Controllers;

use App\Jobs\ExportStoreFinancials;
use App\Models\Store;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class ExportController extends Controller
{
    public function store(Request $request, Store $store)
    {
        Gate::authorize('export', $store);

        ExportStoreFinancials::dispatch($store, $request->user());

        return back()->with('success', 'Export started. You will receive an email shortly.');
    }
}