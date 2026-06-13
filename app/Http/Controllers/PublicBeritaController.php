<?php

namespace App\Http\Controllers;

use App\Models\Berita;
use Inertia\Inertia;
use Inertia\Response;

class PublicBeritaController extends Controller
{
    public function index(): Response
    {
        $beritas = Berita::with('user:id,name')
            ->where('status', 'published')
            ->latest()
            ->paginate(9)
            ->through(function ($item) {
                return [
                    'id'       => $item->id,
                    'judul'    => $item->judul,
                    'kategori' => 'Berita',
                    'excerpt'  => str($item->konten)->stripTags()->limit(120),
                    'tanggal'  => $item->created_at->translatedFormat('d F Y'),
                    'slug'     => $item->slug,
                    'thumbnail'=> $item->thumbnail ? asset('storage/' . $item->thumbnail) : null,
                    'author'   => $item->user->name ?? 'Admin',
                ];
            });

        return Inertia::render('public/berita/Index', [
            'beritas' => $beritas
        ]);
    }

    public function show($slug): Response
    {
        $berita = Berita::with('user:id,name')
            ->where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $related = Berita::where('status', 'published')
            ->where('id', '!=', $berita->id)
            ->latest()
            ->take(3)
            ->get()
            ->map(function ($item) {
                return [
                    'id'       => $item->id,
                    'judul'    => $item->judul,
                    'tanggal'  => $item->created_at->translatedFormat('d F Y'),
                    'slug'     => $item->slug,
                    'thumbnail'=> $item->thumbnail ? asset('storage/' . $item->thumbnail) : null,
                ];
            });

        return Inertia::render('public/berita/Show', [
            'berita' => [
                'id'       => $berita->id,
                'judul'    => $berita->judul,
                'konten'   => $berita->konten,
                'tanggal'  => $berita->created_at->translatedFormat('d F Y'),
                'thumbnail'=> $berita->thumbnail ? asset('storage/' . $berita->thumbnail) : null,
                'author'   => $berita->user->name ?? 'Admin',
            ],
            'related' => $related
        ]);
    }
}
