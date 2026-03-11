<?php
namespace App\Jobs;

use App\Mail\StoreExportReady;
use App\Models\Store;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

class ExportStoreFinancials implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(
        public Store $store,
        public User $user
    ) {}

    public function handle(): void
    {
        $journals = $this->store->journals()->orderBy('date')->get();

        $rows = [];
        $rows[] = ['Date', 'Revenue', 'Food Cost', 'Labor Cost', 'Profit'];

        foreach ($journals as $journal) {
            $rows[] = [
                $journal->date->toDateString(),
                $journal->revenue,
                $journal->food_cost,
                $journal->labor_cost,
                $journal->profit,
            ];
        }

        $csv = implode("\n", array_map(fn($row) => implode(',', $row), $rows));

        $filename = "exports/store-{$this->store->number}-" . now()->format('Y-m-d-His') . '.csv';
        Storage::disk('public')->put($filename, $csv);

        $url = Storage::disk('public')->url($filename);

        Mail::to($this->user->email)->send(new StoreExportReady(
            $this->store,
            $url
        ));
    }
}