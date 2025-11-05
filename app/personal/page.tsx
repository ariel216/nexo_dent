"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { User, Mail, Phone, Calendar, Clock, UserPlus, Settings } from "lucide-react"

const personal = [
  {
    id: 1,
    nombre: "Dr. Carlos García",
    email: "carlos.garcia@clinica.com",
    telefono: "+34 666 111 222",
    rol: "Odontólogo",
    especialidad: "Endodoncia",
    estado: "activo",
    fechaIngreso: "2020-03-15",
    horario: "Mañana",
  },
  {
    id: 2,
    nombre: "Dra. Ana López",
    email: "ana.lopez@clinica.com",
    telefono: "+34 666 333 444",
    rol: "Odontólogo",
    especialidad: "Ortodoncia",
    estado: "activo",
    fechaIngreso: "2019-09-01",
    horario: "Tarde",
  },
  {
    id: 3,
    nombre: "María Rodríguez",
    email: "maria.rodriguez@clinica.com",
    telefono: "+34 666 555 666",
    rol: "Recepcionista",
    especialidad: "Atención al cliente",
    estado: "activo",
    fechaIngreso: "2021-01-10",
    horario: "Completo",
  },
  {
    id: 4,
    nombre: "Luis Martínez",
    email: "luis.martinez@clinica.com",
    telefono: "+34 666 777 888",
    rol: "Higienista",
    especialidad: "Profilaxis",
    estado: "vacaciones",
    fechaIngreso: "2022-06-20",
    horario: "Mañana",
  },
]

const horarios = [
  {
    empleado: "Dr. García",
    lunes: "9:00-14:00",
    martes: "9:00-14:00",
    miercoles: "9:00-14:00",
    jueves: "9:00-14:00",
    viernes: "9:00-14:00",
  },
  {
    empleado: "Dra. López",
    lunes: "15:00-20:00",
    martes: "15:00-20:00",
    miercoles: "15:00-20:00",
    jueves: "15:00-20:00",
    viernes: "15:00-20:00",
  },
]

export default function PersonalPage() {
  const [filtroRol, setFiltroRol] = useState("todos")
  const [busqueda, setBusqueda] = useState("")
  const [nuevoEmpleado, setNuevoEmpleado] = useState({
    nombre: "",
    email: "",
    telefono: "",
    rol: "",
    especialidad: "",
  })

  const personalFiltrado = personal.filter((empleado) => {
    const coincideBusqueda =
      empleado.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      empleado.email.toLowerCase().includes(busqueda.toLowerCase())
    const coincideRol = filtroRol === "todos" || empleado.rol.toLowerCase() === filtroRol.toLowerCase()
    return coincideBusqueda && coincideRol
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestión de Personal</h1>
          <p className="text-muted-foreground">Administración de empleados, horarios y permisos</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Nuevo Empleado
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Agregar Nuevo Empleado</DialogTitle>
              <DialogDescription>Complete la información del nuevo empleado</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre completo</Label>
                <Input
                  id="nombre"
                  value={nuevoEmpleado.nombre}
                  onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, nombre: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={nuevoEmpleado.email}
                  onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  value={nuevoEmpleado.telefono}
                  onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, telefono: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rol">Rol</Label>
                <Select
                  value={nuevoEmpleado.rol}
                  onValueChange={(value) => setNuevoEmpleado({ ...nuevoEmpleado, rol: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Odontólogo">Odontólogo</SelectItem>
                    <SelectItem value="Higienista">Higienista</SelectItem>
                    <SelectItem value="Recepcionista">Recepcionista</SelectItem>
                    <SelectItem value="Administrador">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="especialidad">Especialidad</Label>
                <Input
                  id="especialidad"
                  value={nuevoEmpleado.especialidad}
                  onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, especialidad: e.target.value })}
                />
              </div>
              <Button className="w-full">Agregar Empleado</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="empleados" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="empleados">Empleados</TabsTrigger>
          <TabsTrigger value="horarios">Horarios</TabsTrigger>
          <TabsTrigger value="permisos">Permisos</TabsTrigger>
        </TabsList>

        <TabsContent value="empleados" className="space-y-6">
          {/* Filtros */}
          <div className="flex gap-4">
            <Input
              placeholder="Buscar empleado..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="max-w-sm"
            />
            <Select value={filtroRol} onValueChange={setFiltroRol}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los roles</SelectItem>
                <SelectItem value="odontólogo">Odontólogo</SelectItem>
                <SelectItem value="higienista">Higienista</SelectItem>
                <SelectItem value="recepcionista">Recepcionista</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Lista de empleados */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalFiltrado.map((empleado) => (
              <Card key={empleado.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={`/.jpg?key=msk5h&height=40&width=40&query=${empleado.nombre}`}
                      />
                      <AvatarFallback>
                        {empleado.nombre
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{empleado.nombre}</CardTitle>
                      <CardDescription>{empleado.especialidad}</CardDescription>
                    </div>
                    <Badge variant={empleado.estado === "activo" ? "default" : "secondary"}>{empleado.estado}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{empleado.rol}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">{empleado.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{empleado.telefono}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Desde {empleado.fechaIngreso}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Turno {empleado.horario}</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Settings className="mr-2 h-4 w-4" />
                      Editar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="horarios" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Horarios de Trabajo</CardTitle>
              <CardDescription>Gestión de horarios semanales del personal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Empleado</th>
                      <th className="text-left p-2">Lunes</th>
                      <th className="text-left p-2">Martes</th>
                      <th className="text-left p-2">Miércoles</th>
                      <th className="text-left p-2">Jueves</th>
                      <th className="text-left p-2">Viernes</th>
                      <th className="text-left p-2">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {horarios.map((horario, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2 font-medium">{horario.empleado}</td>
                        <td className="p-2">{horario.lunes}</td>
                        <td className="p-2">{horario.martes}</td>
                        <td className="p-2">{horario.miercoles}</td>
                        <td className="p-2">{horario.jueves}</td>
                        <td className="p-2">{horario.viernes}</td>
                        <td className="p-2">
                          <Button size="sm" variant="outline">
                            Editar
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permisos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Permisos</CardTitle>
              <CardDescription>Control de vacaciones, bajas y permisos especiales</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Luis Martínez - Vacaciones</p>
                    <p className="text-sm text-muted-foreground">Del 15/01/2024 al 29/01/2024</p>
                  </div>
                  <Badge variant="secondary">Aprobado</Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Dra. López - Permiso médico</p>
                    <p className="text-sm text-muted-foreground">Del 20/01/2024 al 22/01/2024</p>
                  </div>
                  <Badge variant="outline">Pendiente</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
