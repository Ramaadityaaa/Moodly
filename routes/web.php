<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Di sinilah kita akan memuat aplikasi React kita.
|
*/

// Rute ini akan menangkap SEMUA permintaan URL (termasuk '/')
// dan mengarahkannya ke view 'app.blade.php'.
Route::get('/{any}', function () {
    return view('app'); // Memuat file resources/views/app.blade.php
})->where('any', '.*'); // Memastikan ini menangkap semua string URL