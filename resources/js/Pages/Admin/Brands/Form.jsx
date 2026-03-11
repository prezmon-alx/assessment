import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function BrandForm({ auth, brand }) {
    const isEditing = !!brand;

    const { data, setData, post, put, processing, errors } = useForm({
        name: brand?.name  ?? '',
        slug: brand?.slug  ?? '',
        color: brand?.color ?? '#000000',
    });

    function submit(e) {
        e.preventDefault();
        if (isEditing) {
            put(`/admin/brands/${brand.id}`);
        } else {
            post('/admin/brands');
        }
    }

    return (
        <AdminLayout user={auth.user} title={isEditing ? 'Edit Brand' : 'New Brand'}>
            <Head title={isEditing ? 'Edit Brand' : 'New Brand'} />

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
                        <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                        <input
                            type="text"
                            value={data.slug}
                            onChange={e => setData('slug', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                        {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Brand Color</label>
                        <div className="flex items-center gap-3">
                            <input
                                type="color"
                                value={data.color}
                                onChange={e => setData('color', e.target.value)}
                                className="w-10 h-10 rounded cursor-pointer border border-gray-300"
                            />
                            <span className="text-sm text-gray-500">{data.color}</span>
                        </div>
                        {errors.color && <p className="text-red-500 text-xs mt-1">{errors.color}</p>}
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-50"
                        >
                            {isEditing ? 'Update Brand' : 'Create Brand'}
                        </button>
                        <Link href="/admin/brands" className="text-sm text-gray-500 hover:text-gray-700">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}