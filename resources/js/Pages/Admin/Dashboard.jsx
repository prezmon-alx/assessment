import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

export default function AdminDashboard({ auth, stats, brands }) {
    return (
        <AdminLayout user={auth.user} title="Admin Dashboard">
            <Head title="Admin Dashboard" />

            <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                    { label: 'Brands', value: stats.brands, href: '/admin/brands' },
                    { label: 'Stores', value: stats.stores, href: '/admin/stores' },
                    { label: 'Franchise Owners', value: stats.owners, href: '/admin/users' },
                ].map(stat => (
                    <Link
                        key={stat.label}
                        href={stat.href}
                        className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
                    >
                        <p className="text-sm text-gray-400 uppercase tracking-wide">{stat.label}</p>
                        <p className="text-4xl font-bold text-gray-800 mt-1">{stat.value}</p>
                    </Link>
                ))}
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-700">Brands</h2>
                    <Link
                        href="/admin/brands/create"
                        className="text-sm bg-gray-800 text-white px-3 py-1.5 rounded-lg hover:bg-gray-700"
                    >
                        + New Brand
                    </Link>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Brand</th>
                            <th className="px-6 py-3 text-left">Color</th>
                            <th className="px-6 py-3 text-right">Stores</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {brands.map(brand => (
                            <tr key={brand.id} className="hover:bg-gray-50">
                                <td className="px-6 py-3 font-medium text-gray-800">{brand.name}</td>
                                <td className="px-6 py-3">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="w-5 h-5 rounded-full border border-gray-200"
                                            style={{ backgroundColor: brand.color }}
                                        />
                                        <span className="text-gray-500">{brand.color}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-3 text-right text-gray-600">{brand.stores_count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}