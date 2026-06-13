import { useEffect, useRef, useState } from 'react';

interface Statistik {
    kabupaten: number;
    komisariat: number;
    kader: number;
    tahun_berdiri: number;
}

interface Props {
    statistik: Statistik;
}

function AnimatedCounter({
    target,
    suffix = '',
    duration = 2000,
}: {
    target: number;
    suffix?: string;
    duration?: number;
}) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) setStarted(true);
            },
            { threshold: 0.5 },
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        let frame = 0;
        const totalFrames = Math.round(duration / 16);
        const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
        const tick = () => {
            frame++;
            const progress = easeOut(Math.min(frame / totalFrames, 1));
            setCount(Math.floor(progress * target));
            if (frame < totalFrames) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, [started, target, duration]);

    return (
        <span ref={ref}>
            {count.toLocaleString('id-ID')}
            {suffix}
        </span>
    );
}

const statCards = (statistik: Statistik) => [
    {
        value: statistik.kabupaten,
        suffix: '',
        label: 'Kabupaten / Kota',
        sub: 'Se-Sulawesi Selatan',
        color: 'bg-emerald-50 border-emerald-200',
        textColor: 'text-emerald-700',
    },
    {
        value: statistik.komisariat,
        suffix: '+',
        label: 'Komisariat Aktif',
        sub: 'Perguruan Tinggi & Pondok',
        color: 'bg-amber-50 border-amber-200',
        textColor: 'text-amber-600',
    },
    {
        value: statistik.kader,
        suffix: '+',
        label: 'Kader Terdaftar',
        sub: 'Seluruh Wilayah Sulsel',
        color: 'bg-emerald-50 border-emerald-200',
        textColor: 'text-emerald-700',
    },
    {
        value: statistik.tahun_berdiri,
        suffix: '',
        label: 'Tahun Berdiri',
        sub: '70+ Tahun Berkhidmat',
        color: 'bg-amber-50 border-amber-200',
        textColor: 'text-amber-600',
    },
];

export default function AboutSection({ statistik }: Props) {
    return (
        <section id="tentang" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left — Text */}
                    <div>
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-6">
                            <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                            <span className="text-emerald-700 text-sm font-semibold tracking-wide">
                                Tentang Kami
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                            Pelopor Gerakan{' '}
                            <span className="text-emerald-700">Pelajar</span> di Sulawesi Selatan
                        </h2>

                        <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                            <p>
                                Pimpinan Wilayah Ikatan Pelajar Nahdlatul Ulama (PW IPNU) Sulawesi
                                Selatan adalah organisasi kepemudaan dan kepelajaran yang berada di
                                bawah naungan Nahdlatul Ulama. Didirikan sejak tahun 1954, IPNU
                                hadir sebagai wadah bagi pelajar dan mahasiswa Muslim untuk
                                berorganisasi, berkhidmat, dan berprestasi.
                            </p>
                            <p>
                                Dengan semangat <em className="text-emerald-700 font-medium">Aswaja an-Nahdliyyah</em> — 
                                Islam yang moderat, toleran, dan berkebangsaan — PW IPNU Sulsel terus
                                bergerak melalui program-program strategis di bidang pendidikan,
                                sosial, dan pemberdayaan ekonomi kader.
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="#program"
                                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-emerald-700/25 hover:-translate-y-px"
                            >
                                Lihat Program Kami
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </a>
                            <a
                                href="#pengurus"
                                className="inline-flex items-center gap-2 border-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
                            >
                                Kenali Pengurus
                            </a>
                        </div>
                    </div>

                    {/* Right — Stat Cards */}
                    <div className="grid grid-cols-2 gap-4">
                        {statCards(statistik).map((stat, index) => (
                            <div
                                key={stat.label}
                                className={`${stat.color} border rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300`}
                            >
                                <p className={`text-4xl font-extrabold ${stat.textColor} mb-1`}>
                                    <AnimatedCounter
                                        target={stat.value}
                                        suffix={stat.suffix}
                                        duration={1800 + index * 100}
                                    />
                                </p>
                                <p className="text-gray-800 font-semibold text-sm leading-tight">
                                    {stat.label}
                                </p>
                                <p className="text-gray-500 text-xs mt-1">{stat.sub}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
