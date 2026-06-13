<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class HomeController
{
    public function index(): Response
    {
        $berita = \App\Models\Berita::where('status', 'published')
            ->latest()
            ->take(3)
            ->get()
            ->map(function ($item) {
                return [
                    'id'       => $item->id,
                    'judul'    => $item->judul,
                    'kategori' => 'Berita',
                    'excerpt'  => str($item->konten)->stripTags()->limit(100),
                    'tanggal'  => $item->created_at->translatedFormat('d F Y'),
                    'slug'     => $item->slug,
                    'thumbnail'=> $item->thumbnail ? asset('storage/' . $item->thumbnail) : null,
                ];
            });

        $pengurus = [
            ['nama' => 'Ahmad Fauzi Ramadhan',  'jabatan' => 'Ketua Umum',           'foto' => null],
            ['nama' => 'Muhammad Iqbal Hakim',   'jabatan' => 'Wakil Ketua I',         'foto' => null],
            ['nama' => 'Siti Aisyah Putri',      'jabatan' => 'Sekretaris Umum',       'foto' => null],
            ['nama' => 'Abdullah Mas\'ud',        'jabatan' => 'Bendahara Umum',        'foto' => null],
            ['nama' => 'Nur Hidayat Syam',       'jabatan' => 'Ketua Bid. Pendidikan', 'foto' => null],
            ['nama' => 'Fatimah Zahra Basri',    'jabatan' => 'Ketua Bid. Sosial',     'foto' => null],
        ];

        $statistik = [
            'kabupaten'    => 24,
            'komisariat'   => 186,
            'kader'        => 15000,
            'tahun_berdiri' => 1954,
        ];

        return Inertia::render('home', compact('berita', 'pengurus', 'statistik'));
    }
}
