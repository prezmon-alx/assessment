import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer
} from 'recharts';

function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

export default function StoreShow({ auth, store, journals, activeBrand, flash }) {
    const [exporting, setExporting] = useState(false);

    function handleExport() {
        setExporting(true);
        router.post(`/stores/${store.id}/export`, {}, {
            onFinish: () => setExporting(false),
        });
    }

    const chartData = journals.slice(-30).map(j => ({
        date: j.date,
        Revenue: j.revenue,
        Profit: j.profit,
        'Food Cost': j.food_cost,
        'Labor Cost': j.labor_cost,
    }));

    return (
        <AuthenticatedLayout user={auth.user} activeBrand={activeBrand} brands={[]}>
            <Head title={`Store #${store.number}`} />

            {flash?.success && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                    ✅ {flash.success}
                </div>
            )}

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <Link href="/dashboard" className="text-sm text-gray-400 hover:text-gray-600 mb-1 block">
                        ← Back to Dashboard
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-800">Store #{store.number}</h1>
                    <p className="text-gray-500 text-sm">{store.address}, {store.city}, {store.state} {store.zip_code}</p>
                </div>

                <button
                    onClick={handleExport}
                    disabled={exporting}
                    style={{ backgroundColor: activeBrand?.color }}
                    className="px-4 py-2 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                    {exporting ? 'Sending...' : 'Export CSV'}
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Revenue', value: formatCurrency(store.total_revenue), color: 'text-gray-800' },
                    { label: 'Total Profit', value: formatCurrency(store.total_profit), color: 'text-green-600' },
                    { label: 'Avg Daily Revenue', value: formatCurrency(store.total_revenue / journals.length), color: 'text-gray-800' },
                    { label: 'Avg Daily Profit', value: formatCurrency(store.total_profit / journals.length), color: 'text-green-600' },
                ].map(card => (
                    <div key={card.label} className="bg-white rounded-lg shadow p-4">
                        <p className="text-xs text-gray-400 uppercase tracking-wide">{card.label}</p>
                        <p className={`text-xl font-bold mt-1 ${card.color}`}>{card.value}</p>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="bg-white rounded-lg shadow p-6 mb-8">
                <h2 className="text-lg font-semibold text-gray-700 mb-4">Last 30 Days</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" tick={{ fontSize: 11 }} interval={6} />
                        <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                        <Tooltip formatter={v => formatCurrency(v)} />
                        <Legend />
                        <Line type="monotone" dataKey="Revenue" stroke={activeBrand?.color ?? '#8884d8'} dot={false} />
                        <Line type="monotone" dataKey="Profit" stroke="#22c55e" dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Journal Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-700">Daily Journal</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3 text-left">Date</th>
                                <th className="px-6 py-3 text-right">Revenue</th>
                                <th className="px-6 py-3 text-right">Food Cost</th>
                                <th className="px-6 py-3 text-right">Labor Cost</th>
                                <th className="px-6 py-3 text-right">Profit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[...journals].reverse().map(j => (
                                <tr key={j.date} className="hover:bg-gray-50">
                                    <td className="px-6 py-3 text-gray-600">{j.date}</td>
                                    <td className="px-6 py-3 text-right text-gray-700">{formatCurrency(j.revenue)}</td>
                                    <td className="px-6 py-3 text-right text-gray-500">{formatCurrency(j.food_cost)}</td>
                                    <td className="px-6 py-3 text-right text-gray-500">{formatCurrency(j.labor_cost)}</td>
                                    <td className="px-6 py-3 text-right text-green-600 font-medium">{formatCurrency(j.profit)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}