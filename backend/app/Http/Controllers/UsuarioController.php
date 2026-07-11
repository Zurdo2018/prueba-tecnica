<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use App\Http\Requests\CrearUsuarioRequest;
use App\Http\Requests\ActUsuarioRequest;
use Illuminate\Http\JsonResponse;

class UsuarioController extends Controller
{
    // GET /api/usuarios
    public function index(): JsonResponse
    {
        return response()->json(Usuario::latest()->get());
    }

    // POST /api/usuarios
    public function store(CrearUsuarioRequest $request): JsonResponse
    {
        $usuario = Usuario::create($request->validated());
        return response()->json($usuario, 201);
    }

    // GET /api/usuarios/{usuario}
    public function show(Usuario $usuario): JsonResponse
    {
        return response()->json($usuario);
    }

    // PUT/PATCH /api/usuarios/{usuario}
    public function update(ActUsuarioRequest $request, Usuario $usuario): JsonResponse
    {
        $usuario->update($request->validated());
        return response()->json($usuario);
    }

    // DELETE /api/usuarios/{usuario}
    public function destroy(Usuario $usuario): JsonResponse
    {
        $usuario->delete();
        return response()->json(null, 204);
    }
}