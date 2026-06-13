import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { Map, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/public/Navbar';
import FooterSection from '@/components/public/FooterSection';

// ── Types ────────────────────────────────────────────────────────────────────

interface KabupatenData {
    kode: string;
    nama: string;
    tipe: 'kabupaten' | 'kota';
    komisariat: number;
    kader: number;
    ketua_pc: string;
    status: 'aktif' | 'berkembang' | 'perlu perhatian';
    keterangan: string;
}

interface Props {
    kabupaten: KabupatenData[];
    statistik: {
        total_kabupaten: number;
        total_komisariat: number;
        total_kader: number;
        kabupaten_aktif: number;
    };
}

// ── Dynamic import of PetaInteraktif (prevents SSR crash from Leaflet) ───────

type PetaInteraktifType = React.ComponentType<{
    kabupaten: KabupatenData[];
    statistik: Props['statistik'];
}>;

function MapLoadingPlaceholder() {
    return (
        <div className="flex items-center justify-center h-full min-h-[400px] bg-gray-50">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-500 text-sm font-medium">Memuat peta interaktif…</p>
                <p className="text-gray-400 text-xs mt-1">Harap tunggu sebentar</p>
            </div>
        </div>
    );
}

// ── Page Component ────────────────────────────────────────────────────────────

export default function Peta({ kabupaten, statistik }: Props) {
    // Dynamic import: only loads Leaflet in the browser, never on SSR
    const [PetaComp, setPetaComp] = useState<PetaInteraktifType | null>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        import('@/components/public/PetaInteraktif').then((mod) => {
            setPetaComp(() => mod.default);
        });
    }, []);

    return (
        <>
            <Head>
                <title>Peta Teritorial — PW IPNU Sulawesi Selatan</title>
                <meta
                    name="description"
                    content="Peta interaktif sebaran organisasi IPNU di seluruh 24 kabupaten/kota Sulawesi Selatan. Lihat jumlah komisariat, kader, dan ketua PC di setiap wilayah."
                />
                <meta property="og:title" content="Peta Teritorial IPNU Sulsel" />
            </Head>

            {/* Navbar — always starts white on this page (no hero section) */}
            <Navbar />

            <main className="min-h-screen bg-gray-50">
                {/* ── Page Header ─────────────────────────────────────── */}
                <div className="bg-white border-b border-gray-100 shadow-sm pt-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            {/* Title block */}
                            <div>
                                <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                                    <Link href="/" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
                                        <ArrowLeft className="w-3 h-3" />
                                        Beranda
                                    </Link>
                                    <span>/</span>
                                    <span className="text-gray-700 font-medium">Peta Teritorial</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-emerald-700 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                                        <Map className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">
                                            Peta Teritorial Interaktif
                                        </h1>
                                        <p className="text-gray-500 text-xs sm:text-sm">
                                            Sebaran PW IPNU di 24 Kabupaten/Kota Sulawesi Selatan
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Stat chips */}
                            <div className="flex flex-wrap gap-2">
                                <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                                    {statistik.total_komisariat} Komisariat
                                </span>
                                <span className="bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                                    {statistik.total_kader.toLocaleString('id-ID')} Kader
                                </span>
                                <span className="bg-gray-100 border border-gray-200 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">
                                    {statistik.total_kabupaten} Wilayah
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Map Container ────────────────────────────────────── */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                    {/*
                        Height strategy:
                        • mobile  (< sm):  sidebar 280px + map 400px = stacked
                        • tablet  (sm–lg): sidebar 320px + map 450px
                        • desktop (>= lg): single row, 72vh height
                        The inner flex layout handles sidebar/map splitting.
                    */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden"
                         style={{ height: 'clamp(720px, 80vh, 900px)' }}>
                        {PetaComp ? (
                            <PetaComp kabupaten={kabupaten} statistik={statistik} />
                        ) : (
                            <MapLoadingPlaceholder />
                        )}
                    </div>
                </div>

                {/* ── Disclaimer ───────────────────────────────────────── */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
                        <div className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs font-bold leading-none">!</span>
                        </div>
                        <p className="text-amber-800 text-sm leading-relaxed">
                            Data komisariat dan kader bersifat estimasi berdasarkan laporan organisasi terakhir (2024).
                            Untuk data resmi dan terkini, silakan hubungi sekretariat PW IPNU Sulsel.
                            Batas wilayah merupakan representasi visual yang disederhanakan.
                        </p>
                    </div>
                </div>
            </main>

            <FooterSection />
        </>
    );
}
