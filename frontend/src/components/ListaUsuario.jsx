export default function ListaUsuario({ usuarios, onEditar, onEliminar }) {
  if (usuarios.length === 0)
    return <p className="text-muted">No hay usuarios registrados.</p>;

  return (
    <table className="table table-striped mt-4">
      <thead>
        <tr>
          <th>Identificación</th>
          <th>Nombres</th>
          <th>Apellidos</th>
          <th>Correo</th>
          <th>Celular</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map((u) => (
          <tr key={u.id}>
            <td>{u.identificacion}</td>
            <td>{u.nombres}</td>
            <td>{u.apellidos}</td>
            <td>{u.correo_personal}</td>
            <td>{u.celular}</td>
            <td>
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => onEditar(u)}
              >
                Editar
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onEliminar(u.id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
