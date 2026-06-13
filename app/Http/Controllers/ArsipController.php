<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class ArsipController
{
    public function index(): Response
    {
        // Daftar kategori untuk filter frontend
        $kategori_list = [
            'Semua',
            'Surat Keputusan',
            'Peraturan Organisasi',
            'Surat Edaran',
            'Modul Kaderisasi',
            'Materi Persidangan',
        ];

        $dokumen = \App\Models\Arsip::latest()
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'judul' => $item->judul,
                    'kategori' => $item->kategori,
                    'tanggal' => \Carbon\Carbon::parse($item->tanggal)->translatedFormat('d M Y'),
                    'ukuran_file' => $item->ukuran_file,
                    'format_file' => $item->format_file,
                    'url_download' => asset('storage/' . $item->file_path),
                ];
            });

        return Inertia::render('arsip', compact('kategori_list', 'dokumen'));
    }
}
