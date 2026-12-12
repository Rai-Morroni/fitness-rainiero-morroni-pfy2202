export const entrenamientosIniciales = [
  {
    id: '1',
    titulo: 'All Day Training',
    duracion: '60 min',
    categoria: 'Fuerza',
    nivel: 'Intermedio',
    destacado: true,
    descripcion:
      'Sesión completa de musculación y pista funcional para desarrollar fuerza e hipertrofia.',
  },
  {
    id: '2',
    titulo: 'Under Combat',
    duracion: '50 min',
    categoria: 'Combate',
    nivel: 'Todos los niveles',
    destacado: false,
    descripcion:
      'Entrenamiento técnico de boxeo y kickboxing enfocado en coordinación, potencia y resistencia.',
  },
  {
    id: '3',
    titulo: 'HIIT Cardio Explosivo',
    duracion: '35 min',
    categoria: 'Cardio',
    nivel: 'Avanzado',
    destacado: false,
    descripcion:
      'Intervalos de alta intensidad diseñados para maximizar el gasto calórico y la capacidad aeróbica.',
  },
  {
    id: '4',
    titulo: 'Core & Movilidad Funcional',
    duracion: '40 min',
    categoria: 'Funcional',
    nivel: 'Principiante',
    destacado: false,
    descripcion:
      'Trabajo de zona media, estabilidad articular y control postural para prevenir lesiones.',
  },
];

export const detallesIniciales = {
  1: {
    id: '1',
    caloriasQuemadas: 540,
    ejercicios: [
      { id: 'e1', nombre: 'Sentadilla con barra', series: 4, repeticiones: '10 reps', descanso: '90s' },
      { id: 'e2', nombre: 'Press de banca plano', series: 4, repeticiones: '8 reps', descanso: '90s' },
      { id: 'e3', nombre: 'Peso muerto rumano', series: 3, repeticiones: '12 reps', descanso: '75s' },
      { id: 'e4', nombre: 'Dominadas asistidas', series: 3, repeticiones: '10 reps', descanso: '60s' },
    ],
  },
  2: {
    id: '2',
    caloriasQuemadas: 620,
    ejercicios: [
      { id: 'e5', nombre: 'Salto de cuerda (calentamiento)', series: 3, repeticiones: '3 min', descanso: '45s' },
      { id: 'e6', nombre: 'Combinaciones en saco (Jab-Cross-Hook)', series: 5, repeticiones: '3 min', descanso: '60s' },
      { id: 'e7', nombre: 'Patadas medias en paos', series: 4, repeticiones: '20 reps', descanso: '45s' },
    ],
  },
  3: {
    id: '3',
    caloriasQuemadas: 480,
    ejercicios: [
      { id: 'e8', nombre: 'Burpees con salto', series: 4, repeticiones: '15 reps', descanso: '30s' },
      { id: 'e9', nombre: 'Sprints en cinta o remo', series: 6, repeticiones: '45 seg', descanso: '30s' },
      { id: 'e10', nombre: 'Mountain climbers', series: 4, repeticiones: '40 reps', descanso: '30s' },
    ],
  },
  4: {
    id: '4',
    caloriasQuemadas: 310,
    ejercicios: [
      { id: 'e11', nombre: 'Plancha frontal isométrica', series: 3, repeticiones: '60 seg', descanso: '45s' },
      { id: 'e12', nombre: 'Puente de glúteo unilateral', series: 3, repeticiones: '14 reps', descanso: '45s' },
      { id: 'e13', nombre: 'Bird-Dog controlado', series: 3, repeticiones: '12 reps', descanso: '30s' },
    ],
  },
};