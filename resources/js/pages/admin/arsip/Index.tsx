import { Head, Link, useForm } from '@inertiajs/react';
import { Plus, Edit, Trash, FileBox } from 'lucide-react';

interface Arsip {
    id: number;
    judul: string;
    kategori: string;
    tanggal: string;
    ukuran_file: string;
    format_file: string;
}

interface Props {
    arsips: Arsip[];
}

export default function Index({ arsips }: Props) {
    const { delete: destroy } = useForm();

    const handleDelete = (id: number) => {
        if (confirm('Yakin ingin menghapus arsip dokumen ini? File yang terkait juga akan dihapus permanen.')) {
            destroy(`/admin/arsip/${id}`);
        }
    };

    return (
        <>
            <Head title="Kelola Arsip" />

            <div className="flex flex-col gap-6 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Arsip Dokumen</h2>
                        <p className="text-sm text-gray-500">Kelola file dokumen resmi untuk diunduh publik.</p>
                    </div>
                    <Link
                        href="/admin/arsip/create"
                        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm"
                    >
                        <Plus className="w-4 h-4" /> Upload Dokumen
                    </Link>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50/50 text-gray-500 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Dokumen</th>
                                    <th className="px-6 py-4">Kategori</th>
                                    <th className="px-6 py-4">Tanggal Berlaku</th>
                                    <th className="px-6 py-4">Info File</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {arsips.length > 0 ? (
                                    arsips.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                                                        <FileBox className="w-5 h-5" />
                                                    </div>
                                                    <span className="font-medium text-gray-900 line-clamp-1 max-w-xs">{item.judul}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2 py-1 rounded bg-gray-100 text-gray-700 text-xs font-medium">
                                                    {item.kategori}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">{new Date(item.tanggal).toLocaleDateString('id-ID')}</td>
                                            <td className="px-6 py-4 text-gray-500">
                                                {item.ukuran_file} • <span className="uppercase">{item.format_file}</span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/admin/arsip/${item.id}/edit`}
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
                                            Belum ada dokumen yang diunggah.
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
        { title: 'Arsip', href: '/admin/arsip' },
    ],
};
