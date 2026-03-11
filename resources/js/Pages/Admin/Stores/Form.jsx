import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function StoreForm({ auth, store, brands }) {
    const isEditing = !!store;

    const { data, setData, post, put, processing, errors } = useForm({
        brand_id: store?.brand_id ?? '',
        number: store?.number   ?? '',
        address: store?.address  ?? '',
        city: store?.city     ?? '',
        state: store?.state    ?? '',
        zip_code: store?.zip_code ?? '',
    });

    function submit(e) {
        e.preventDefault();
        if (isEditing) {
            put(`/admin/stores/${store.id}`);
        } else {
            post('/admin/stores');
        }
    }

    return (
        <AdminLayout user={auth.user} title={isEditing ? 'Edit Store' : 'New Store'}>
            <Head title={isEditing ? 'Edit Store' : 'New Store'} />

            <div className="max-w-lg bg-white rounded-lg shadow p-6">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
                        <select
                            value={data.brand_id}
                            onChange={e => setData('brand_id', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        >
                            <option value="">Select a brand</option>
                            {brands.map(brand => (
                                <option key={brand.id} value={brand.id}>{brand.name}</option>
                            ))}
                        </select>
                        {errors.brand_id && <p className="text-red-500 text-xs mt-1">{errors.brand_id}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Store Number</label>
                        <input
                            type="number"
                            value={data.number}
                            onChange={e => setData('number', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                        {errors.number && <p className="text-red-500 text-xs mt-1">{errors.number}</p>}
                    </div>

                    {[
                        { field: 'address', label: 'Address' },
                        { field: 'city',    label: 'City' },
                        { field: 'state',   label: 'State (2 letters)' },
                        { field: 'zip_code', label: 'Zip Code' },
                    ].map(({ field, label }) => (
                        <div key={field}>
                            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                            <input
                                type="text"
                                value={data[field]}
                                onChange={e => setData(field, e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                            />
                            {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
                        </div>
                    ))}

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-50"
                        >
                            {isEditing ? 'Update Store' : 'Create Store'}
                        </button>
                        <Link href="/admin/stores" className="text-sm text-gray-500 hover:text-gray-700">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}