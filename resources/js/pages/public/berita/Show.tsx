import { Head, Link } from '@inertiajs/react';
import Navbar from '@/components/public/Navbar';
import FooterSection from '@/components/public/FooterSection';
import { Calendar, User, ArrowLeft, Tag, ArrowRight } from 'lucide-react';

interface RelatedBerita {
    id: number;
    judul: string;
    tanggal: string;
    slug: string;
    thumbnail: string | null;
}

interface Props {
    berita: {
        id: number;
        judul: string;
        konten: string;
        tanggal: string;
        thumbnail: string | null;
        author: string;
    };
    related: RelatedBerita[];
}

const defaultThumbnail = 'https://picsum.photos/seed/ipnu-news-default/800/480';

export default function Show({ berita, related }: Props) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Head title={`${berita.judul} - PW IPNU Sulsel`} />

            <Navbar />

            {/* Content Area */}
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Back Link */}
                    <div className="mb-8">
                        <Link href="/berita" className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-medium text-sm transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Kembali ke Indeks Berita
                        </Link>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-10 items-start">
                        {/* Main Article Content (2 cols) */}
                        <div className="lg:col-span-2">
                            {/* Article Header */}
                            <header className="mb-10">
                                <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold mb-6">
                                    <Tag className="w-3.5 h-3.5" /> Berita
                                </div>
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                                    {berita.judul}
                                </h1>
                                <div className="flex flex-wrap items-center gap-6 text-gray-500 text-sm">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        <span>{berita.tanggal}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        <span>{berita.author}</span>
                                    </div>
                                </div>
                            </header>

                            {/* Featured Image */}
                            <div className="rounded-3xl overflow-hidden shadow-xl mb-12 bg-white">
                                <img 
                                    src={berita.thumbnail || defaultThumbnail} 
                                    alt={berita.judul}
                                    className="w-full aspect-video object-cover"
                                />
                            </div>

                            {/* Article Content */}
                            <article 
                                className="prose prose-lg prose-emerald max-w-none prose-headings:font-bold prose-a:text-emerald-600 hover:prose-a:text-emerald-700 prose-img:rounded-2xl bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
                                dangerouslySetInnerHTML={{ __html: berita.konten }}
                            />
                        </div>

                        {/* Sidebar (1 col) */}
                        <aside className="lg:col-span-1">
                            {related.length > 0 && (
                                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 lg:sticky lg:top-32">
                                    <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                                        <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
                                        <h2 className="text-xl font-bold text-gray-900">Berita Terbaru Lainnya</h2>
                                    </div>
                                    
                                    <div className="space-y-6">
                                        {related.map((item) => (
                                            <Link key={item.id} href={`/berita/${item.slug}`} className="group flex gap-4 items-start">
                                                <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                                                    <img
                                                        src={item.thumbnail || defaultThumbnail}
                                                        alt={item.judul}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                </div>
                                                <div className="flex flex-col flex-1">
                                                    <div className="flex items-center gap-1.5 text-gray-400 text-[11px] mb-1.5 uppercase font-semibold tracking-wider">
                                                        <Calendar className="w-3 h-3" />
                                                        <span>{item.tanggal}</span>
                                                    </div>
                                                    <h3 className="text-gray-900 font-bold text-sm leading-snug group-hover:text-emerald-700 transition-colors duration-200 line-clamp-3">
                                                        {item.judul}
                                                    </h3>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-100">
                                        <Link href="/berita" className="flex items-center justify-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors w-full bg-emerald-50 hover:bg-emerald-100 py-3 rounded-xl">
                                            Lihat Semua Berita <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </aside>
                    </div>

                </div>
            </main>

            <FooterSection />
        </div>
    );
}
