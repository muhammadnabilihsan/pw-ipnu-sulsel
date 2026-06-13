import { Link } from '@inertiajs/react';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

interface Berita {
    id: number;
    judul: string;
    kategori: string;
    excerpt: string;
    tanggal: string;
    slug: string;
    thumbnail?: string | null;
}

interface Props {
    berita: Berita[];
}

const categoryColors: Record<string, string> = {
    Organisasi: 'bg-emerald-100 text-emerald-700',
    Pendidikan: 'bg-blue-100 text-blue-700',
    Sosial: 'bg-rose-100 text-rose-600',
    Kegiatan: 'bg-amber-100 text-amber-700',
};

// Seeded picsum images for each news card
const cardImages = [
    'https://picsum.photos/seed/ipnu-news1/800/480',
    'https://picsum.photos/seed/ipnu-news2/800/480',
    'https://picsum.photos/seed/ipnu-news3/800/480',
];

export default function BeritaSection({ berita }: Props) {
    return (
        <section id="berita" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5">
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                            <span className="text-amber-700 text-sm font-semibold tracking-wide">
                                Berita & Kegiatan
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                            Berita{' '}
                            <span className="text-emerald-700">Terkini</span>
                        </h2>
                    </div>
                    <Link
                        href="/berita"
                        className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold text-sm border-2 border-emerald-200 hover:border-emerald-400 px-5 py-2.5 rounded-xl transition-all duration-200 flex-shrink-0"
                    >
                        Lihat Semua Berita <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* News Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {berita.map((item, index) => (
                        <article
                            key={item.id}
                            className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden h-52 bg-gray-100">
                                <img
                                    src={item.thumbnail || cardImages[index % cardImages.length]}
                                    alt={item.judul}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />
                                {/* Category overlay badge */}
                                <div className="absolute top-4 left-4">
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
                                            categoryColors[item.kategori] ??
                                            'bg-gray-100 text-gray-700'
                                        }`}
                                    >
                                        <Tag className="w-3 h-3" />
                                        {item.kategori}
                                    </span>
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-6">
                                {/* Date */}
                                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>{item.tanggal}</span>
                                </div>

                                {/* Title */}
                                <h3 className="text-gray-900 font-bold text-base leading-snug mb-3 group-hover:text-emerald-700 transition-colors duration-200 line-clamp-2">
                                    {item.judul}
                                </h3>

                                {/* Excerpt */}
                                <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">
                                    {item.excerpt}
                                </p>

                                {/* Read more */}
                                <Link
                                    href={`/berita/${item.slug}`}
                                    className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold text-sm transition-colors duration-200 group/link"
                                >
                                    Baca Selengkapnya
                                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
