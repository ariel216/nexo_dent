"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {
  Search,
  Calendar,
  Clock,
  Users,
  CheckCircle,
  AlertCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Plus,
} from "lucide-react"
import { CalendarioAgenda } from "@/components/citas/calendario-agenda"
import { CitaForm } from "@/components/citas/cita-form"
import { citas, pacientes, odontologos } from "@/lib/mock-data"
import type { Cita } from "@/lib/mock-data"
import { format } from "date-fns"

export default function CitasPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedCita, setSelectedCita] = useState<Cita | undefined>()

  const filteredCitas = citas.filter((cita) => {
    const paciente = pacientes.find((p) => p.id === cita.pacienteId)
    const odontologo = odontologos.find((o) => o.id === cita.odontologoId)
    const searchLower = searchTerm.toLowerCase()

    return (
      paciente?.nombre.toLowerCase().includes(searchLower) ||
      paciente?.apellido.toLowerCase().includes(searchLower) ||
      odontologo?.nombre.toLowerCase().includes(searchLower) ||
      odontologo?.apellido.toLowerCase().includes(searchLower) ||
      cita.motivo.toLowerCase().includes(searchLower)
    )
  })

  const obtenerPacienteNombre = (pacienteId: string) => {
    const paciente = pacientes.find((p) => p.id === pacienteId)
    return paciente ? `${paciente.nombre} ${paciente.apellido}` : "Desconocido"
  }

  const obtenerOdontologoNombre = (odontologoId: string) => {
    const odontologo = odontologos.find((o) => o.id === odontologoId)
    return odontologo ? `${odontologo.nombre} ${odontologo.apellido}` : "Desconocido"
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "confirmada":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Confirmada</Badge>
      case "programada":
        return <Badge variant="secondary">Programada</Badge>
      case "completada":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Completada</Badge>
      case "cancelada":
        return <Badge variant="destructive">Cancelada</Badge>
      default:
        return <Badge variant="secondary">{estado}</Badge>
    }
  }

  const handleSaveCita = (citaData: Partial<Cita>) => {
    console.log("Guardando cita:", citaData)
    setIsDialogOpen(false)
    setSelectedCita(undefined)
  }

  const handleEditCita = (cita: Cita) => {
    setSelectedCita(cita)
    setIsDialogOpen(true)
  }

  const handleDeleteCita = (citaId: string) => {
    console.log("Eliminando cita:", citaId)
  }

  const citasHoy = citas.filter((cita) => cita.fecha === format(new Date(), "yyyy-MM-dd"))
  const citasConfirmadas = citas.filter((cita) => cita.estado === "confirmada")
  const citasPendientes = citas.filter((cita) => cita.estado === "programada")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestión de Citas</h1>
          <p className="text-muted-foreground">Administra la agenda y citas de la clínica</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nueva Cita
          </Button>
          <DialogContent className="max-w-2xl">
            <CitaForm
              cita={selectedCita}
              onSave={handleSaveCita}
              onCancel={() => {
                setIsDialogOpen(false)
                setSelectedCita(undefined)
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Citas Hoy</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{citasHoy.length}</div>
            <p className="text-xs text-muted-foreground">Programadas para hoy</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confirmadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{citasConfirmadas.length}</div>
            <p className="text-xs text-muted-foreground">Citas confirmadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{citasPendientes.length}</div>
            <p className="text-xs text-muted-foreground">Por confirmar</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Citas</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{citas.length}</div>
            <p className="text-xs text-muted-foreground">En el sistema</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="calendario" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calendario" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Calendario
          </TabsTrigger>
          <TabsTrigger value="lista" className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Lista de Citas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calendario">
          <CalendarioAgenda />
        </TabsContent>

        <TabsContent value="lista">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Citas</CardTitle>
              <CardDescription>Todas las citas programadas en el sistema</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Buscar por paciente, odontólogo o motivo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Paciente</TableHead>
                      <TableHead>Odontólogo</TableHead>
                      <TableHead>Fecha y Hora</TableHead>
                      <TableHead>Motivo</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Sillón</TableHead>
                      <TableHead className="w-[70px]">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCitas.map((cita) => (
                      <TableRow key={cita.id}>
                        <TableCell className="font-medium">{obtenerPacienteNombre(cita.pacienteId)}</TableCell>
                        <TableCell>{obtenerOdontologoNombre(cita.odontologoId)}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{format(new Date(cita.fecha), "dd/MM/yyyy")}</div>
                            <div className="text-sm text-muted-foreground">
                              {cita.hora} ({cita.duracion} min)
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-[200px] truncate" title={cita.motivo}>
                            {cita.motivo}
                          </div>
                        </TableCell>
                        <TableCell>{getEstadoBadge(cita.estado)}</TableCell>
                        <TableCell>{cita.sillon || "-"}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => console.log("Ver detalles", cita.id)}>
                                <Eye className="w-4 h-4 mr-2" />
                                Ver Detalles
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEditCita(cita)}>
                                <Edit className="w-4 h-4 mr-2" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDeleteCita(cita.id)} className="text-destructive">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Cancelar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredCitas.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No se encontraron citas</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? "Intenta con otros términos de búsqueda" : "Comienza programando tu primera cita"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
