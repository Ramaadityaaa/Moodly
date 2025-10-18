<?php

namespace App\Http\Controllers\Auth;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class RegisterController extends Controller
{
    /**
     * Handle user registration with complete data and address.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return JsonResponse
     */
    public function register(Request $request): JsonResponse
    {
        // Validasi semua data yang dikirim dari AddressPage
        $validator = Validator::make($request->all(), [
            'name'          => 'required|string|max:255',
            'phone'         => 'required|string|max:15',
            'email'         => 'required|string|email|max:255|unique:users',
            'province'      => 'required|string|max:255',
            'city'          => 'required|string|max:255',
            'district'      => 'required|string|max:255',
            'postalCode'    => 'required|string|max:10',
            'streetAddress' => 'required|string', // Alamat detail dari halaman kedua
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Gabungkan alamat detail menjadi satu string untuk disimpan
        $fullAddress = "{$request->streetAddress}, {$request->district}, {$request->city}, {$request->province}, {$request->postalCode}";

        // Buat user baru dengan password sementara
        $user = User::create([
            'name'     => $request->name,
            'phone'    => $request->phone,
            'email'    => $request->email,
            'address'  => $fullAddress, // Simpan alamat yang sudah detail
            'password' => Hash::make(Str::random(16)),
            'role'     => 'user'
        ]);

        return response()->json([
            'message' => 'Registrasi data berhasil. Silakan buat kata sandi.',
            'user_id' => $user->id
        ], 201);
    }
}

