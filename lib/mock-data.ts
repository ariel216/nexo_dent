export interface Paciente {
  id: string
  nombre: string
  apellido: string
  email: string
  telefono: string
  fechaNacimiento: string
  direccion: string
  seguroMedico?: string
  numeroSeguro?: string
  fechaRegistro: string
  estado: "activo" | "inactivo"
}

export interface HistorialClinico {
  id: string
  pacienteId: string
  fecha: string
  diagnostico: string
  tratamiento: string
  observaciones: string
  odontologoId: string
  archivos?: string[]
}

export interface Cita {
  id: string
  pacienteId: string
  odontologoId: string
  fecha: string
  hora: string
  duracion: number
  motivo: string
  estado: "programada" | "confirmada" | "completada" | "cancelada"
  sillon?: string
}

export interface Odontologo {
  id: string
  nombre: string
  apellido: string
  especialidad: string
  telefono: string
  email: string
  horarioInicio: string
  horarioFin: string
  diasTrabajo: string[]
}

export interface Tratamiento {
  id: string
  nombre: string
  descripcion: string
  precio: number
  duracionEstimada: number
  categoria: string
}

export interface Factura {
  id: string
  pacienteId: string
  fecha: string
  tratamientos: { tratamientoId: string; cantidad: number }[]
  subtotal: number
  descuento: number
  total: number
  estado: "pendiente" | "pagada" | "vencida"
  metodoPago?: string
}

export interface Insumo {
  id: string
  nombre: string
  categoria: string
  stock: number
  stockMinimo: number
  precio: number
  proveedor: string
  fechaVencimiento?: string
}

// Datos simulados
export const pacientes: Paciente[] = [
  {
    id: "1",
    nombre: "María",
    apellido: "González",
    email: "maria.gonzalez@email.com",
    telefono: "+34 666 123 456",
    fechaNacimiento: "1985-03-15",
    direccion: "Calle Mayor 123, Madrid",
    seguroMedico: "Sanitas",
    numeroSeguro: "SAN123456",
    fechaRegistro: "2024-01-15",
    estado: "activo",
  },
  {
    id: "2",
    nombre: "Carlos",
    apellido: "Rodríguez",
    email: "carlos.rodriguez@email.com",
    telefono: "+34 677 234 567",
    fechaNacimiento: "1978-07-22",
    direccion: "Avenida de la Paz 45, Barcelona",
    fechaRegistro: "2024-02-01",
    estado: "activo",
  },
  {
    id: "3",
    nombre: "Ana",
    apellido: "Martínez",
    email: "ana.martinez@email.com",
    telefono: "+34 688 345 678",
    fechaNacimiento: "1992-11-08",
    direccion: "Plaza España 12, Valencia",
    seguroMedico: "Adeslas",
    numeroSeguro: "ADE789012",
    fechaRegistro: "2024-01-20",
    estado: "activo",
  },
]

export const odontologos: Odontologo[] = [
  {
    id: "1",
    nombre: "Dr. Juan",
    apellido: "Pérez",
    especialidad: "Odontología General",
    telefono: "+34 600 111 222",
    email: "dr.perez@clinica.com",
    horarioInicio: "09:00",
    horarioFin: "18:00",
    diasTrabajo: ["lunes", "martes", "miércoles", "jueves", "viernes"],
  },
  {
    id: "2",
    nombre: "Dra. Laura",
    apellido: "Sánchez",
    especialidad: "Ortodoncia",
    telefono: "+34 600 333 444",
    email: "dra.sanchez@clinica.com",
    horarioInicio: "10:00",
    horarioFin: "19:00",
    diasTrabajo: ["lunes", "miércoles", "viernes"],
  },
  {
    id: "3",
    nombre: "Dr. Miguel",
    apellido: "López",
    especialidad: "Cirugía Oral",
    telefono: "+34 600 555 666",
    email: "dr.lopez@clinica.com",
    horarioInicio: "08:00",
    horarioFin: "16:00",
    diasTrabajo: ["martes", "jueves", "sábado"],
  },
]

