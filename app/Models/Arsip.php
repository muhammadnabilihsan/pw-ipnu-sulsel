<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Arsip extends Model
{
    protected $fillable = [
        'judul',
        'kategori',
        'tanggal',
        'file_path',
        'format_file',
        'ukuran_file',
    ];
}
