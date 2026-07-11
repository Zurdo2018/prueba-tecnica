<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CrearUsuarioRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'identificacion'   => 'required|string|max:50|unique:usuarios,identificacion',
            'nombre_usuario'   => 'required|string|max:100',
            'apellidos'        => 'required|string|max:100',
            'nombres'          => 'required|string|max:100',
            'fecha_nacimiento' => 'required|date',
            'celular'          => 'required|string|max:20',
            'telefono'         => 'nullable|string|max:20',
            'correo_personal'  => 'required|email|unique:usuarios,correo_personal',
            'estado_civil'     => 'required|string|max:30',
            'sexo'             => 'required|string|max:20',
            'direccion'        => 'required|string|max:255',
        ];
    }
}
