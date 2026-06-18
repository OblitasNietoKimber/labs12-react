// src/pages/RegistroCurso.tsx
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { NuevoCurso } from '../types'

// Esta página recibe la función "agregarCurso" desde App.tsx por props.
// Así, cuando se guarda un curso aquí, App.tsx actualiza la lista
// y se refleja automáticamente en /cursos.
interface RegistroCursoProps {
  agregarCurso: (curso: NuevoCurso) => void
}

// Estado inicial del formulario, reutilizado también para "limpiar" después de guardar
const estadoInicial: NuevoCurso = {
  titulo:      '',
  descripcion: '',
  duracion:    '',
  nivel:       'Básico',
  imagen:      '',
  aula:        'A010',
}

function RegistroCurso({ agregarCurso }: RegistroCursoProps) {
  const [form, setForm] = useState<NuevoCurso>(estadoInicial)
  const [errores, setErrores] = useState<Partial<Record<keyof NuevoCurso, string>>>({})
  const [mensajeExito, setMensajeExito] = useState(false)

  // Maneja cambios de cualquier input/select y actualiza el campo correspondiente
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  // Validación simple: campos obligatorios no vacíos
  const validar = (): boolean => {
    const nuevosErrores: Partial<Record<keyof NuevoCurso, string>> = {}

    if (!form.titulo.trim())      nuevosErrores.titulo      = 'El título es obligatorio.'
    if (!form.descripcion.trim()) nuevosErrores.descripcion = 'La descripción es obligatoria.'
    if (!form.duracion.trim())    nuevosErrores.duracion    = 'La duración es obligatoria.'

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (!validar()) return

    // Si no se especifica imagen, usamos un placeholder con el título del curso
    const cursoAEnviar: NuevoCurso = {
      ...form,
      imagen: form.imagen.trim() || `https://placehold.co/400x200/6c757d/white?text=${encodeURIComponent(form.titulo)}`,
    }

    agregarCurso(cursoAEnviar)

    // Limpiar formulario y mostrar mensaje de éxito
    setForm(estadoInicial)
    setErrores({})
    setMensajeExito(true)

    // El mensaje de éxito desaparece solo después de 3 segundos
    setTimeout(() => setMensajeExito(false), 3000)
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <h2 className="mb-4">📝 Registro de Curso</h2>
        <p className="text-muted">
          Completa el formulario para agregar un nuevo curso al catálogo.
        </p>

        {mensajeExito && (
          <div className="alert alert-success" role="alert">
            ✅ ¡Curso agregado correctamente!
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Título */}
          <div className="mb-3">
            <label htmlFor="titulo" className="form-label">Título del curso *</label>
            <input
              type="text"
              id="titulo"
              name="titulo"
              className={`form-control ${errores.titulo ? 'is-invalid' : ''}`}
              value={form.titulo}
              onChange={handleChange}
              placeholder="Ej: React desde Cero"
            />
            {errores.titulo && <div className="invalid-feedback">{errores.titulo}</div>}
          </div>

          {/* Descripción */}
          <div className="mb-3">
            <label htmlFor="descripcion" className="form-label">Descripción *</label>
            <textarea
              id="descripcion"
              name="descripcion"
              className={`form-control ${errores.descripcion ? 'is-invalid' : ''}`}
              rows={3}
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Breve descripción del contenido del curso"
            />
            {errores.descripcion && <div className="invalid-feedback">{errores.descripcion}</div>}
          </div>

          {/* Duración */}
          <div className="mb-3">
            <label htmlFor="duracion" className="form-label">Duración *</label>
            <input
              type="text"
              id="duracion"
              name="duracion"
              className={`form-control ${errores.duracion ? 'is-invalid' : ''}`}
              value={form.duracion}
              onChange={handleChange}
              placeholder="Ej: 40 horas"
            />
            {errores.duracion && <div className="invalid-feedback">{errores.duracion}</div>}
          </div>

          {/* Nivel */}
          <div className="mb-3">
            <label htmlFor="nivel" className="form-label">Nivel</label>
            <select
              id="nivel"
              name="nivel"
              className="form-select"
              value={form.nivel}
              onChange={handleChange}
            >
              <option value="Básico">Básico</option>
              <option value="Intermedio">Intermedio</option>
              <option value="Avanzado">Avanzado</option>
            </select>
          </div>

          {/* Aula */}
          <div className="mb-3">
            <label htmlFor="aula" className="form-label">Aula</label>
            <select
              id="aula"
              name="aula"
              className="form-select"
              value={form.aula}
              onChange={handleChange}
            >
              <option value="A010">A010</option>
              <option value="A020">A020</option>
              <option value="A030">A030</option>
            </select>
          </div>

          {/* Imagen (opcional) */}
          <div className="mb-4">
            <label htmlFor="imagen" className="form-label">URL de imagen (opcional)</label>
            <input
              type="text"
              id="imagen"
              name="imagen"
              className="form-control"
              value={form.imagen}
              onChange={handleChange}
              placeholder="https://..."
            />
            <div className="form-text">Si lo dejas vacío, se generará una imagen automática.</div>
          </div>

          <button type="submit" className="btn btn-danger w-100">
            Guardar Curso
          </button>
        </form>
      </div>
    </div>
  )
}

export default RegistroCurso