import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Accept': 'application/json' },
});

export const getUsuarios   = ()        => api.get('/usuarios');
export const getUsuario    = (id)      => api.get(`/usuarios/${id}`);
export const crearUsuario  = (data)    => api.post('/usuarios', data);
export const editarUsuario = (id, data) => api.put(`/usuarios/${id}`, data);
export const borrarUsuario = (id)      => api.delete(`/usuarios/${id}`);