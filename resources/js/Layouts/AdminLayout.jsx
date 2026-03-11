import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ user, children, title }) {
    const { flash } = usePage().props;

    return (
        <div className="min-h-screen bg-gray-100">
            <div style={{ backgroundColor: '#1a1a1a', height: '6px' }} />

            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-8">
                            <Link href="/admin" className="text-xl font-bold text-gray-800">
                                Yum! <span className="text-red-500">Admin</span>
                            </Link>
                            <div className="flex gap-6">
                                <Link href="/admin/brands" className="text-sm text-gray-600 hover:text-gray-900 font-medium">
                                    Brands
                                </Link>
                                <Link href="/admin/stores" className="text-sm text-gray-600 hover:text-gray-900 font-medium">
                                    Stores
                                </Link>
                                <Link href="/admin/users" className="text-sm text-gray-600 hover:text-gray-900 font-medium">
                                    Owners
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">
                                Owner View
                            </Link>
                            <span className="text-gray-500 text-sm">{user?.name}</span>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="text-sm text-gray-500 hover:text-gray-700"
                            >
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {flash?.success && (
                    <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                        ✅ {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                        ❌ {flash.error}
                    </div>
                )}
                {title && <h1 className="text-2xl font-bold text-gray-800 mb-6">{title}</h1>}
                {children}
            </main>
        </div>
    );
}