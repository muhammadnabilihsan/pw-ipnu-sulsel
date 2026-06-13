import { Head } from '@inertiajs/react';
import Navbar from '@/components/public/Navbar';
import HeroSection from '@/components/public/HeroSection';
import AboutSection from '@/components/public/AboutSection';
import ProgramSection from '@/components/public/ProgramSection';
import BeritaSection from '@/components/public/BeritaSection';
import PengurusSection from '@/components/public/PengurusSection';
import GaleriSection from '@/components/public/GaleriSection';
import FooterSection from '@/components/public/FooterSection';

interface Berita {
    id: number;
    judul: string;
    kategori: string;
    excerpt: string;
    tanggal: string;
    slug: string;
}

interface Pengurus {
    nama: string;
    jabatan: string;
    foto: string | null;
}

interface Statistik {
    kabupaten: number;
    komisariat: number;
    kader: number;
    tahun_berdiri: number;
}

interface Props {
    berita: Berita[];
    pengurus: Pengurus[];
    statistik: Statistik;
}

export default function Home({ berita, pengurus, statistik }: Props) {
    return (
        <>
            <Head>
                <title>Beranda — PW IPNU Sulawesi Selatan</title>
                <meta
                    name="description"
                    content="Pimpinan Wilayah Ikatan Pelajar Nahdlatul Ulama (PW IPNU) Sulawesi Selatan — Organisasi kepelajaran NU yang bergerak di bidang pendidikan, sosial, dan pemberdayaan kader pelajar Muslim se-Sulawesi Selatan."
                />
                <meta
                    name="keywords"
                    content="IPNU, Sulawesi Selatan, Nahdlatul Ulama, pelajar NU, Makassar, organisasi pelajar Islam"
                />
                <meta property="og:title" content="PW IPNU Sulawesi Selatan" />
                <meta
                    property="og:description"
                    content="Bersama Tumbuh, Bersama Berjuang — PW IPNU Sulsel hadir untuk pelajar Muslim Sulawesi Selatan."
                />
                <meta property="og:type" content="website" />
            </Head>

            {/* Fixed Navbar */}
            <Navbar />

            <main>
                {/* 1. Hero — Full viewport landing */}
                <HeroSection />

                {/* 2. Tentang Kami — Profil + animated stats */}
                <AboutSection statistik={statistik} />

                {/* 3. Program Unggulan — 6 program cards */}
                <ProgramSection />

                {/* 4. Berita & Kegiatan — 3 news cards */}
                <BeritaSection berita={berita} />

                {/* 5. Struktur Pengurus — 6 board member cards */}
                <PengurusSection pengurus={pengurus} />

                {/* 6. Galeri — Masonry photo grid + lightbox */}
                <GaleriSection />
            </main>

            {/* Footer with contact + CTA */}
            <FooterSection />
        </>
    );
}
