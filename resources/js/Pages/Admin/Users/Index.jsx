import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function UsersIndex({ auth, users }) {
    function deleteUser(id) {
        if (confirm('Delete this owner?')) {
            router.delete(`/admin/users/${id}`);
        }
    }

    return (
        <AdminLayout user={auth.user} title="Franchise Owners">
            <Head title="Owners" />

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-700">All Owners</h2>
                    <Link
                        href="/admin/users/create"
                        className="text-sm bg-gray-800 text-white px-3 py-1.5 rounded-lg hover:bg-gray-700"
                    >
                        + New Owner
                    </Link>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Email</th>
                            <th className="px-6 py-3 text-left">Assigned Stores</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-gray-50">
                                <td className="px-6 py-3 font-medium text-gray-800">{user.name}</td>
                                <td className="px-6 py-3 text-gray-500">{user.email}</td>
                                <td className="px-6 py-3">
                                    <div className="flex flex-wrap gap-1">
                                        {user.stores.map(store => (
                                            <span
                                                key={store.id}
                                                style={{ backgroundColor: store.color }}
                                                className="text-white text-xs px-2 py-0.5 rounded-full"
                                            >
                                                {store.brand} #{store.number}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-6 py-3 text-right">
                                    <Link
                                        href={`/admin/users/${user.id}/edit`}
                                        className="text-blue-500 hover:text-blue-700 mr-3"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => deleteUser(user.id)}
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