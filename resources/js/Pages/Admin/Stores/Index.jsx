import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function StoresIndex({ auth, stores }) {
    function deleteStore(id) {
        if (confirm('Delete this store?')) {
            router.delete(`/admin/stores/${id}`);
        }
    }

    return (
        <AdminLayout user={auth.user} title="Stores">
            <Head title="Stores" />

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-700">All Stores</h2>
                    <Link
                        href="/admin/stores/create"
                        className="text-sm bg-gray-800 text-white px-3 py-1.5 rounded-lg hover:bg-gray-700"
                    >
                        + New Store
                    </Link>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Store #</th>
                            <th className="px-6 py-3 text-left">Brand</th>
                            <th className="px-6 py-3 text-left">Address</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {stores.map(store => (
                            <tr key={store.id} className="hover:bg-gray-50">
                                <td className="px-6 py-3 font-medium text-gray-800">#{store.number}</td>
                                <td className="px-6 py-3">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: store.brand.color }}
                                        />
                                        <span>{store.brand.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-3 text-gray-500">
                                    {store.address}, {store.city}, {store.state}
                                </td>
                                <td className="px-6 py-3 text-right">
                                    <Link
                                        href={`/admin/stores/${store.id}/edit`}
                                        className="text-blue-500 hover:text-blue-700 mr-3"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => deleteStore(store.id)}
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