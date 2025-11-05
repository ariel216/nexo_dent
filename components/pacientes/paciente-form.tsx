"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Save, X } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import type { Paciente } from "@/lib/mock-data"

interface PacienteFormProps {
  paciente?: Paciente
  onSave: (paciente: Partial<Paciente>) => void
  onCancel: () => void
}

export function PacienteForm({ paciente, onSave, onCancel }: PacienteFormProps) {
  const [formData, setFormData] = useState({
    nombre: paciente?.nombre || "",
    apellido: paciente?.apellido || "",
    email: paciente?.email || "",
    telefono: paciente?.telefono || "",
    fechaNacimiento: paciente?.fechaNacimiento || "",
    direccion: paciente?.direccion || "",
    seguroMedico: paciente?.seguroMedico || "",
    numeroSeguro: paciente?.numeroSeguro || "",
    estado: paciente?.estado || "activo",
  })

  const [fechaNacimiento, setFechaNacimiento] = useState<Date | undefined>(
    paciente?.fechaNacimiento ? new Date(paciente.fechaNacimiento) : undefined,
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...formData,
      fechaNacimiento: fechaNacimiento ? format(fechaNacimiento, "yyyy-MM-dd") : "",
    })
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{paciente ? "Editar Paciente" : "Nuevo Paciente"}</CardTitle>
        <CardDescription>
          {paciente ? "Modifica los datos del paciente" : "Ingresa los datos del nuevo paciente"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información Personal */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Información Personal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre *</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => handleInputChange("nombre", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apellido">Apellido *</Label>
                <Input
                  id="apellido"
                  value={formData.apellido}
                  onChange={(e) => handleInputChange("apellido", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Fecha de Nacimiento *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !fechaNacimiento && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {fechaNacimiento ? format(fechaNacimiento, "PPP", { locale: es }) : "Seleccionar fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={fechaNacimiento} onSelect={setFechaNacimiento} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Información de Contacto */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Información de Contacto</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono *</Label>
                <Input
                  id="telefono"
                  value={formData.telefono}
                  onChange={(e) => handleInputChange("telefono", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="direccion">Dirección</Label>
              <Textarea
                id="direccion"
                value={formData.direccion}
                onChange={(e) => handleInputChange("direccion", e.target.value)}
                rows={2}
              />
            </div>
          </div>

          {/* Información del Seguro */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Información del Seguro</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="seguroMedico">Seguro Médico</Label>
                <Input
                  id="seguroMedico"
                  value={formData.seguroMedico}
                  onChange={(e) => handleInputChange("seguroMedico", e.target.value)}
                  placeholder="Ej: Sanitas, Adeslas..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="numeroSeguro">Número de Seguro</Label>
                <Input
                  id="numeroSeguro"
                  value={formData.numeroSeguro}
                  onChange={(e) => handleInputChange("numeroSeguro", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="estado">Estado</Label>
              <Select value={formData.estado} onValueChange={(value) => handleInputChange("estado", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="activo">Activo</SelectItem>
                  <SelectItem value="inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              {paciente ? "Actualizar" : "Guardar"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              <X className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
