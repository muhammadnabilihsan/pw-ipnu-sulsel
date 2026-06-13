export default function HeroSection() {
    return (
        <section
            id="beranda"
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #064e3b 0%, #065f46 40%, #047857 100%)' }}
        >
            {/* === Decorative Background Layers === */}
            {/* Large glow top-right */}
            <div
                className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-20 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, #6ee7b7 0%, transparent 70%)',
                    transform: 'translate(30%, -30%)',
                }}
            />
            {/* Amber glow bottom-left */}
            <div
                className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)',
                    transform: 'translate(-30%, 30%)',
                }}
            />
            {/* Subtle grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />
            {/* Floating decorative circles */}
            <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full border border-white/10 pointer-events-none" />
            <div className="absolute top-1/3 right-1/3 w-48 h-48 rounded-full border border-white/5 pointer-events-none" />

            {/* === Main Content === */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center py-32 lg:py-40">
                    {/* Left Column — Text */}
                    <div>
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
                            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                            <span className="text-white/90 text-sm font-medium tracking-wide">
                                Ikatan Pelajar Nahdlatul Ulama
                            </span>
                        </div>

                        {/* Headline */}
                        <h1 className="text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] font-extrabold text-white leading-[1.1] tracking-tight mb-7">
                            Bersama{' '}
                            <span className="text-amber-400">Tumbuh,</span>
                            <br />
                            Bersama{' '}
                            <span className="relative">
                                <span className="relative z-10">Berjuang</span>
                                <span
                                    className="absolute bottom-1 left-0 right-0 h-3 opacity-20 rounded"
                                    style={{ background: '#fbbf24' }}
                                />
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-emerald-100 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
                            Pimpinan Wilayah IPNU Sulawesi Selatan — mewadahi, memberdayakan, dan
                            menginspirasi generasi pelajar Muslim yang berwawasan kebangsaan dan
                            keislaman.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#tentang"
                                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-200 shadow-2xl shadow-amber-600/40 hover:shadow-amber-500/50 hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Kenali Kami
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
                                href="#program"
                                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 hover:border-white/50 text-white px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Lihat Program
                            </a>
                        </div>

                        {/* Quick stats strip */}
                        <div className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/15">
                            {[
                                { value: '24', label: 'Kabupaten/Kota' },
                                { value: '186+', label: 'Komisariat' },
                                { value: '15K+', label: 'Kader Aktif' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-3xl font-extrabold text-white">
                                        {stat.value}
                                    </p>
                                    <p className="text-emerald-200 text-sm mt-0.5">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column — Decorative Card */}
                    <div className="hidden lg:flex justify-center items-center">
                        <div className="relative w-full max-w-md">
                            {/* Main card */}
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                                        <svg
                                            className="w-7 h-7 text-white"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 12.5L3.21 10.5 12 6.07l8.79 4.43L12 15.5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-white font-bold text-lg leading-tight">
                                            PW IPNU Sulsel
                                        </p>
                                        <p className="text-emerald-200 text-sm">Sejak 1954</p>
                                    </div>
                                </div>

                                <div className="space-y-3 pb-4">
                                    {[
                                        'Pendidikan & Pelatihan Kader',
                                        'Gerakan Sosial Kemanusiaan',
                                        'Pengembangan Ekonomi Kreatif',
                                        'Media & Digitalisasi IPNU',
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="w-5 h-5 bg-emerald-400/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-3 h-3 text-emerald-300"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={3}
                                                        d="M5 13l4 4L19 7"
                                                    />
                                                </svg>
                                            </div>
                                            <span className="text-white/80 text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Floating accent chip top-right */}
                            <div className="absolute top-6 -right-8 bg-amber-400 rounded-2xl px-4 py-3 shadow-xl shadow-amber-600/30">
                                <p className="text-emerald-900 font-bold text-sm">NU Sulsel</p>
                                <p className="text-emerald-800 text-xs font-medium">
                                    Aswaja ✦ Moderat
                                </p>
                            </div>

                            {/* Floating accent chip bottom-left */}
                            <div className="absolute -bottom-6 -left-6 bg-white/15 backdrop-blur border border-white/30 rounded-2xl px-4 py-3 shadow-xl">
                                <p className="text-white font-bold text-sm">Berdiri 1954</p>
                                <p className="text-emerald-200 text-xs">70+ Tahun Berkhidmat</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom wave divider */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                <svg
                    viewBox="0 0 1440 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    className="w-full h-16 md:h-20"
                >
                    <path
                        d="M0 80L60 72C120 64 240 48 360 44.7C480 41.3 600 49.3 720 53.3C840 57.3 960 57.3 1080 52C1200 46.7 1320 36 1380 30.7L1440 25.3V80H0Z"
                        fill="white"
                    />
                </svg>
            </div>
        </section>
    );
}
