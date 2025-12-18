const CATEGORIAS_PROFESIONALES = {
  'servicios-hogar': {
    nombre: 'Servicios del Hogar',
    profesiones: [
      'Plomería',
      'Electricidad', 
      'Carpintería',
      'Pintura',
      'Limpieza',
      'Jardinería',
      'Cerrajería',
      'Reparaciones generales'
    ]
  },
  'construccion': {
    nombre: 'Construcción y Reformas',
    profesiones: [
      'Albañilería',
      'Arquitectura',
      'Ingeniería civil',
      'Decoración de interiores',
      'Instalaciones (gas, aire acondicionado)'
    ]
  },
  'tecnologia': {
    nombre: 'Tecnología',
    profesiones: [
      'Desarrollo web/software',
      'Soporte técnico IT',
      'Reparación de equipos',
      'Instalación de redes',
      'Diseño gráfico'
    ]
  },
  'profesionales': {
    nombre: 'Servicios Profesionales',
    profesiones: [
      'Contabilidad',
      'Abogacía',
      'Consultoría empresarial',
      'Marketing digital',
      'Traducción'
    ]
  },
  'salud-bienestar': {
    nombre: 'Salud y Bienestar',
    profesiones: [
      'Fisioterapia',
      'Nutrición',
      'Entrenamiento personal',
      'Psicología',
      'Masajes terapéuticos'
    ]
  },
  'educacion': {
    nombre: 'Educación',
    profesiones: [
      'Clases particulares',
      'Idiomas',
      'Música',
      'Apoyo escolar'
    ]
  },
  'eventos': {
    nombre: 'Eventos y Entretenimiento',
    profesiones: [
      'Fotografía',
      'Catering',
      'Animación',
      'DJ/Música',
      'Organización de eventos'
    ]
  },
  'transporte': {
    nombre: 'Transporte y Logística',
    profesiones: [
      'Mudanzas',
      'Delivery',
      'Transporte de personas',
      'Mensajería'
    ]
  }
};

const getAllProfesiones = () => {
  const profesiones = [];
  Object.values(CATEGORIAS_PROFESIONALES).forEach(categoria => {
    profesiones.push(...categoria.profesiones);
  });
  return profesiones;
};

const getCategoriaByProfesion = (profesion) => {
  for (const [key, categoria] of Object.entries(CATEGORIAS_PROFESIONALES)) {
    if (categoria.profesiones.includes(profesion)) {
      return key;
    }
  }
  return null;
};

module.exports = {
  CATEGORIAS_PROFESIONALES,
  getAllProfesiones,
  getCategoriaByProfesion
};