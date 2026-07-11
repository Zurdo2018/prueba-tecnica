import { useState, useEffect } from "react";
import FormularioUsuario from "./components/FormularioUsuario";
import ListaUsuario from "./components/ListaUsuario";
import {
  getUsuarios,
  crearUsuario,
  editarUsuario,
  borrarUsuario,
} from "./api/apiUsuario";

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [editando, setEditando] = useState(null);

  const cargar = async () => {
    try {
      const { data } = await getUsuarios();
      setUsuarios(data);
    } catch (e) {
      console.error("Error al cargar usuarios", e);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async (form) => {
    try {
      if (editando) await editarUsuario(editando.id, form);
      else await crearUsuario(form);
      setEditando(null);
      cargar();
    } catch (e) {
      alert("Error al guardar. Revisa los datos.");
      console.error(e.response?.data);
    }
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar este usuario?")) return;
    await borrarUsuario(id);
    cargar();
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">Registro de Usuarios</h1>
      <FormularioUsuario
        onGuardar={guardar}
        usuarioEditando={editando}
        onCancelar={() => setEditando(null)}
      />
      <ListaUsuario
        usuarios={usuarios}
        onEditar={setEditando}
        onEliminar={eliminar}
      />
    </div>
  );
}
