import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';

interface Pengurus {
    id: number;
    nama: string;
    jabatan: string;
    divisi: string | null;
    urutan: number;
    foto: string | null;
}

interface Props {
    pengurus?: Pengurus;
}

export default function Form({ pengurus }: Props) {
    const isEditing = !!pengurus;

    const { data, setData, post, processing, errors } = useForm({
        nama: pengurus?.nama || '',
        jabatan: pengurus?.jabatan || '',
        divisi: pengurus?.divisi || '',
        urutan: pengurus?.urutan || 0,
        foto: null as File | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        
        if (isEditing && pengurus) {
            post(`/admin/pengurus/${pengurus.id}`, {
                data: { ...data, _method: 'put' },
            });
        } else {
            post('/admin/pengurus');
        }
    };

    return (
        <>
            <Head title={isEditing ? 'Edit Pengurus' : 'Tambah Pengurus'} />

            <div className="flex flex-col gap-6 p-4 max-w-2xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/pengurus"
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">{isEditing ? 'Edit Data Pengurus' : 'Tambah Pengurus Baru'}</h2>
                        <p className="text-sm text-gray-500">Masukkan informasi detail profil anggota pengurus.</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                    <form onSubmit={submit} className="space-y-6">
                        {/* Nama & Jabatan */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="nama" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                                <input
                                    id="nama"
                                    type="text"
                                    value={data.nama}
                                    onChange={(e) => setData('nama', e.target.value)}
                                    className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                    placeholder="Nama beserta gelar..."
                                    required
                                />
                                {errors.nama && <p className="text-sm text-rose-500 mt-1">{errors.nama}</p>}
                            </div>

                            <div>
                                <label htmlFor="jabatan" className="block text-sm font-medium text-gray-700 mb-1">Jabatan Utama</label>
                                <input
                                    id="jabatan"
                                    type="text"
                                    value={data.jabatan}
                                    onChange={(e) => setData('jabatan', e.target.value)}
                                    className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                    placeholder="Contoh: Ketua Umum"
                                    required
                                />
                                {errors.jabatan && <p className="text-sm text-rose-500 mt-1">{errors.jabatan}</p>}
                            </div>
                        </div>

                        {/* Divisi & Urutan */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="divisi" className="block text-sm font-medium text-gray-700 mb-1">Divisi / Lembaga (Opsional)</label>
                                <input
                                    id="divisi"
                                    type="text"
                                    value={data.divisi}
                                    onChange={(e) => setData('divisi', e.target.value)}
                                    className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                    placeholder="Departemen Jaringan..."
                                />
                                {errors.divisi && <p className="text-sm text-rose-500 mt-1">{errors.divisi}</p>}
                            </div>

                            <div>
                                <label htmlFor="urutan" className="block text-sm font-medium text-gray-700 mb-1">Nomor Urut Tampil</label>
                                <input
                                    id="urutan"
                                    type="number"
                                    value={data.urutan}
                                    onChange={(e) => setData('urutan', Number(e.target.value))}
                                    className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                    placeholder="0"
                                />
                                <p className="text-xs text-gray-500 mt-1">Gunakan angka kecil (misal 1) agar tampil lebih awal.</p>
                                {errors.urutan && <p className="text-sm text-rose-500 mt-1">{errors.urutan}</p>}
                            </div>
                        </div>

                        {/* Foto Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Foto Pengurus (Opsional)</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-emerald-500 transition-colors bg-gray-50">
                                <div className="space-y-2 text-center">
                                    <ImageIcon className="mx-auto h-12 w-12 text-emerald-500" />
                                    <div className="flex text-sm text-gray-600 justify-center">
                                        <label htmlFor="foto" className="relative cursor-pointer bg-white rounded-md font-medium text-emerald-600 hover:text-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500 px-3 py-1.5 shadow-sm border border-gray-200">
                                            <span>Pilih Foto</span>
                                            <input
                                                id="foto"
                                                name="foto"
                                                type="file"
                                                className="sr-only"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file && file.size > 5 * 1024 * 1024) {
                                                        alert('Ukuran foto melebihi 5MB. Silakan pilih foto dengan ukuran lebih kecil.');
                                                        e.target.value = '';
                                                        return;
                                                    }
                                                    setData('foto', file || null);
                                                }}
                                            />
                                        </label>
                                    </div>
                                    <p className="text-xs text-gray-500">Mendukung PNG, JPG, JPEG (Maks. 5MB)</p>
                                    
                                    {data.foto ? (
                                        <div className="mt-4 p-2 bg-emerald-50 border border-emerald-100 rounded-lg">
                                            <p className="text-sm text-emerald-700 font-semibold">{data.foto.name}</p>
                                        </div>
                                    ) : (
                                        isEditing && pengurus.foto && (
                                            <p className="text-xs text-amber-600 font-medium bg-amber-50 inline-block px-2 py-1 rounded mt-2">
                                                Abaikan jika tidak ingin mengganti foto yang sudah ada.
                                            </p>
                                        )
                                    )}
                                </div>
                            </div>
                            {errors.foto && <p className="text-sm text-rose-500 mt-1">{errors.foto}</p>}
                        </div>

                        {/* Submit */}
                        <div className="flex justify-end pt-4 border-t border-gray-100">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm disabled:opacity-50"
                            >
                                <Save className="w-4 h-4" />
                                {processing ? 'Menyimpan...' : 'Simpan Pengurus'}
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
        { title: 'Pengurus', href: '/admin/pengurus' },
        { title: 'Form', href: '#' },
    ],
};
