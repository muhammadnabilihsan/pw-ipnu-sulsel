import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryItems = [
    {
        id: 1,
        src: 'https://picsum.photos/seed/ipnu-gal1/700/500',
        label: 'Pelantikan Pengurus 2024',
        span: 'md:col-span-2 md:row-span-2',
    },
    {
        id: 2,
        src: 'https://picsum.photos/seed/ipnu-gal2/500/400',
        label: 'Pelatihan Kader Tingkat Lanjut',
        span: '',
    },
    {
        id: 3,
        src: 'https://picsum.photos/seed/ipnu-gal3/500/400',
        label: 'Aksi Sosial Kemanusiaan Wajo',
        span: '',
    },
    {
        id: 4,
        src: 'https://picsum.photos/seed/ipnu-gal4/600/400',
        label: 'Konferensi Wilayah Sulsel',
        span: 'md:col-span-2',
    },
    {
        id: 5,
        src: 'https://picsum.photos/seed/ipnu-gal5/500/400',
        label: 'Festival Seni & Budaya IPNU',
        span: '',
    },
    {
        id: 6,
        src: 'https://picsum.photos/seed/ipnu-gal6/500/400',
        label: 'Turnamen Olahraga Kader',
        span: '',
    },
];

export default function GaleriSection() {
    const [lightbox, setLightbox] = useState<(typeof galleryItems)[0] | null>(null);

    return (
        <section id="galeri" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-6">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                        <span className="text-amber-700 text-sm font-semibold tracking-wide">
                            Galeri Kegiatan
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                        Jejak{' '}
                        <span className="text-emerald-700">Langkah</span> Kami
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Sekilas dokumentasi kegiatan dan momen berharga PW IPNU Sulawesi Selatan.
                    </p>
                </div>

                {/* Masonry-style Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">
                    {galleryItems.map((item) => (
                        <div
                            key={item.id}
                            className={`relative overflow-hidden rounded-2xl bg-gray-100 group cursor-pointer ${item.span}`}
                            onClick={() => setLightbox(item)}
                        >
                            <img
                                src={item.src}
                                alt={item.label}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <ZoomIn className="w-5 h-5 text-white/80" />
                                </div>
                                <p className="text-white font-semibold text-sm leading-tight">
                                    {item.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {lightbox && (
                <div
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setLightbox(null)}
                >
                    <div
                        className="relative max-w-4xl w-full"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={lightbox.src}
                            alt={lightbox.label}
                            className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
                        />
                        <div className="mt-4 text-center">
                            <p className="text-white font-semibold text-lg">{lightbox.label}</p>
                        </div>
                        <button
                            onClick={() => setLightbox(null)}
                            aria-label="Tutup galeri"
                            className="absolute -top-4 -right-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full p-2 transition-colors duration-200"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
