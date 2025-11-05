"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { FileText, Plus, Calendar, User, Stethoscope, Paperclip } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { historialClinico, odontologos } from "@/lib/mock-data"

interface HistorialClinicoProps {
  pacienteId: string
}

export function HistorialClinicoComponent({ pacienteId }: HistorialClinicoProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [nuevaEntrada, setNuevaEntrada] = useState({
    diagnostico: "",
    tratamiento: "",
    observaciones: "",
    odontologoId: "",
  })

  const historialPaciente = historialClinico.filter((h) => h.pacienteId === pacienteId)

  const handleSubmitNuevaEntrada = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí se agregaría la nueva entrada al historial
    console.log("Nueva entrada:", nuevaEntrada)
    setIsDialogOpen(false)
    setNuevaEntrada({
      diagnostico: "",
      tratamiento: "",
      observaciones: "",
      odontologoId: "",
    })
  }

  const getOdontologoNombre = (odontologoId: string) => {
    const odontologo = odontologos.find((o) => o.id === odontologoId)
    return odontologo ? `${odontologo.nombre} ${odontologo.apellido}` : "Desconocido"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Historial Clínico</h2>
          <p className="text-muted-foreground">Registro completo de consultas y tratamientos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nueva Entrada
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Nueva Entrada en Historial</DialogTitle>
              <DialogDescription>Registra una nueva consulta o tratamiento</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmitNuevaEntrada} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="odontologo">Odontólogo</Label>
                <Select
                  value={nuevaEntrada.odontologoId}
                  onValueChange={(value) => setNuevaEntrada((prev) => ({ ...prev, odontologoId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar odontólogo" />
                  </SelectTrigger>
                  <SelectContent>
                    {odontologos.map((odontologo) => (
                      <SelectItem key={odontologo.id} value={odontologo.id}>
                        {odontologo.nombre} {odontologo.apellido} - {odontologo.especialidad}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="diagnostico">Diagnóstico</Label>
                <Textarea
                  id="diagnostico"
                  value={nuevaEntrada.diagnostico}
                  onChange={(e) => setNuevaEntrada((prev) => ({ ...prev, diagnostico: e.target.value }))}
                  placeholder="Describe el diagnóstico..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tratamiento">Tratamiento</Label>
                <Textarea
                  id="tratamiento"
                  value={nuevaEntrada.tratamiento}
                  onChange={(e) => setNuevaEntrada((prev) => ({ ...prev, tratamiento: e.target.value }))}
                  placeholder="Describe el tratamiento realizado..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones">Observaciones</Label>
                <Textarea
                  id="observaciones"
                  value={nuevaEntrada.observaciones}
                  onChange={(e) => setNuevaEntrada((prev) => ({ ...prev, observaciones: e.target.value }))}
                  placeholder="Observaciones adicionales..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Guardar Entrada
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Historial */}
      <div className="space-y-4">
        {historialPaciente.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Sin historial clínico</h3>
              <p className="text-muted-foreground text-center mb-4">
                Este paciente aún no tiene entradas en su historial clínico.
              </p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Agregar Primera Entrada
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {historialPaciente
              .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
              .map((entrada) => (
                <Card key={entrada.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{entrada.diagnostico}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {format(new Date(entrada.fecha), "PPP", { locale: es })}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {getOdontologoNombre(entrada.odontologoId)}
                          </div>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        <Stethoscope className="w-3 h-3 mr-1" />
                        Consulta
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Tratamiento</h4>
                      <p className="text-muted-foreground">{entrada.tratamiento}</p>
                    </div>

                    {entrada.observaciones && (
                      <>
                        <Separator />
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Observaciones</h4>
                          <p className="text-muted-foreground">{entrada.observaciones}</p>
                        </div>
                      </>
                    )}

                    {entrada.archivos && entrada.archivos.length > 0 && (
                      <>
                        <Separator />
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Archivos Adjuntos</h4>
                          <div className="flex flex-wrap gap-2">
                            {entrada.archivos.map((archivo, index) => (
                              <Button key={index} variant="outline" size="sm">
                                <Paperclip className="w-3 h-3 mr-1" />
                                {archivo}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
          </div>
        )}
      </div>
    </div>
  )
}
