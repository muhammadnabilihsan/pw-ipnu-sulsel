import { Head, Link } from '@inertiajs/react';
import Navbar from '@/components/public/Navbar';
import FooterSection from '@/components/public/FooterSection';
import { Calendar, ArrowRight, Tag, ChevronLeft, ChevronRight } from 'lucide-react';

interface Berita {
    id: number;
    judul: string;
    kategori: string;
    excerpt: string;
    tanggal: string;
    slug: string;
    thumbnail: string | null;
    author: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedBerita {
    data: Berita[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
}

interface Props {
    beritas: PaginatedBerita;
}

const categoryColors: Record<string, string> = {
    Berita: 'bg-emerald-100 text-emerald-700',
    Organisasi: 'bg-emerald-100 text-emerald-700',
    Pendidikan: 'bg-blue-100 text-blue-700',
    Sosial: 'bg-rose-100 text-rose-600',
    Kegiatan: 'bg-amber-100 text-amber-700',
};

const defaultThumbnail = 'https://picsum.photos/seed/ipnu-news-default/800/480';

export default function Index({ beritas }: Props) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Head title="Berita & Kegiatan" />

            <Navbar />

            {/* Page Header */}
            <div className="bg-emerald-900 pt-32 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/pattern/1920/1080')] opacity-5 mix-blend-overlay pointer-events-none" />
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Portal <span className="text-emerald-400">Berita</span>
                    </h1>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-lg">
                        Ikuti perkembangan terbaru seputar kegiatan, opini, dan dinamika pelajar Nahdlatul Ulama di Sulawesi Selatan.
                    </p>
                </div>
            </div>

            {/* Content Area */}
            <main className="flex-1 py-16 -mt-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Grid */}
                    {beritas.data.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                            {beritas.data.map((item) => (
                                <article
                                    key={item.id}
                                    className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden"
                                >
                                    <Link href={`/berita/${item.slug}`} className="block relative overflow-hidden h-56 bg-gray-100">
                                        <img
                                            src={item.thumbnail || defaultThumbnail}
                                            alt={item.judul}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${categoryColors[item.kategori] ?? 'bg-gray-100 text-gray-700'}`}>
                                                <Tag className="w-3 h-3" />
                                                {item.kategori}
                                            </span>
                                        </div>
                                    </Link>

                                    <div className="p-6 flex flex-col flex-1">
                                        <div className="flex items-center gap-4 text-gray-400 text-xs mb-3">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" />
                                                <span>{item.tanggal}</span>
                                            </div>
                                            <span>•</span>
                                            <span className="font-medium text-emerald-700">{item.author}</span>
                                        </div>

                                        <Link href={`/berita/${item.slug}`}>
                                            <h3 className="text-gray-900 font-bold text-lg leading-snug mb-3 group-hover:text-emerald-700 transition-colors duration-200 line-clamp-2">
                                                {item.judul}
                                            </h3>
                                        </Link>

                                        <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3 flex-1">
                                            {item.excerpt}
                                        </p>

                                        <Link
                                            href={`/berita/${item.slug}`}
                                            className="mt-auto inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold text-sm transition-colors duration-200 group/link"
                                        >
                                            Baca Selengkapnya
                                            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
                            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Tag className="w-10 h-10 text-emerald-300" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Belum ada berita</h3>
                            <p className="text-gray-500">Berita dan artikel terbaru akan segera hadir di sini.</p>
                        </div>
                    )}

                    {/* Pagination */}
                    {beritas.last_page > 1 && (
                        <div className="flex justify-center items-center gap-2 mt-8">
                            {beritas.links.map((link, idx) => {
                                // Clean up the label from Laravel's pagination characters (like &laquo;)
                                let label = link.label;
                                if (label.includes('Previous')) return (
                                    <Link key={idx} href={link.url || '#'} className={`p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors ${!link.url ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}>
                                        <ChevronLeft className="w-5 h-5" />
                                    </Link>
                                );
                                if (label.includes('Next')) return (
                                    <Link key={idx} href={link.url || '#'} className={`p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors ${!link.url ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}>
                                        <ChevronRight className="w-5 h-5" />
                                    </Link>
                                );

                                return (
                                    <Link
                                        key={idx}
                                        href={link.url || '#'}
                                        className={`w-10 h-10 flex items-center justify-center rounded-xl font-medium transition-colors ${
                                            link.active 
                                                ? 'bg-emerald-600 text-white shadow-md' 
                                                : 'bg-white border border-gray-200 text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200'
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            <FooterSection />
        </div>
    );
}
