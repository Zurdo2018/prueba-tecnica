import { useState, useEffect } from "react";

const ESTADO_INICIAL = {
  identificacion: "",
  nombre_usuario: "",
  apellidos: "",
  nombres: "",
  fecha_nacimiento: "",
  celular: "",
  telefono: "",
  correo_personal: "",
  estado_civil: "",
  sexo: "",
  direccion: "",
};

export default function FormularioUsuario({
  onGuardar,
  usuarioEditando,
  onCancelar,
}) {
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (usuarioEditando) setForm(usuarioEditando);
    else setForm(ESTADO_INICIAL);
  }, [usuarioEditando]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validar = () => {
    const err = {};
    if (!form.identificacion) err.identificacion = "Requerido";
    if (!form.nombres) err.nombres = "Requerido";
    if (!form.apellidos) err.apellidos = "Requerido";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.correo_personal))
      err.correo_personal = "Correo inválido";
    if (!form.fecha_nacimiento) err.fecha_nacimiento = "Requerido";
    setErrores(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;
    onGuardar(form);
    setForm(ESTADO_INICIAL);
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      {[
        ["identificacion", "Identificación", "text"],
        ["nombre_usuario", "Nombre de usuario", "text"],
        ["apellidos", "Apellidos", "text"],
        ["nombres", "Nombres", "text"],
        ["fecha_nacimiento", "Fecha de nacimiento", "date"],
        ["celular", "Celular", "text"],
        ["telefono", "Teléfono", "text"],
        ["correo_personal", "Correo personal", "email"],
        ["direccion", "Dirección", "text"],
      ].map(([name, label, type]) => (
        <div className="col-md-6" key={name}>
          <label className="form-label">{label}</label>
          <input
            type={type}
            name={name}
            value={form[name]}
            onChange={handleChange}
            className={`form-control ${errores[name] ? "is-invalid" : ""}`}
          />
          {errores[name] && (
            <div className="invalid-feedback">{errores[name]}</div>
          )}
        </div>
      ))}

      <div className="col-md-6">
        <label className="form-label">Estado civil</label>
        <select
          name="estado_civil"
          value={form.estado_civil}
          onChange={handleChange}
          className="form-select"
        >
          <option value="">Seleccione...</option>
          <option>Soltero</option>
          <option>Casado</option>
          <option>Divorciado</option>
          <option>Viudo</option>
        </select>
      </div>

      <div className="col-md-6">
        <label className="form-label">Sexo</label>
        <select
          name="sexo"
          value={form.sexo}
          onChange={handleChange}
          className="form-select"
        >
          <option value="">Seleccione...</option>
          <option>Masculino</option>
          <option>Femenino</option>
          <option>Otro</option>
        </select>
      </div>

      <div className="col-12">
        <button type="submit" className="btn btn-primary">
          {usuarioEditando ? "Actualizar" : "Guardar"}
        </button>
        {usuarioEditando && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={onCancelar}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
