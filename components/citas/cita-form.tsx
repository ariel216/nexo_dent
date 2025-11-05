"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CalendarIcon, Save, X, Clock, User, MapPin } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { pacientes, odontologos } from "@/lib/mock-data"
import type { Cita } from "@/lib/mock-data"

interface CitaFormProps {
  cita?: Cita
  fechaInicial?: Date
  onSave: (cita: Partial<Cita>) => void
  onCancel: () => void
}

export function CitaForm({ cita, fechaInicial, onSave, onCancel }: CitaFormProps) {
  const [formData, setFormData] = useState({
    pacienteId: cita?.pacienteId || "",
    odontologoId: cita?.odontologoId || "",
    fecha: cita?.fecha || (fechaInicial ? format(fechaInicial, "yyyy-MM-dd") : ""),
    hora: cita?.hora || "",
    duracion: cita?.duracion || 60,
    motivo: cita?.motivo || "",
    estado: cita?.estado || "programada",
    sillon: cita?.sillon || "",
  })

  const [fechaSeleccionada, setFechaSeleccionada] = useState<Date | undefined>(
    cita?.fecha ? new Date(cita.fecha) : fechaInicial,
  )

  const horariosDisponibles = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
  ]

  const sillones = ["Sillón 1", "Sillón 2", "Sillón 3", "Sillón 4"]

  const duraciones = [
    { value: 30, label: "30 minutos" },
    { value: 45, label: "45 minutos" },
    { value: 60, label: "1 hora" },
    { value: 90, label: "1 hora 30 min" },
    { value: 120, label: "2 horas" },
  ]

  useEffect(() => {
    if (fechaSeleccionada) {
      setFormData((prev) => ({
        ...prev,
        fecha: format(fechaSeleccionada, "yyyy-MM-dd"),
      }))
    }
  }, [fechaSeleccionada])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const obtenerPacienteInfo = (pacienteId: string) => {
    const paciente = pacientes.find((p) => p.id === pacienteId)
    return paciente ? `${paciente.nombre} ${paciente.apellido} - ${paciente.telefono}` : ""
  }

  const obtenerOdontologoInfo = (odontologoId: string) => {
    const odontologo = odontologos.find((o) => o.id === odontologoId)
    return odontologo ? `${odontologo.nombre} ${odontologo.apellido} - ${odontologo.especialidad}` : ""
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{cita ? "Editar Cita" : "Nueva Cita"}</DialogTitle>
        <DialogDescription>
          {cita ? "Modifica los detalles de la cita" : "Programa una nueva cita para el paciente"}
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Selección de Paciente */}
        <div className="space-y-2">
          <Label htmlFor="paciente">Paciente *</Label>
          <Select value={formData.pacienteId} onValueChange={(value) => handleInputChange("pacienteId", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar paciente" />
            </SelectTrigger>
            <SelectContent>
              {pacientes.map((paciente) => (
                <SelectItem key={paciente.id} value={paciente.id}>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <div>
                      <div className="font-medium">
                        {paciente.nombre} {paciente.apellido}
                      </div>
                      <div className="text-xs text-muted-foreground">{paciente.telefono}</div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Selección de Odontólogo */}
        <div className="space-y-2">
          <Label htmlFor="odontologo">Odontólogo *</Label>
          <Select value={formData.odontologoId} onValueChange={(value) => handleInputChange("odontologoId", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar odontólogo" />
            </SelectTrigger>
            <SelectContent>
              {odontologos.map((odontologo) => (
                <SelectItem key={odontologo.id} value={odontologo.id}>
                  <div>
                    <div className="font-medium">
                      {odontologo.nombre} {odontologo.apellido}
                    </div>
                    <div className="text-xs text-muted-foreground">{odontologo.especialidad}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Fecha y Hora */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Fecha *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !fechaSeleccionada && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {fechaSeleccionada ? format(fechaSeleccionada, "PPP", { locale: es }) : "Seleccionar fecha"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={fechaSeleccionada}
                  onSelect={setFechaSeleccionada}
                  initialFocus
                  locale={es}
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hora">Hora *</Label>
            <Select value={formData.hora} onValueChange={(value) => handleInputChange("hora", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar hora" />
              </SelectTrigger>
              <SelectContent>
                {horariosDisponibles.map((hora) => (
                  <SelectItem key={hora} value={hora}>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {hora}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Duración y Sillón */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="duracion">Duración *</Label>
            <Select
              value={formData.duracion.toString()}
              onValueChange={(value) => handleInputChange("duracion", Number.parseInt(value))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {duraciones.map((duracion) => (
                  <SelectItem key={duracion.value} value={duracion.value.toString()}>
                    {duracion.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sillon">Sillón</Label>
            <Select value={formData.sillon} onValueChange={(value) => handleInputChange("sillon", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar sillón" />
              </SelectTrigger>
              <SelectContent>
                {sillones.map((sillon) => (
                  <SelectItem key={sillon} value={sillon}>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {sillon}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Motivo */}
        <div className="space-y-2">
          <Label htmlFor="motivo">Motivo de la Consulta *</Label>
          <Textarea
            id="motivo"
            value={formData.motivo}
            onChange={(e) => handleInputChange("motivo", e.target.value)}
            placeholder="Describe el motivo de la consulta..."
            required
          />
        </div>

        {/* Estado */}
        <div className="space-y-2">
          <Label htmlFor="estado">Estado</Label>
          <Select value={formData.estado} onValueChange={(value) => handleInputChange("estado", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="programada">Programada</SelectItem>
              <SelectItem value="confirmada">Confirmada</SelectItem>
              <SelectItem value="completada">Completada</SelectItem>
              <SelectItem value="cancelada">Cancelada</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Botones */}
        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            {cita ? "Actualizar Cita" : "Programar Cita"}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
        </div>
      </form>
    </>
  )
}
