import { Head, Link } from '@inertiajs/react';
import { BookOpen, FolderGit2, Users, ArrowRight, PlusCircle, LayoutGrid } from 'lucide-react';
import { dashboard as dashboardRoute } from '@/routes';

interface Props {
    stats: {
        berita: number;
        arsip: number;
        pengurus: number;
    };
}

export default function Dashboard({ stats }: Props) {
    return (
        <>
            <Head title="Dashboard Admin" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6 overflow-y-auto">
                {/* Welcome Section */}
                <div className="bg-gradient-to-br from-emerald-600 to-teal-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-10 -mb-10 w-48 h-48 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Selamat Datang di Dasbor, Superadmin 👋</h1>
                            <p className="text-emerald-50 text-lg max-w-xl leading-relaxed">
                                Kelola semua konten portal, arsip dokumen, dan jajaran pengurus PW IPNU Sulawesi Selatan dari satu tempat terpusat.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <Link href="/admin/berita/create" className="bg-white text-emerald-800 hover:bg-emerald-50 px-5 py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors">
                                <PlusCircle className="w-5 h-5" /> Tulis Berita
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <h2 className="text-xl font-bold text-gray-800 mt-2 px-2">Statistik Konten</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Berita Stat */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Total Berita</p>
                            <p className="text-3xl font-bold text-gray-900">{stats?.berita || 0}</p>
                        </div>
                        <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            <BookOpen className="w-7 h-7" />
                        </div>
                    </div>

                    {/* Arsip Stat */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Total Dokumen Arsip</p>
                            <p className="text-3xl font-bold text-gray-900">{stats?.arsip || 0}</p>
                        </div>
                        <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <FolderGit2 className="w-7 h-7" />
                        </div>
                    </div>

                    {/* Pengurus Stat */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Jumlah Pengurus</p>
                            <p className="text-3xl font-bold text-gray-900">{stats?.pengurus || 0}</p>
                        </div>
                        <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                            <Users className="w-7 h-7" />
                        </div>
                    </div>
                </div>

                {/* Quick Links Area */}
                <h2 className="text-xl font-bold text-gray-800 mt-6 px-2">Akses Cepat</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Link href="/admin/berita" className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all group flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                                <BookOpen className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">Kelola Berita</h3>
                                <p className="text-sm text-gray-500">Edit & hapus artikel</p>
                            </div>
                        </div>
                        <div className="mt-auto flex items-center text-sm font-semibold text-emerald-600 gap-1 group-hover:gap-2 transition-all">
                            Buka modul <ArrowRight className="w-4 h-4" />
                        </div>
                    </Link>

                    <Link href="/admin/arsip" className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-blue-300 hover:shadow-md transition-all group flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                <FolderGit2 className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">Portal Unduhan</h3>
                                <p className="text-sm text-gray-500">Upload dokumen resmi</p>
                            </div>
                        </div>
                        <div className="mt-auto flex items-center text-sm font-semibold text-blue-600 gap-1 group-hover:gap-2 transition-all">
                            Buka modul <ArrowRight className="w-4 h-4" />
                        </div>
                    </Link>

                    <Link href="/admin/pengurus" className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-amber-300 hover:shadow-md transition-all group flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                                <Users className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">Struktur Organisasi</h3>
                                <p className="text-sm text-gray-500">Update daftar pengurus</p>
                            </div>
                        </div>
                        <div className="mt-auto flex items-center text-sm font-semibold text-amber-600 gap-1 group-hover:gap-2 transition-all">
                            Buka modul <ArrowRight className="w-4 h-4" />
                        </div>
                    </Link>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboardRoute(),
        },
    ],
};
