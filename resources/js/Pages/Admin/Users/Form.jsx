import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function UserForm({ auth, owner, stores }) {
    const isEditing = !!owner;

    const { data, setData, post, put, processing, errors } = useForm({
        name: owner?.name ?? '',
        email: owner?.email ?? '',
        password: '',
        store_ids: owner?.store_ids ?? [],
    });

    function toggleStore(id) {
        const ids = data.store_ids.includes(id)
            ? data.store_ids.filter(s => s !== id)
            : [...data.store_ids, id];
        setData('store_ids', ids);
    }

    function submit(e) {
        e.preventDefault();
        if (isEditing) {
            put(`/admin/users/${owner.id}`);
        } else {
            post('/admin/users');
        }
    }

    return (
        <AdminLayout user={auth.user} title={isEditing ? 'Edit Owner' : 'New Owner'}>
            <Head title={isEditing ? 'Edit Owner' : 'New Owner'} />

            <div className="max-w-lg bg-white rounded-lg shadow p-6">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            {isEditing ? 'New Password (leave blank to keep current)' : 'Password'}
                        </label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Assign Stores
                        </label>
                        <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
                            {stores.map(store => (
                                <label key={store.id} className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.store_ids.includes(store.id)}
                                        onChange={() => toggleStore(store.id)}
                                        className="rounded"
                                    />
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: store.color }}
                                    />
                                    <span className="text-sm text-gray-700">
                                        {store.brand} — Store #{store.number}
                                    </span>
                                </label>
                            ))}
                        </div>
                        {errors.store_ids && <p className="text-red-500 text-xs mt-1">{errors.store_ids}</p>}
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-50"
                        >
                            {isEditing ? 'Update Owner' : 'Create Owner'}
                        </button>
                        <Link href="/admin/users" className="text-sm text-gray-500 hover:text-gray-700">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}