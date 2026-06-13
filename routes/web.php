<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\PetaController;
use App\Http\Controllers\ArsipController as PublicArsipController;
use App\Http\Controllers\Admin\BeritaController;
use App\Http\Controllers\Admin\ArsipController;
use App\Http\Controllers\Admin\PengurusController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/peta', [PetaController::class, 'index'])->name('peta');
Route::get('/arsip', [PublicArsipController::class, 'index'])->name('arsip');
Route::get('/berita', [\App\Http\Controllers\PublicBeritaController::class, 'index'])->name('berita.index');
Route::get('/berita/{slug}', [\App\Http\Controllers\PublicBeritaController::class, 'show'])->name('berita.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia\Inertia::render('dashboard', [
            'stats' => [
                'berita' => \App\Models\Berita::count(),
                'arsip' => \App\Models\Arsip::count(),
                'pengurus' => \App\Models\Pengurus::count(),
            ]
        ]);
    })->name('dashboard');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::resource('berita', BeritaController::class)->parameters(['berita' => 'berita']);
        Route::resource('arsip', ArsipController::class)->parameters(['arsip' => 'arsip']);
        Route::resource('pengurus', PengurusController::class)->parameters(['pengurus' => 'pengurus']);
    });
});

require __DIR__.'/settings.php';
