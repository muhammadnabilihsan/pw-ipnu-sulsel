interface Pengurus {
    nama: string;
    jabatan: string;
    foto: string | null;
}

interface Props {
    pengurus: Pengurus[];
}

// Generate a deterministic color from a string
function stringToColor(str: string): string {
    const colors = [
        { bg: 'bg-emerald-700', text: 'text-white' },
        { bg: 'bg-emerald-800', text: 'text-white' },
        { bg: 'bg-amber-500', text: 'text-white' },
        { bg: 'bg-teal-700', text: 'text-white' },
        { bg: 'bg-emerald-600', text: 'text-white' },
        { bg: 'bg-amber-600', text: 'text-white' },
    ];
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length].bg;
}

function getInitials(nama: string): string {
    return nama
        .split(' ')
        .slice(0, 2)
        .map((n) => n[0])
        .join('')
        .toUpperCase();
}

// Leadership badge for the first card (Ketua Umum)
function LeaderBadge({ index }: { index: number }) {
    if (index !== 0) return null;
    return (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
                ★ Ketua Umum
            </span>
        </div>
    );
}

export default function PengurusSection({ pengurus }: Props) {
    return (
        <section id="pengurus" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-6">
                        <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                        <span className="text-emerald-700 text-sm font-semibold tracking-wide">
                            Pengurus Inti
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                        Para{' '}
                        <span className="text-emerald-700">Pemimpin</span> PW IPNU Sulsel
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Periode 2024–2026 — berkhidmat dengan penuh tanggung jawab dan semangat
                        kebangsaan.
                    </p>
                </div>

                {/* Pengurus Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
                    {pengurus.map((p, index) => (
                        <div
                            key={`${p.nama}-${index}`}
                            className={`relative bg-white border rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                                index === 0 ? 'border-amber-200 shadow-amber-100 pt-8' : 'border-gray-100'
                            }`}
                        >
                            <LeaderBadge index={index} />

                            {/* Avatar */}
                            <div className="flex justify-center mb-4">
                                {p.foto ? (
                                    <img
                                        src={p.foto}
                                        alt={p.nama}
                                        className="w-20 h-20 rounded-2xl object-cover shadow-lg"
                                    />
                                ) : (
                                    <div
                                        className={`w-20 h-20 ${stringToColor(p.nama)} rounded-2xl flex items-center justify-center shadow-lg`}
                                    >
                                        <span className="text-white font-extrabold text-xl tracking-wide">
                                            {getInitials(p.nama)}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <h3 className="text-gray-900 font-bold text-sm leading-snug mb-1.5">
                                {p.nama}
                            </h3>
                            <p
                                className={`text-xs font-semibold px-3 py-1 rounded-full inline-block ${
                                    index === 0
                                        ? 'bg-amber-50 text-amber-700'
                                        : 'bg-emerald-50 text-emerald-700'
                                }`}
                            >
                                {p.jabatan}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <a
                        href="#kontak"
                        className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-emerald-700/25 hover:-translate-y-px"
                    >
                        Lihat Struktur Lengkap
                    </a>
                </div>
            </div>
        </section>
    );
}
