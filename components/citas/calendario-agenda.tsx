"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, CalendarIcon, Clock, User, Plus } from "lucide-react"
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { citas, odontologos, pacientes } from "@/lib/mock-data"
import type { Cita } from "@/lib/mock-data"
import { CitaForm } from "./cita-form"

interface CalendarioAgendaProps {
  vista?: "dia" | "semana" | "mes"
}

export function CalendarioAgenda({ vista = "semana" }: CalendarioAgendaProps) {
  const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date())
  const [vistaActual, setVistaActual] = useState<"dia" | "semana" | "mes">(vista)
  const [odontologoSeleccionado, setOdontologoSeleccionado] = useState<string>("todos")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [citaSeleccionada, setCitaSeleccionada] = useState<Cita | undefined>()

  const horarios = Array.from({ length: 10 }, (_, i) => {
    const hora = 9 + i
    return `${hora.toString().padStart(2, "0")}:00`
  })

  const obtenerCitasDelDia = (fecha: Date) => {
    const fechaStr = format(fecha, "yyyy-MM-dd")
    return citas.filter((cita) => {
      const cumpleFecha = cita.fecha === fechaStr
      const cumpleOdontologo = odontologoSeleccionado === "todos" || cita.odontologoId === odontologoSeleccionado
      return cumpleFecha && cumpleOdontologo
    })
  }

  const obtenerDiasSemana = () => {
    const inicioSemana = startOfWeek(fechaSeleccionada, { weekStartsOn: 1 })
    const finSemana = endOfWeek(fechaSeleccionada, { weekStartsOn: 1 })
    return eachDayOfInterval({ start: inicioSemana, end: finSemana })
  }

  const obtenerPacienteNombre = (pacienteId: string) => {
    const paciente = pacientes.find((p) => p.id === pacienteId)
    return paciente ? `${paciente.nombre} ${paciente.apellido}` : "Desconocido"
  }

  const obtenerOdontologoNombre = (odontologoId: string) => {
    const odontologo = odontologos.find((o) => o.id === odontologoId)
    return odontologo ? `${odontologo.nombre} ${odontologo.apellido}` : "Desconocido"
  }

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "confirmada":
        return "bg-green-100 text-green-800 border-green-200"
      case "programada":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "completada":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "cancelada":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const navegarFecha = (direccion: "anterior" | "siguiente") => {
    if (vistaActual === "dia") {
      setFechaSeleccionada((prev) => addDays(prev, direccion === "siguiente" ? 1 : -1))
    } else if (vistaActual === "semana") {
      setFechaSeleccionada((prev) => addDays(prev, direccion === "siguiente" ? 7 : -7))
    } else {
      setFechaSeleccionada((prev) => {
        const nuevaFecha = new Date(prev)
        nuevaFecha.setMonth(prev.getMonth() + (direccion === "siguiente" ? 1 : -1))
        return nuevaFecha
      })
    }
  }

  const handleNuevaCita = () => {
    setCitaSeleccionada(undefined)
    setIsDialogOpen(true)
  }

  const handleEditarCita = (cita: Cita) => {
    setCitaSeleccionada(cita)
    setIsDialogOpen(true)
  }

  const handleSaveCita = (citaData: Partial<Cita>) => {
    console.log("Guardando cita:", citaData)
    setIsDialogOpen(false)
    setCitaSeleccionada(undefined)
  }

  return (
    <div className="space-y-6">
      {/* Header con controles */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => navegarFecha("anterior")}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <h2 className="text-xl font-semibold min-w-[200px] text-center">
              {vistaActual === "mes"
                ? format(fechaSeleccionada, "MMMM yyyy", { locale: es })
                : vistaActual === "semana"
                  ? `${format(obtenerDiasSemana()[0], "dd MMM", { locale: es })} - ${format(
                      obtenerDiasSemana()[6],
                      "dd MMM yyyy",
                      { locale: es },
                    )}`
                  : format(fechaSeleccionada, "EEEE, dd MMMM yyyy", { locale: es })}
            </h2>
            <Button variant="outline" size="icon" onClick={() => navegarFecha("siguiente")}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Select value={odontologoSeleccionado} onValueChange={setOdontologoSeleccionado}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los odontólogos</SelectItem>
              {odontologos.map((odontologo) => (
                <SelectItem key={odontologo.id} value={odontologo.id}>
                  {odontologo.nombre} {odontologo.apellido}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={vistaActual} onValueChange={(value: "dia" | "semana" | "mes") => setVistaActual(value)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dia">Día</SelectItem>
              <SelectItem value="semana">Semana</SelectItem>
              <SelectItem value="mes">Mes</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleNuevaCita}>
                <Plus className="w-4 h-4 mr-2" />
                Nueva Cita
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <CitaForm
                cita={citaSeleccionada}
                fechaInicial={fechaSeleccionada}
                onSave={handleSaveCita}
                onCancel={() => {
                  setIsDialogOpen(false)
                  setCitaSeleccionada(undefined)
                }}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Vista Semanal */}
      {vistaActual === "semana" && (
        <Card>
          <CardContent className="p-0">
            <div className="grid grid-cols-8 border-b">
              <div className="p-4 border-r bg-muted/50">
                <span className="text-sm font-medium text-muted-foreground">Hora</span>
              </div>
              {obtenerDiasSemana().map((dia) => (
                <div key={dia.toISOString()} className="p-4 border-r last:border-r-0 text-center">
                  <div className="text-sm font-medium">{format(dia, "EEE", { locale: es })}</div>
                  <div className="text-lg font-semibold">{format(dia, "dd")}</div>
                </div>
              ))}
            </div>

            <div className="max-h-[600px] overflow-y-auto">
              {horarios.map((hora) => (
                <div key={hora} className="grid grid-cols-8 border-b last:border-b-0 min-h-[80px]">
                  <div className="p-3 border-r bg-muted/50 flex items-start">
                    <span className="text-sm text-muted-foreground">{hora}</span>
                  </div>
                  {obtenerDiasSemana().map((dia) => {
                    const citasDelDia = obtenerCitasDelDia(dia).filter((cita) =>
                      cita.hora.startsWith(hora.split(":")[0]),
                    )
                    return (
                      <div key={`${dia.toISOString()}-${hora}`} className="p-2 border-r last:border-r-0 space-y-1">
                        {citasDelDia.map((cita) => (
                          <div
                            key={cita.id}
                            className={cn(
                              "p-2 rounded-md border text-xs cursor-pointer hover:shadow-sm transition-shadow",
                              getEstadoColor(cita.estado),
                            )}
                            onClick={() => handleEditarCita(cita)}
                          >
                            <div className="font-medium truncate">{obtenerPacienteNombre(cita.pacienteId)}</div>
                            <div className="text-xs opacity-75 truncate">{cita.motivo}</div>
                            <div className="flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3" />
                              <span>{cita.hora}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Vista Diaria */}
      {vistaActual === "dia" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5" />
              {format(fechaSeleccionada, "EEEE, dd MMMM yyyy", { locale: es })}
            </CardTitle>
            <CardDescription>{obtenerCitasDelDia(fechaSeleccionada).length} citas programadas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {horarios.map((hora) => {
                const citasHora = obtenerCitasDelDia(fechaSeleccionada).filter((cita) =>
                  cita.hora.startsWith(hora.split(":")[0]),
                )
                return (
                  <div key={hora} className="flex gap-4 p-3 border rounded-lg">
                    <div className="w-16 text-sm text-muted-foreground font-medium">{hora}</div>
                    <div className="flex-1 space-y-2">
                      {citasHora.length === 0 ? (
                        <div className="text-sm text-muted-foreground italic">Disponible</div>
                      ) : (
                        citasHora.map((cita) => (
                          <div
                            key={cita.id}
                            className={cn(
                              "p-3 rounded-md border cursor-pointer hover:shadow-sm transition-shadow",
                              getEstadoColor(cita.estado),
                            )}
                            onClick={() => handleEditarCita(cita)}
                          >
                            <div className="flex items-start justify-between">
                              <div className="space-y-1">
                                <div className="font-medium">{obtenerPacienteNombre(cita.pacienteId)}</div>
                                <div className="text-sm opacity-75">{cita.motivo}</div>
                                <div className="flex items-center gap-4 text-xs">
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {cita.hora} ({cita.duracion} min)
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    {obtenerOdontologoNombre(cita.odontologoId)}
                                  </div>
                                </div>
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                {cita.estado}
                              </Badge>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Vista Mensual */}
      {vistaActual === "mes" && (
        <Card>
          <CardContent className="p-6">
            <Calendar
              mode="single"
              selected={fechaSeleccionada}
              onSelect={(date) => date && setFechaSeleccionada(date)}
              locale={es}
              className="rounded-md border"
              components={{
                Day: ({ date, ...props }) => {
                  const citasDelDia = obtenerCitasDelDia(date)
                  return (
                    <div className="relative">
                      <button {...props} className={cn(props.className, "w-full h-full")}>
                        {format(date, "d")}
                        {citasDelDia.length > 0 && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          </div>
                        )}
                      </button>
                    </div>
                  )
                },
              }}
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
