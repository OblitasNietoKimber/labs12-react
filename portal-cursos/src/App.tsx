// src/App.tsx
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar    from './components/Navbar'
import Inicio    from './pages/Inicio'
import Cursos    from './pages/Cursos'
import DetalleCurso from './pages/DetalleCurso'
import Registro  from './pages/Registro'
import RegistroCurso from './pages/Registrocurso'
import Footer    from './components/Footer'
import type { Curso, NuevoCurso } from './types'

// Datos iniciales del catálogo (antes vivían dentro de Cursos.tsx).
// Ahora viven aquí porque tanto /cursos como /registro-curso necesitan
// leer y/o modificar esta misma lista.
const cursosIniciales: Curso[] = [
  {
    id: 1,
    titulo:      'JavaScript Avanzado',
    descripcion: 'React, Angular, Node.js y más frameworks modernos.',
    duracion:    '72 horas',
    nivel:       'Avanzado',
    imagen:      'https://placehold.co/400x200/C0392B/white?text=JavaScript',
    aula:        'A010'
  },
  {
    id: 2,
    titulo:      'Bases de Datos SQL',
    descripcion: 'Diseño, consultas y optimización en PostgreSQL.',
    duracion:    '48 horas',
    nivel:       'Intermedio',
    imagen:      'https://placehold.co/400x200/2980B9/white?text=SQL',
    aula:        'A020'
  },
  {
    id: 3,
    titulo:      'Python para Datos',
    descripcion: 'Pandas, NumPy y visualización con Matplotlib.',
    duracion:    '60 horas',
    nivel:       'Básico',
    imagen:      'https://placehold.co/400x200/27AE60/white?text=Python',
    aula:        'A030'
  },
]

function App() {
  const [cursos, setCursos] = useState<Curso[]>(cursosIniciales)

  // Agrega un curso nuevo a la lista, generando un id autoincremental.
  // Se pasa como prop a RegistroCurso.
  const agregarCurso = (nuevo: NuevoCurso) => {
    setCursos(prev => {
      const siguienteId = prev.length > 0
        ? Math.max(...prev.map(c => c.id)) + 1
        : 1
      return [...prev, { ...nuevo, id: siguienteId }]
    })
  }

  return (
    <>
      {/* Navbar aparece en TODAS las páginas */}
      <Navbar />

      {/* Solo se renderiza la página que coincide con la URL actual */}
      <div className="container mt-4">
        <Routes>
          <Route path="/"         element={<Inicio />} />
          <Route path="/cursos"   element={<Cursos cursos={cursos} />} />
          <Route path="/cursos/:id" element={<DetalleCurso />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/registro-curso" element={<RegistroCurso agregarCurso={agregarCurso} />} />
          {/* Ruta comodín: si ninguna coincide, mostrar página de inicio */}
          <Route path="*"         element={<Inicio />} />
         {/* <Route path="/footer"   element={<Footer />} /> */}
        </Routes>
        <Footer />
      </div>
    </>
  )
}

export default App