<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Kita gunakan Schema::table() untuk MENGUBAH tabel 'users'
        Schema::table('users', function (Blueprint $table) {
            
            // Contoh menambahkan kolom 'role'
            // 'after('email')' berarti kolom ini akan diletakkan setelah kolom 'email'
            // 'default('user')' berarti jika tidak diisi, nilainya otomatis 'user'
            $table->string('role')->default('user')->after('email');

            // Contoh menambahkan kolom untuk foto profil
            // 'nullable()' berarti kolom ini boleh kosong (tidak wajib diisi)
            $table->string('foto_profil')->nullable()->after('role');
            
            // Tambahkan kolom lain yang Anda butuhkan di sini
            // $table->string('nomor_telepon')->nullable()->after('foto_profil');
            // $table->text('alamat')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     * (Fungsi ini untuk membatalkan/rollback migrasi)
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Hapus kolom jika migrasi dibatalkan
            $table->dropColumn('role');
            $table->dropColumn('foto_profil');
            // $table->dropColumn('nomor_telepon');
            // $table->dropColumn('alamat');
        });
    }
};