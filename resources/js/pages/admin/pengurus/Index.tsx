import { Head, Link, useForm } from '@inertiajs/react';
import { Plus, Edit, Trash, Users } from 'lucide-react';

interface Pengurus {
    id: number;
    nama: string;
    jabatan: string;
    divisi: string | null;
    urutan: number;
}

interface Props {
    penguruses: Pengurus[];
}

export default function Index({ penguruses }: Props) {
    const { delete: destroy } = useForm();

    const handleDelete = (id: number) => {
        if (confirm('Yakin ingin menghapus data pengurus ini?')) {
            destroy(`/admin/pengurus/${id}`);
        }
    };

    return (
        <>
            <Head title="Kelola Pengurus" />

            <div className="flex flex-col gap-6 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Struktur Pengurus</h2>
                        <p className="text-sm text-gray-500">Kelola data jajaran pengurus PW IPNU Sulawesi Selatan.</p>
                    </div>
                    <Link
                        href="/admin/pengurus/create"
                        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm"
                    >
                        <Plus className="w-4 h-4" /> Tambah Pengurus
                    </Link>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50/50 text-gray-500 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 w-16 text-center">No</th>
                                    <th className="px-6 py-4">Nama Lengkap</th>
                                    <th className="px-6 py-4">Jabatan</th>
                                    <th className="px-6 py-4">Divisi / Lembaga</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {penguruses.length > 0 ? (
                                    penguruses.map((item, index) => (
                                        <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4 text-center font-medium text-gray-400">
                                                {item.urutan || index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                                                        <Users className="w-4 h-4" />
                                                    </div>
                                                    <span className="font-bold text-gray-900">{item.nama}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-emerald-700">{item.jabatan}</td>
                                            <td className="px-6 py-4 text-gray-500">{item.divisi || '-'}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/admin/pengurus/${item.id}/edit`}
                                                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                                                        title="Hapus"
                                                    >
                                                        <Trash className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                            Belum ada data pengurus yang ditambahkan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Pengurus', href: '/admin/pengurus' },
    ],
};
