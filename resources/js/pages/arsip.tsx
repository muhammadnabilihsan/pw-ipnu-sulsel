import { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Search,
    FileText,
    Eye,
    ArrowLeft,
    FileArchive,
    FileBox,
    Filter,
} from 'lucide-react';
import Navbar from '@/components/public/Navbar';
import FooterSection from '@/components/public/FooterSection';

// ── Types ────────────────────────────────────────────────────────────────────

interface DokumenData {
    id: string;
    judul: string;
    kategori: string;
    tanggal: string;
    ukuran_file: string;
    format_file: string;
    url_download: string;
}

interface Props {
    kategori_list: string[];
    dokumen: DokumenData[];
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function getFileIcon(format: string) {
    switch (format.toLowerCase()) {
        case 'pdf':
            return <FileText className="w-8 h-8 text-rose-500" />;
        case 'docx':
        case 'doc':
            return <FileText className="w-8 h-8 text-blue-500" />;
        case 'zip':
        case 'rar':
            return <FileArchive className="w-8 h-8 text-amber-500" />;
        default:
            return <FileBox className="w-8 h-8 text-gray-500" />;
    }
}

function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(date);
}

// ── Page Component ────────────────────────────────────────────────────────────

export default function ArsipPage({ kategori_list, dokumen }: Props) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Semua');

    // Filter documents based on search and category
    const filteredDokumen = useMemo(() => {
        return dokumen.filter((doc) => {
            const matchSearch = doc.judul
                .toLowerCase()
                .includes(searchQuery.toLowerCase());
            const matchCategory =
                selectedCategory === 'Semua' || doc.kategori === selectedCategory;
            return matchSearch && matchCategory;
        });
    }, [dokumen, searchQuery, selectedCategory]);

    return (
        <>
            <Head>
                <title>Arsip Dokumen — PW IPNU Sulawesi Selatan</title>
                <meta
                    name="description"
                    content="Portal unduhan arsip dan dokumen resmi PW IPNU Sulawesi Selatan. Temukan pedoman, peraturan, dan materi kaderisasi di sini."
                />
            </Head>

            <Navbar />

            <main className="min-h-screen bg-gray-50 pt-20">
                {/* ── Page Header ─────────────────────────────────────── */}
                <div className="bg-emerald-800 border-b border-emerald-900 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <svg
                            className="absolute right-0 top-0 h-full w-1/2 transform translate-x-1/3"
                            fill="currentColor"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                        >
                            <polygon points="50,0 100,0 50,100 0,100" />
                        </svg>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
                        <div className="flex items-center gap-2 text-emerald-200 text-sm mb-4">
                            <Link
                                href="/"
                                className="hover:text-white transition-colors flex items-center gap-1"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Beranda
                            </Link>
                            <span>/</span>
                            <span className="text-white font-medium">Arsip Dokumen</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                            Portal Unduhan Arsip
                        </h1>
                        <p className="text-emerald-100 max-w-2xl text-sm sm:text-base leading-relaxed">
                            Pusat repositori dokumen resmi Pimpinan Wilayah Ikatan Pelajar
                            Nahdlatul Ulama Sulawesi Selatan. Anda dapat mencari dan mengunduh
                            peraturan, pedoman, materi, dan surat edaran di sini.
                        </p>
                    </div>
                </div>

                {/* ── Search & Filter Section ───────────────────────────── */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
                    <div className="bg-white rounded-2xl shadow-xl shadow-black/5 p-4 sm:p-6 border border-gray-100">
                        <div className="flex flex-col md:flex-row gap-4 items-center">
                            {/* Search Bar */}
                            <div className="relative flex-1 w-full">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Cari nama dokumen..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                                />
                            </div>

                            {/* Category Dropdown (Mobile) */}
                            <div className="w-full md:w-auto md:hidden relative">
                                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="w-full pl-11 pr-10 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
                                >
                                    {kategori_list.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Category Tabs (Desktop) */}
                        <div className="hidden md:flex flex-wrap gap-2 mt-6">
                            {kategori_list.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                        selectedCategory === cat
                                            ? 'bg-emerald-100 text-emerald-800'
                                            : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Document List ─────────────────────────────────────── */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">
                            {selectedCategory === 'Semua'
                                ? 'Semua Dokumen'
                                : `Kategori: ${selectedCategory}`}
                        </h2>
                        <span className="text-sm text-gray-500 bg-gray-200 px-3 py-1 rounded-full font-medium">
                            {filteredDokumen.length} File
                        </span>
                    </div>

                    {filteredDokumen.length > 0 ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                            {filteredDokumen.map((doc) => (
                                <div
                                    key={doc.id}
                                    className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 hover:shadow-xl hover:shadow-emerald-900/5 hover:-translate-y-1 transition-all duration-300 group flex flex-col sm:flex-row gap-5"
                                >
                                    {/* Icon */}
                                    <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-50 transition-colors">
                                        {getFileIcon(doc.format_file)}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider">
                                                {doc.format_file}
                                            </span>
                                            <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded text-xs font-semibold">
                                                {doc.kategori}
                                            </span>
                                        </div>

                                        <h3 className="text-gray-900 font-bold text-base sm:text-lg leading-snug mb-2 group-hover:text-emerald-700 transition-colors line-clamp-2">
                                            {doc.judul}
                                        </h3>

                                        <div className="flex items-center gap-4 text-xs text-gray-500">
                                            <span>{formatDate(doc.tanggal)}</span>
                                            <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                            <span>{doc.ukuran_file}</span>
                                        </div>
                                    </div>

                                    {/* Action */}
                                    <div className="flex sm:flex-col justify-end sm:justify-center mt-4 sm:mt-0 flex-shrink-0">
                                        <a
                                            href={doc.url_download}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors duration-300"
                                            aria-label={`Lihat ${doc.judul}`}
                                        >
                                            <Eye className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-gray-300" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">
                                Dokumen Tidak Ditemukan
                            </h3>
                            <p className="text-gray-500 max-w-sm mx-auto text-sm">
                                Kami tidak menemukan dokumen yang sesuai dengan kata kunci atau
                                filter yang Anda pilih. Coba gunakan kata kunci lain.
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('Semua');
                                }}
                                className="mt-6 text-emerald-600 font-semibold hover:text-emerald-700 text-sm"
                            >
                                Reset Filter
                            </button>
                        </div>
                    )}
                </div>
            </main>

            <FooterSection />
        </>
    );
}
