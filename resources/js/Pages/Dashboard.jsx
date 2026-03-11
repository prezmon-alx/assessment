import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(value);
}

export default function Dashboard({ auth, brands, activeBrand, stores }) {
    const { flash } = usePage().props;

    return (
        <AuthenticatedLayout user={auth.user} activeBrand={activeBrand} brands={brands}>
            <Head title="Dashboard" />

            {flash?.success && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                    ✅ {flash.success}
                </div>
            )}

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    {activeBrand ? `${activeBrand.name} Stores` : 'My Stores'}
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                    {stores.length} store{stores.length !== 1 ? 's' : ''} assigned to you
                </p>
            </div>

            {stores.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center text-gray-400">
                    No stores found for this brand.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stores.map(store => (
                        <Link
                            key={store.id}
                            href={`/stores/${store.id}`}
                            className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6 block"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase tracking-wide">Store</p>
                                    <p className="text-2xl font-bold text-gray-800">#{store.number}</p>
                                </div>
                                <div
                                    style={{ backgroundColor: activeBrand?.color }}
                                    className="w-3 h-3 rounded-full mt-1"
                                />
                            </div>

                            <p className="text-sm text-gray-600">{store.address}</p>
                            <p className="text-sm text-gray-500">{store.city}, {store.state} {store.zip_code}</p>

                            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-2">
                                <div>
                                    <p className="text-xs text-gray-400">Revenue</p>
                                    <p className="font-semibold text-gray-700">{formatCurrency(store.total_revenue)}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">Profit</p>
                                    <p className="font-semibold text-green-600">{formatCurrency(store.total_profit)}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </AuthenticatedLayout>
    );
}