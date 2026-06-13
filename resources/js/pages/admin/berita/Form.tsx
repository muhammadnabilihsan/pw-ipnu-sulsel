import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';

interface Berita {
    id: number;
    judul: string;
    konten: string;
    status: 'draft' | 'published';
    thumbnail: string | null;
}

interface Props {
    berita?: Berita;
}

const MenuBar = ({ editor }: { editor: any }) => {
    if (!editor) return null;

    return (
        <div className="border border-gray-200 bg-gray-50 rounded-t-xl p-2 flex flex-wrap gap-1">
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBold().run()}
                disabled={!editor.can().chain().focus().toggleBold().run()}
                className={`px-2 py-1 rounded text-sm font-bold ${editor.isActive('bold') ? 'bg-emerald-100 text-emerald-800' : 'hover:bg-gray-200'}`}
            >
                B
            </button>
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                disabled={!editor.can().chain().focus().toggleItalic().run()}
                className={`px-2 py-1 rounded text-sm italic ${editor.isActive('italic') ? 'bg-emerald-100 text-emerald-800' : 'hover:bg-gray-200'}`}
            >
                I
            </button>
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={`px-2 py-1 rounded text-sm font-bold ${editor.isActive('heading', { level: 2 }) ? 'bg-emerald-100 text-emerald-800' : 'hover:bg-gray-200'}`}
            >
                H2
            </button>
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={`px-2 py-1 rounded text-sm ${editor.isActive('bulletList') ? 'bg-emerald-100 text-emerald-800' : 'hover:bg-gray-200'}`}
            >
                List
            </button>
        </div>
    );
};

export default function Form({ berita }: Props) {
    const isEditing = !!berita;

    const { data, setData, post, put, processing, errors } = useForm({
        judul: berita?.judul || '',
        konten: berita?.konten || '',
        status: berita?.status || 'draft',
        thumbnail: null as File | null,
    });

    const editor = useEditor({
        extensions: [StarterKit],
        content: data.konten,
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[250px] p-4 bg-white border border-t-0 border-gray-200 rounded-b-xl',
            },
        },
        onUpdate: ({ editor }) => {
            setData('konten', editor.getHTML());
        },
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        
        if (isEditing && berita) {
            // Because we might be uploading a file with PUT method, Inertia recommends using POST with _method=PUT
            post(`/admin/berita/${berita.id}`, {
                data: { ...data, _method: 'put' },
            });
        } else {
            post('/admin/berita');
        }
    };

    return (
        <>
            <Head title={isEditing ? 'Edit Berita' : 'Tambah Berita'} />

            <div className="flex flex-col gap-6 p-4 max-w-4xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/berita"
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">{isEditing ? 'Edit Berita' : 'Tambah Berita Baru'}</h2>
                        <p className="text-sm text-gray-500">Tulis artikel berita untuk dipublikasikan ke halaman utama.</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                    <form onSubmit={submit} className="space-y-6">
                        {/* Judul */}
                        <div>
                            <label htmlFor="judul" className="block text-sm font-medium text-gray-700 mb-1">Judul Berita</label>
                            <input
                                id="judul"
                                type="text"
                                value={data.judul}
                                onChange={(e) => setData('judul', e.target.value)}
                                className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                placeholder="Masukkan judul..."
                            />
                            {errors.judul && <p className="text-sm text-rose-500 mt-1">{errors.judul}</p>}
                        </div>

                        {/* Tiptap Editor */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Konten Berita</label>
                            <div>
                                <MenuBar editor={editor} />
                                <EditorContent editor={editor} />
                            </div>
                            {errors.konten && <p className="text-sm text-rose-500 mt-1">{errors.konten}</p>}
                        </div>

                        {/* Thumbnail & Status Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Gambar Thumbnail</label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-emerald-500 transition-colors bg-gray-50">
                                    <div className="space-y-1 text-center">
                                        <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                        <div className="flex text-sm text-gray-600 justify-center">
                                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-emerald-600 hover:text-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500 px-2 py-1 shadow-sm border border-gray-200">
                                                <span>Upload a file</span>
                                                <input
                                                    id="file-upload"
                                                    name="file-upload"
                                                    type="file"
                                                    className="sr-only"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file && file.size > 5 * 1024 * 1024) {
                                                            alert('Ukuran file melebihi 5MB. Silakan pilih foto dengan ukuran lebih kecil.');
                                                            e.target.value = '';
                                                            return;
                                                        }
                                                        setData('thumbnail', file || null);
                                                    }}
                                                />
                                            </label>
                                        </div>
                                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                                        {data.thumbnail && <p className="text-sm text-emerald-600 font-medium">{data.thumbnail.name}</p>}
                                        {isEditing && berita.thumbnail && !data.thumbnail && (
                                            <p className="text-xs text-gray-400">Terdapat gambar sebelumnya. Upload file baru untuk menimpa.</p>
                                        )}
                                    </div>
                                </div>
                                {errors.thumbnail && <p className="text-sm text-rose-500 mt-1">{errors.thumbnail}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status Publikasi</label>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value as 'draft' | 'published')}
                                    className="w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                >
                                    <option value="draft">Draft (Simpan Sementara)</option>
                                    <option value="published">Published (Publikasikan)</option>
                                </select>
                                {errors.status && <p className="text-sm text-rose-500 mt-1">{errors.status}</p>}
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="flex justify-end pt-4 border-t border-gray-100">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm disabled:opacity-50"
                            >
                                <Save className="w-4 h-4" />
                                {processing ? 'Menyimpan...' : 'Simpan Berita'}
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
        { title: 'Berita', href: '/admin/berita' },
        { title: 'Form', href: '#' },
    ],
};