export const tratamientos: Tratamiento[] = [
  {
    id: "1",
    nombre: "Limpieza Dental",
    descripcion: "Profilaxis y limpieza profesional",
    precio: 60,
    duracionEstimada: 45,
    categoria: "Preventiva",
  },
  {
    id: "2",
    nombre: "Empaste Composite",
    descripcion: "Restauración con composite",
    precio: 80,
    duracionEstimada: 60,
    categoria: "Restaurativa",
  },
  {
    id: "3",
    nombre: "Extracción Simple",
    descripcion: "Extracción de pieza dental",
    precio: 120,
    duracionEstimada: 30,
    categoria: "Cirugía",
  },
  {
    id: "4",
    nombre: "Corona Dental",
    descripcion: "Corona de porcelana",
    precio: 450,
    duracionEstimada: 90,
    categoria: "Protésica",
  },
]

export const citas: Cita[] = [
  {
    id: "1",
    pacienteId: "1",
    odontologoId: "1",
    fecha: "2024-09-25",
    hora: "10:00",
    duracion: 45,
    motivo: "Limpieza dental",
    estado: "confirmada",
    sillon: "Sillón 1",
  },
  {
    id: "2",
    pacienteId: "2",
    odontologoId: "2",
    fecha: "2024-09-26",
    hora: "15:30",
    duracion: 60,
    motivo: "Revisión ortodoncia",
    estado: "programada",
    sillon: "Sillón 2",
  },
  {
    id: "3",
    pacienteId: "3",
    odontologoId: "1",
    fecha: "2024-09-27",
    hora: "09:00",
    duracion: 60,
    motivo: "Empaste",
    estado: "programada",
    sillon: "Sillón 1",
  },
]

export const historialClinico: HistorialClinico[] = [
  {
    id: "1",
    pacienteId: "1",
    fecha: "2024-08-15",
    diagnostico: "Caries en molar superior derecho",
    tratamiento: "Empaste con composite",
    observaciones: "Paciente tolera bien el tratamiento",
    odontologoId: "1",
  },
  {
    id: "2",
    pacienteId: "1",
    fecha: "2024-07-10",
    diagnostico: "Gingivitis leve",
    tratamiento: "Limpieza profesional y educación en higiene",
    observaciones: "Mejorar técnica de cepillado",
    odontologoId: "1",
  },
]

export const insumos: Insumo[] = [
  {
    id: "1",
    nombre: "Composite Universal",
    categoria: "Materiales de Restauración",
    stock: 25,
    stockMinimo: 10,
    precio: 45.5,
    proveedor: "Dental Supply Co.",
    fechaVencimiento: "2025-12-31",
  },
  {
    id: "2",
    nombre: "Anestesia Lidocaína",
    categoria: "Anestésicos",
    stock: 8,
    stockMinimo: 15,
    precio: 12.3,
    proveedor: "MedDental",
    fechaVencimiento: "2025-06-30",
  },
  {
    id: "3",
    nombre: "Guantes Nitrilo",
    categoria: "Material de Protección",
    stock: 150,
    stockMinimo: 50,
    precio: 0.25,
    proveedor: "SafetyFirst",
  },
]

export const facturas: Factura[] = [
  {
    id: "1",
    pacienteId: "1",
    fecha: "2024-08-15",
    tratamientos: [{ tratamientoId: "2", cantidad: 1 }],
    subtotal: 80,
    descuento: 0,
    total: 80,
    estado: "pagada",
    metodoPago: "Tarjeta",
  },
  {
    id: "2",
    pacienteId: "2",
    fecha: "2024-09-01",
    tratamientos: [{ tratamientoId: "1", cantidad: 1 }],
    subtotal: 60,
    descuento: 5,
    total: 55,
    estado: "pendiente",
  },
]
