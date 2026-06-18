// src/pages/Cursos.tsx
import { useState } from 'react'
import type { Curso }    from '../types'
import TarjetaCurso from '../components/TarjetaCurso'

// La lista de cursos ahora llega por props desde App.tsx,
// para que los cursos agregados en /registro-curso aparezcan aquí también.
interface CursosProps {
  cursos: Curso[]
}

function Cursos({ cursos }: CursosProps) {
  // useState para el filtro de búsqueda
  const [filtro, setFiltro] = useState('')

  // Filtrar cursos en tiempo real según lo que escribe el usuario
  const cursosFiltrados = cursos.filter(c =>
    c.titulo.toLowerCase().includes(filtro.toLowerCase())
  )

  return (
    <div>
      <h2 className="mb-4">📚 Catálogo de Cursos</h2>

      {/* Buscador — formulario controlado simple */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar cursos..."
          value={filtro}
          onChange={e => setFiltro(e.target.value)} // Actualiza estado en cada tecla
        />
      </div>

      {/* Grid de tarjetas — el mismo componente con diferentes props */}
      <div className="row">
        {cursosFiltrados.map(curso => (
          <TarjetaCurso key={curso.id} curso={curso} />
        ))}
      </div>

      {cursosFiltrados.length === 0 && (
        <p className="text-center text-muted">
          No se encontraron cursos para "{filtro}"
        </p>
      )}
    </div>

  )
}

export default Cursos