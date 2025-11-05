"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Plus, CalendarIcon, Clock, User, FileText, Edit, Trash2 } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { tratamientos, odontologos } from "@/lib/mock-data"

interface EvolucionTratamiento {
  id: string
  fecha: string
  tratamientoId: string
  odontologoId: string
  estado: "planificado" | "en_progreso" | "completado" | "suspendido"
  sesion: number
  totalSesiones: number
  observaciones: string
  proximaCita?: string
}

interface EvolucionTratamientosProps {
  pacienteId: string
}

export function EvolucionTratamientos({ pacienteId }: EvolucionTratamientosProps) {
  const [evoluciones, setEvoluciones] = useState<EvolucionTratamiento[]>([
    {
      id: "1",
      fecha: "2024-09-20",
      tratamientoId: "2",
      odontologoId: "1",
      estado: "en_progreso",
      sesion: 1,
      totalSesiones: 2,
      observaciones: "Primera sesión de empaste. Preparación de la cavidad completada.",
      proximaCita: "2024-09-27",
    },
    {
      id: "2",
      fecha: "2024-09-15",
      tratamientoId: "1",
      odontologoId: "1",
      estado: "completado",
      sesion: 1,
      totalSesiones: 1,
      observaciones: "Limpieza dental completa. Paciente presenta buena higiene oral.",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [evolucionSeleccionada, setEvolucionSeleccionada] = useState<EvolucionTratamiento | undefined>()
  const [formData, setFormData] = useState({
    tratamientoId: "",
    odontologoId: "",
    estado: "planificado" as const,
    sesion: 1,
    totalSesiones: 1,
    observaciones: "",
    proximaCita: "",
  })
  const [fechaSeleccionada, setFechaSeleccionada] = useState<Date>(new Date())

  const obtenerTratamientoNombre = (tratamientoId: string) => {
    const tratamiento = tratamientos.find((t) => t.id === tratamientoId)
    return tratamiento?.nombre || "Desconocido"
  }

  const obtenerOdontologoNombre = (odontologoId: string) => {
    const odontologo = odontologos.find((o) => o.id === odontologoId)
    return odontologo ? `${odontologo.nombre} ${odontologo.apellido}` : "Desconocido"
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "planificado":
        return <Badge variant="secondary">Planificado</Badge>
      case "en_progreso":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">En Progreso</Badge>
      case "completado":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completado</Badge>
      case "suspendido":
        return <Badge variant="destructive">Suspendido</Badge>
      default:
        return <Badge variant="secondary">{estado}</Badge>
    }
  }

  const handleNuevaEvolucion = () => {
    setEvolucionSeleccionada(undefined)
    setFormData({
      tratamientoId: "",
      odontologoId: "",
      estado: "planificado",
      sesion: 1,
      totalSesiones: 1,
      observaciones: "",
      proximaCita: "",
    })
    setFechaSeleccionada(new Date())
    setIsDialogOpen(true)
  }

  const handleEditarEvolucion = (evolucion: EvolucionTratamiento) => {
    setEvolucionSeleccionada(evolucion)
    setFormData({
      tratamientoId: evolucion.tratamientoId,
      odontologoId: evolucion.odontologoId,
      estado: evolucion.estado,
      sesion: evolucion.sesion,
      totalSesiones: evolucion.totalSesiones,
      observaciones: evolucion.observaciones,
      proximaCita: evolucion.proximaCita || "",
    })
    setFechaSeleccionada(new Date(evolucion.fecha))
    setIsDialogOpen(true)
  }

  const handleSaveEvolucion = () => {
    const nuevaEvolucion: EvolucionTratamiento = {
      id: evolucionSeleccionada?.id || Date.now().toString(),
      fecha: format(fechaSeleccionada, "yyyy-MM-dd"),
      ...formData,
      proximaCita: formData.proximaCita || undefined,
    }

    if (evolucionSeleccionada) {
      setEvoluciones((prev) => prev.map((e) => (e.id === evolucionSeleccionada.id ? nuevaEvolucion : e)))
    } else {
      setEvoluciones((prev) => [...prev, nuevaEvolucion])
    }

    setIsDialogOpen(false)
  }

  const handleEliminarEvolucion = (id: string) => {
    setEvoluciones((prev) => prev.filter((e) => e.id !== id))
  }

  const evolucionesOrdenadas = evoluciones.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Evolución de Tratamientos</h3>
          <p className="text-sm text-muted-foreground">Seguimiento detallado de los tratamientos del paciente</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleNuevaEvolucion}>
              <Plus className="w-4 h-4 mr-2" />
              Nueva Evolución
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{evolucionSeleccionada ? "Editar Evolución" : "Nueva Evolución"}</DialogTitle>
              <DialogDescription>
                {evolucionSeleccionada
                  ? "Modifica los detalles de la evolución"
                  : "Registra una nueva evolución del tratamiento"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-full justify-start text-left font-normal")}>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(fechaSeleccionada, "PPP", { locale: es })}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={fechaSeleccionada}
                        onSelect={(date) => date && setFechaSeleccionada(date)}
                        initialFocus
                        locale={es}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Tratamiento</Label>
                  <Select
                    value={formData.tratamientoId}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, tratamientoId: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tratamiento" />
                    </SelectTrigger>
                    <SelectContent>
                      {tratamientos.map((tratamiento) => (
                        <SelectItem key={tratamiento.id} value={tratamiento.id}>
                          {tratamiento.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Odontólogo</Label>
                  <Select
                    value={formData.odontologoId}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, odontologoId: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar odontólogo" />
                    </SelectTrigger>
                    <SelectContent>
                      {odontologos.map((odontologo) => (
                        <SelectItem key={odontologo.id} value={odontologo.id}>
                          {odontologo.nombre} {odontologo.apellido}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Estado</Label>
                  <Select
                    value={formData.estado}
                    onValueChange={(value: any) => setFormData((prev) => ({ ...prev, estado: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="planificado">Planificado</SelectItem>
                      <SelectItem value="en_progreso">En Progreso</SelectItem>
                      <SelectItem value="completado">Completado</SelectItem>
                      <SelectItem value="suspendido">Suspendido</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Sesión Actual</Label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.sesion}
                    onChange={(e) => setFormData((prev) => ({ ...prev, sesion: Number.parseInt(e.target.value) }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Total de Sesiones</Label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.totalSesiones}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, totalSesiones: Number.parseInt(e.target.value) }))
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Observaciones</Label>
                <Textarea
                  value={formData.observaciones}
                  onChange={(e) => setFormData((prev) => ({ ...prev, observaciones: e.target.value }))}
                  placeholder="Describe los detalles de la sesión..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Próxima Cita (opcional)</Label>
                <Input
                  type="date"
                  value={formData.proximaCita}
                  onChange={(e) => setFormData((prev) => ({ ...prev, proximaCita: e.target.value }))}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button onClick={handleSaveEvolucion} className="flex-1">
                  Guardar Evolución
                </Button>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Lista de Evoluciones */}
      <div className="space-y-4">
        {evolucionesOrdenadas.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Sin evoluciones registradas</h3>
              <p className="text-muted-foreground text-center mb-4">
                Comienza registrando la primera evolución del tratamiento.
              </p>
              <Button onClick={handleNuevaEvolucion}>
                <Plus className="w-4 h-4 mr-2" />
                Agregar Primera Evolución
              </Button>
            </CardContent>
          </Card>
        ) : (
          evolucionesOrdenadas.map((evolucion) => (
            <Card key={evolucion.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{obtenerTratamientoNombre(evolucion.tratamientoId)}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        {format(new Date(evolucion.fecha), "PPP", { locale: es })}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {obtenerOdontologoNombre(evolucion.odontologoId)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Sesión {evolucion.sesion} de {evolucion.totalSesiones}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getEstadoBadge(evolucion.estado)}
                    <Button variant="ghost" size="icon" onClick={() => handleEditarEvolucion(evolucion)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEliminarEvolucion(evolucion.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Observaciones</h4>
                  <p className="text-muted-foreground">{evolucion.observaciones}</p>
                </div>

                {evolucion.proximaCita && (
                  <>
                    <Separator />
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon className="w-4 h-4 text-primary" />
                      <span className="font-medium">Próxima cita:</span>
                      <span>{format(new Date(evolucion.proximaCita), "PPP", { locale: es })}</span>
                    </div>
                  </>
                )}

                {/* Barra de progreso */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progreso del tratamiento</span>
                    <span>
                      {evolucion.sesion}/{evolucion.totalSesiones} sesiones
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${(evolucion.sesion / evolucion.totalSesiones) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
