import { Link, router, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ user, activeBrand, brands = [], children }) {
    const { auth } = usePage().props;
    const brandColor = activeBrand?.color ?? '#1a1a1a';

    function switchBrand(slug) {
        router.post('/brand/switch', { slug });
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <div style={{ backgroundColor: brandColor, height: '6px' }} />

            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard" className="text-xl font-bold text-gray-800">
                                Yum! Brands
                            </Link>

                            {brands.length > 0 && (
                                <div className="flex gap-2">
                                    {brands.map(brand => (
                                        <button
                                            key={brand.slug}
                                            onClick={() => switchBrand(brand.slug)}
                                            style={{
                                                backgroundColor: activeBrand?.slug === brand.slug ? brand.color : 'transparent',
                                                borderColor: brand.color,
                                                color: activeBrand?.slug === brand.slug ? 'white' : brand.color,
                                            }}
                                            className="px-3 py-1 rounded-full border-2 text-sm font-semibold transition-all"
                                        >
                                            {brand.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-gray-600 text-sm">{user?.name}</span>
                            {auth.role === 'admin' && (
                                <Link
                                    href="/admin"
                                    className="text-sm text-red-500 font-semibold hover:text-red-700"
                                >
                                    Admin Panel
                                </Link>
                            )}
                            <Link href="/profile" className="text-sm text-gray-500 hover:text-gray-700">
                                Profile
                            </Link>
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

            {activeBrand && (
                <div style={{ backgroundColor: brandColor }} className="py-3 px-6">
                    <div className="max-w-7xl mx-auto">
                        <span className="text-white font-bold text-lg tracking-wide">
                            {activeBrand.name}
                        </span>
                    </div>
                </div>
            )}

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}