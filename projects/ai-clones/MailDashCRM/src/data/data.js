export const metricas = {
  total_organizaciones: 647,
  completadas: 425,
  en_revision: 89,
  pendientes: 133,
};

export const estadosData = [
  { estado: 'Completadas', cantidad: 425, color: '#10b981' },
  { estado: 'En revisión', cantidad: 89, color: '#f59e0b' },
  { estado: 'Pendientes', cantidad: 133, color: '#ef4444' }
];

export const islasData = [
  { isla: 'Gran Canaria', organizaciones: 287 },
  { isla: 'Tenerife', organizaciones: 198 },
  { isla: 'Lanzarote', organizaciones: 76 },
  { isla: 'Fuerteventura', organizaciones: 45 },
  { isla: 'La Palma', organizaciones: 28 },
  { isla: 'La Gomera', organizaciones: 8 },
  { isla: 'El Hierro', organizaciones: 5 }
];

export const sectoresData = [
  { sector: 'Administración Pública', cantidad: 234 },
  { sector: 'Turismo', cantidad: 156 },
  { sector: 'Educación', cantidad: 89 },
  { sector: 'Tecnología', cantidad: 67 },
  { sector: 'Cultura', cantidad: 54 },
  { sector: 'Otros', cantidad: 47 }
];

export const organizaciones = [
  {
    id: 1,
    nombre: "Entidad Pública Demo A",
    email: "prensa@demo-org-a.example.com",
    contacto: {
      nombre: "María García López",
      cargo: "Jefa de Prensa",
      telefono: "+34 900 000 001"
    },
    municipio: "Ciudad Demo A",
    isla: "La Palma",
    tipo: "Administración Pública",
    sector: "Energías Renovables",
    frecuencia: "Alta (12 envíos/mes)",
    estado: "completo",
    confianza_ia: 98,
    ultima_nota: "10-08-2025",
    ultimo_correo: "15-07-2025",
    notas_trimestre: 45,
    tendencia_temas: ["Energía renovable", "Sostenibilidad", "Turismo sostenible"]
  },
  {
    id: 2,
    nombre: "Ayuntamiento Demo B",
    email: "comunicacion@demo-org-b.example.com",
    contacto: {
      nombre: "Juan Pérez Martín",
      cargo: "Responsable Comunicación",
      telefono: "+34 900 000 002"
    },
    municipio: "Ciudad Demo B",
    isla: "Lanzarote",
    tipo: "Administración Pública",
    sector: "Comunicación institucional",
    frecuencia: "Media (6 envíos/mes)",
    estado: "revision",
    confianza_ia: 75,
    ultima_nota: "12-08-2025",
    ultimo_correo: "28-06-2025",
    notas_trimestre: 18,
    tendencia_temas: ["Turismo", "Cultura", "Premios"]
  },
  {
    id: 3,
    nombre: "Empresa Demo C",
    email: "marketing@demo-org-c.example.com",
    contacto: {
      nombre: "Ana Rodríguez Silva",
      cargo: "Directora Marketing",
      telefono: "+34 900 000 003"
    },
    municipio: "",
    isla: "",
    tipo: "Empresa",
    sector: "",
    frecuencia: "Baja (2 envíos/mes)",
    estado: "pendiente",
    confianza_ia: 0,
    ultima_nota: "14-08-2025",
    ultimo_correo: "No enviado",
    notas_trimestre: 6,
    tendencia_temas: []
  }
];

export const tiposCampana = {
  analytics: {
    nombre: "Analytics Demo",
    descripcion: "Análisis de impacto mediático personalizado",
    plantilla: "Detectamos que {ORGANIZACION} ha intensificado su comunicación sobre {TEMA_PRINCIPAL} este trimestre ({NUMERO_NOTAS} comunicaciones). ¿Os interesaría un análisis detallado del impacto mediático de vuestras iniciativas en {UBICACION}?"
  },
  roi: {
    nombre: "ROI",
    descripcion: "Retorno de inversión en comunicación",
    plantilla: "Hemos observado que {ORGANIZACION} mantiene una comunicación constante ({NUMERO_NOTAS} notas este trimestre). ¿Te gustaría conocer el ROI real de vuestras inversiones en comunicación y cómo optimizarlas?"
  },
  fundacion: {
    nombre: "Fundación Demo",
    descripcion: "Servicios de programa demo",
    plantilla: "Vemos que {ORGANIZACION} trabaja activamente en {TEMA_PRINCIPAL}. Nuestro programa ofrece iniciativas específicas para potenciar el impacto social en {UBICACION}."
  }
};

export const campanasActivas = [
  {
    id: "custom_1",
    organizacion: "Entidad Pública Demo A",
    tipo: "Analytics Demo",
    fecha_envio: "15-07-2025",
    estado: "Enviado",
    abierto: true,
    respondido: false,
    asunto: "Análisis de impacto mediático - Energías renovables"
  },
  {
    id: "custom_2",
    organizacion: "Universidad Demo",
    tipo: "ROI",
    fecha_envio: "05-08-2025",
    estado: "Enviado",
    abierto: true,
    respondido: true,
    asunto: "ROI de inversiones en comunicación académica"
  }
];