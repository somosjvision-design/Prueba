// Mock data for GestionDPV
export const mockProjects = [
  {
    id: 1,
    name: "Proyecto Residencial Las Palmas",
    description: "Construcción de conjunto residencial de 50 viviendas",
    status: "En Progreso",
    progress: 65,
    startDate: "2024-01-15",
    endDate: "2024-12-30",
    budget: 2500000,
    spent: 1625000,
    manager: "Ing. María González",
    location: "Ciudad de México"
  },
  {
    id: 2,
    name: "Torre Corporativa Centro",
    description: "Edificio de oficinas de 20 pisos",
    status: "Planificación",
    progress: 15,
    startDate: "2024-03-01",
    endDate: "2025-08-15",
    budget: 5000000,
    spent: 750000,
    manager: "Arq. Carlos Rivera",
    location: "Guadalajara"
  }
];

export const mockUsers = [
  {
    id: 1,
    name: "Juan Pérez",
    email: "juan.perez@gestiondpv.com",
    role: "Owner",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    phone: "+52 55 1234 5678",
    active: true
  },
  {
    id: 2,
    name: "María González",
    email: "maria.gonzalez@gestiondpv.com",
    role: "Administrator",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
    phone: "+52 55 2345 6789",
    active: true
  },
  {
    id: 3,
    name: "Carlos Rivera",
    email: "carlos.rivera@gestiondpv.com",
    role: "Editor",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    phone: "+52 55 3456 7890",
    active: true
  },
  {
    id: 4,
    name: "Ana López",
    email: "ana.lopez@gestiondpv.com",
    role: "Worker",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    phone: "+52 55 4567 8901",
    active: true
  }
];

export const mockTasks = [
  {
    id: 1,
    title: "Excavación de cimientos",
    description: "Realizar excavación para cimientos del edificio principal",
    status: "En Progreso",
    priority: "Alta",
    assignedTo: [2, 4],
    projectId: 1,
    startDate: "2024-01-15",
    endDate: "2024-02-15",
    progress: 80,
    createdBy: 1,
    createdAt: "2024-01-10"
  },
  {
    id: 2,
    title: "Instalación eléctrica primer piso",
    description: "Instalar sistema eléctrico completo del primer piso",
    status: "Pendiente",
    priority: "Media",
    assignedTo: [3],
    projectId: 1,
    startDate: "2024-02-20",
    endDate: "2024-03-20",
    progress: 0,
    createdBy: 2,
    createdAt: "2024-01-12"
  }
];

export const mockActivities = [
  {
    id: 1,
    title: "Preparación del terreno",
    assignedUsers: [2, 4],
    color: "#00B7FF",
    scheduledStart: "2024-01-15",
    scheduledEnd: "2024-02-01",
    actualStart: "2024-01-15",
    actualEnd: null,
    scheduledProgress: 90,
    actualProgress: 85,
    budgetProgress: 75,
    spentProgress: 80,
    description: "Limpieza y nivelación del terreno para construcción",
    budget: 150000,
    spent: 120000,
    projectId: 1
  },
  {
    id: 2,
    title: "Cimentación",
    assignedUsers: [2, 3],
    color: "#232E56",
    scheduledStart: "2024-02-01",
    scheduledEnd: "2024-03-01",
    actualStart: null,
    actualEnd: null,
    scheduledProgress: 0,
    actualProgress: 0,
    budgetProgress: 0,
    spentProgress: 0,
    description: "Construcción de cimientos y estructura base",
    budget: 300000,
    spent: 0,
    projectId: 1
  }
];

export const mockMeetings = [
  {
    id: 1,
    title: "Revisión semanal de avances",
    date: "2024-02-15",
    time: "09:00",
    location: "Sala de juntas principal",
    attendees: [1, 2, 3],
    status: "Abierto",
    agenda: [
      {
        id: 1,
        title: "Revisión de cronograma",
        topics: ["Avance de excavación", "Próximas actividades"],
        duration: 30
      }
    ],
    projectId: 1
  }
];

export const mockReports = [
  {
    id: 1,
    title: "Reporte Semanal - Semana 6",
    type: "Semanal",
    date: "2024-02-10",
    status: "Completado",
    projectId: 1,
    createdBy: 2,
    summary: "Avance del 15% en excavación, dentro del cronograma"
  }
];

export const mockInspections = [
  {
    id: 1,
    title: "Inspección de seguridad - Área de excavación",
    date: "2024-02-08",
    inspector: "Ing. Pedro Martínez",
    status: "Aprobado",
    findings: ["Equipos de seguridad en buen estado", "Señalización adecuada"],
    projectId: 1
  }
];

export const mockDocuments = [
  {
    id: 1,
    name: "Planos arquitectónicos - Planta baja",
    type: "DWG",
    size: "2.5 MB",
    uploadedBy: 2,
    uploadedAt: "2024-01-20",
    projectId: 1,
    url: "#"
  },
  {
    id: 2,
    name: "Especificaciones técnicas",
    type: "PDF",
    size: "1.8 MB",
    uploadedBy: 1,
    uploadedAt: "2024-01-18",
    projectId: 1,
    url: "#"
  }
];

export const mockPhotos = [
  {
    id: 1,
    name: "Avance excavación - Día 1",
    url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400",
    uploadedBy: 4,
    uploadedAt: "2024-01-15",
    projectId: 1,
    description: "Inicio de trabajos de excavación"
  },
  {
    id: 2,
    name: "Estado del terreno",
    url: "https://images.unsplash.com/photo-1590725175185-dd65b2049999?w=400",
    uploadedBy: 2,
    uploadedAt: "2024-01-14",
    projectId: 1,
    description: "Condiciones iniciales del terreno"
  }
];

export const userRoles = [
  {
    id: 'owner',
    name: 'Dueño',
    permissions: ['dashboard', 'program', 'search', 'modules', 'settings', 'all']
  },
  {
    id: 'administrator',
    name: 'Administrador',
    permissions: ['dashboard', 'program', 'search', 'modules']
  },
  {
    id: 'editor',
    name: 'Editor/Colaborador',
    permissions: ['modules', 'program']
  },
  {
    id: 'worker',
    name: 'Usuario/Trabajador',
    permissions: ['tasks', 'view']
  },
  {
    id: 'viewer',
    name: 'Visualizador',
    permissions: ['view']
  },
  {
    id: 'custom',
    name: 'Custom',
    permissions: []
  }
];