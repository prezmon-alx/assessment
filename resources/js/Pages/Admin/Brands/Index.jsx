import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function BrandsIndex({ auth, brands }) {
    function deleteBrand(id) {
        if (confirm('Delete this brand?')) {
            router.delete(`/admin/brands/${id}`);
        }
    }

    return (
        <AdminLayout user={auth.user} title="Brands">
            <Head title="Brands" />

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-700">All Brands</h2>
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
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Slug</th>
                            <th className="px-6 py-3 text-left">Color</th>
                            <th className="px-6 py-3 text-right">Stores</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {brands.map(brand => (
                            <tr key={brand.id} className="hover:bg-gray-50">
                                <td className="px-6 py-3 font-medium text-gray-800">{brand.name}</td>
                                <td className="px-6 py-3 text-gray-500">{brand.slug}</td>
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
                                <td className="px-6 py-3 text-right">
                                    <Link
                                        href={`/admin/brands/${brand.id}/edit`}
                                        className="text-blue-500 hover:text-blue-700 mr-3"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => deleteBrand(brand.id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}