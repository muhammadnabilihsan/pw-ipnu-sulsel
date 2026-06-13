import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Save, ArrowLeft, UploadCloud } from 'lucide-react';

interface Arsip {
    id: number;
    judul: string;
    kategori: string;
    tanggal: string;
    file_path: string;
}

interface Props {
    arsip?: Arsip;
}

const KATEGORI_OPTIONS = [
    'Surat Keputusan',
    'Peraturan Organisasi',
    'Surat Edaran',
    'Modul Kaderisasi',
    'Materi Persidangan',
];

export default function Form({ arsip }: Props) {
    const isEditing = !!arsip;

    const { data, setData, post, processing, errors } = useForm({
        judul: arsip?.judul || '',
        kategori: arsip?.kategori || KATEGORI_OPTIONS[0],
        tanggal: arsip?.tanggal || new Date().toISOString().split('T')[0],
        file_upload: null as File | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        
        if (isEditing && arsip) {
            post(`/admin/arsip/${arsip.id}`, {
                data: { ...data, _method: 'put' },
            });
        } else {
            post('/admin/arsip');
        }
    };

    return (
        <>
            <Head title={isEditing ? 'Edit Arsip' : 'Upload Arsip'} />

            <div className="flex flex-col gap-6 p-4 max-w-2xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/arsip"
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">{isEditing ? 'Edit Informasi Arsip' : 'Upload Dokumen Baru'}</h2>
                        <p className="text-sm text-gray-500">Unggah file dokumen resmi yang akan tersedia di portal unduhan.</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                    <form onSubmit={submit} className="space-y-6">
                        {/* Judul */}
                        <div>
                            <label htmlFor="judul" className="block text-sm font-medium text-gray-700 mb-1">Judul / Nama Dokumen</label>
                            <input
                                id="judul"
                                type="text"
                                value={data.judul}
                                onChange={(e) => setData('judul', e.target.value)}
                                className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                placeholder="Contoh: Surat Edaran Peringatan Harlah IPNU..."
                                required
                            />
                            {errors.judul && <p className="text-sm text-rose-500 mt-1">{errors.judul}</p>}
                        </div>

                        {/* Kategori & Tanggal */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori Dokumen</label>
                                <select
                                    value={data.kategori}
                                    onChange={(e) => setData('kategori', e.target.value)}
                                    className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                >
                                    {KATEGORI_OPTIONS.map((kat) => (
                                        <option key={kat} value={kat}>{kat}</option>
                                    ))}
                                </select>
                                {errors.kategori && <p className="text-sm text-rose-500 mt-1">{errors.kategori}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Berlaku/Terbit</label>
                                <input
                                    type="date"
                                    value={data.tanggal}
                                    onChange={(e) => setData('tanggal', e.target.value)}
                                    className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                    required
                                />
                                {errors.tanggal && <p className="text-sm text-rose-500 mt-1">{errors.tanggal}</p>}
                            </div>
                        </div>

                        {/* File Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Upload File Dokumen</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-emerald-500 transition-colors bg-gray-50">
                                <div className="space-y-2 text-center">
                                    <UploadCloud className="mx-auto h-12 w-12 text-emerald-500" />
                                    <div className="flex text-sm text-gray-600 justify-center">
                                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-emerald-600 hover:text-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500 px-3 py-1.5 shadow-sm border border-gray-200">
                                            <span>Pilih File</span>
                                            <input
                                                id="file-upload"
                                                name="file-upload"
                                                type="file"
                                                className="sr-only"
                                                accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.rar"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file && file.size > 10 * 1024 * 1024) {
                                                        alert('Ukuran dokumen melebihi 10MB. Silakan pilih file dengan ukuran lebih kecil.');
                                                        e.target.value = '';
                                                        return;
                                                    }
                                                    setData('file_upload', file || null);
                                                }}
                                            />
                                        </label>
                                    </div>
                                    <p className="text-xs text-gray-500">Mendukung PDF, DOCX, ZIP, RAR (Maks. 10MB)</p>
                                    
                                    {data.file_upload ? (
                                        <div className="mt-4 p-2 bg-emerald-50 border border-emerald-100 rounded-lg">
                                            <p className="text-sm text-emerald-700 font-semibold">{data.file_upload.name}</p>
                                        </div>
                                    ) : (
                                        isEditing && (
                                            <p className="text-xs text-amber-600 font-medium bg-amber-50 inline-block px-2 py-1 rounded mt-2">
                                                Abaikan jika tidak ingin mengganti file lama.
                                            </p>
                                        )
                                    )}
                                </div>
                            </div>
                            {errors.file_upload && <p className="text-sm text-rose-500 mt-1">{errors.file_upload}</p>}
                        </div>

                        {/* Submit */}
                        <div className="flex justify-end pt-4 border-t border-gray-100">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm disabled:opacity-50"
                            >
                                <Save className="w-4 h-4" />
                                {processing ? 'Menyimpan...' : 'Simpan Arsip'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

Form.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Arsip', href: '/admin/arsip' },
        { title: 'Form', href: '#' },
    ],
};
