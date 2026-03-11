<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: sans-serif; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .button { display: inline-block; padding: 12px 24px; background-color: #702082; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; }
        .footer { margin-top: 40px; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <h2>Your export is ready</h2>
    <p>Hi {{ $store->brand->name }} franchise owner,</p>
    <p>Your financial data export for <strong>Store #{{ $store->number }}</strong> is ready to download.</p>
    <p>
        <a href="{{ $downloadUrl }}" class="button">Download CSV</a>
    </p>
    <p>This file contains all daily journal entries including revenue, food cost, labor cost, and profit.</p>
    <div class="footer">
        <p>Yum! Brands Franchise Dashboard</p>
    </div>
</body>
</html>