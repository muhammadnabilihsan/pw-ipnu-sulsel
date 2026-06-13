<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Arsip;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class ArsipController extends Controller
{
    public function index()
    {
        $arsips = Arsip::latest()->get();
        return Inertia::render('admin/arsip/Index', compact('arsips'));
    }

    public function create()
    {
        return Inertia::render('admin/arsip/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'tanggal' => 'required|date',
            'file_upload' => 'required|file|max:10240', // Max 10MB
        ]);

        $file = $request->file('file_upload');
        $validated['format_file'] = $file->getClientOriginalExtension();
        
        // Calculate size in readable format
        $bytes = $file->getSize();
        $units = ['B', 'KB', 'MB', 'GB'];
        $i = 0;
        while ($bytes >= 1024 && $i < count($units) - 1) {
            $bytes /= 1024;
            $i++;
        }
        $validated['ukuran_file'] = round($bytes, 2) . ' ' . $units[$i];

        $validated['file_path'] = $file->store('arsip', 'public');

        Arsip::create($validated);

        return redirect()->route('admin.arsip.index')->with('success', 'Arsip berhasil diunggah.');
    }

    public function edit(Arsip $arsip)
    {
        return Inertia::render('admin/arsip/Form', compact('arsip'));
    }

    public function update(Request $request, Arsip $arsip)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'tanggal' => 'required|date',
            'file_upload' => 'nullable|file|max:10240',
        ]);

        if ($request->hasFile('file_upload')) {
            if ($arsip->file_path) {
                Storage::disk('public')->delete($arsip->file_path);
            }
            $file = $request->file('file_upload');
            $validated['format_file'] = $file->getClientOriginalExtension();
            
            $bytes = $file->getSize();
            $units = ['B', 'KB', 'MB', 'GB'];
            $i = 0;
            while ($bytes >= 1024 && $i < count($units) - 1) {
                $bytes /= 1024;
                $i++;
            }
            $validated['ukuran_file'] = round($bytes, 2) . ' ' . $units[$i];
            $validated['file_path'] = $file->store('arsip', 'public');
        }

        $arsip->update($validated);

        return redirect()->route('admin.arsip.index')->with('success', 'Arsip berhasil diperbarui.');
    }

    public function destroy(Arsip $arsip)
    {
        if ($arsip->file_path) {
            Storage::disk('public')->delete($arsip->file_path);
        }
        $arsip->delete();

        return redirect()->route('admin.arsip.index')->with('success', 'Arsip berhasil dihapus.');
    }
}
