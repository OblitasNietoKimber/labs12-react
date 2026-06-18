export interface Curso {
  id:          number
  titulo:      string
  descripcion: string
  duracion:    string
  nivel:       'Básico' | 'Intermedio' | 'Avanzado'
  imagen:      string
  aula:        'A010' | 'A020' | 'A030'
}

// Mismo shape que Curso pero sin "id", porque el id se autogenera
// al momento de crear un curso nuevo desde el formulario de registro.
export type NuevoCurso = Omit<Curso, 'id'>