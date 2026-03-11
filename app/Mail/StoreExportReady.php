<?php
namespace App\Mail;

use App\Models\Store;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class StoreExportReady extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Store $store,
        public string $downloadUrl
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Export Ready — Store #{$this->store->number}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.store-export-ready',
        );
    }
}