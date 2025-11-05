"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Pill, Edit, Trash2, Download } from "lucide-react"
import { format } from "date-fns"

interface Medicamento {
  id: string
  nombre: string
  principioActivo: string
  presentacion: string
  categoria: string
}

interface Prescripcion {
  id: string
  fecha: string
  medicamentoId: string
  dosis: string
  frecuencia: string
  duracion: string
  indicaciones: string
  odontologoId: string
  estado: "activa" | "completada" | "suspendida"
}

interface PrescripcionesProps {
  pacienteId: string
}

const medicamentosComunes: Medicamento[] = [
  {
    id: "1",
    nombre: "Ibuprofeno 600mg",
    principioActivo: "Ibuprofeno",
    presentacion: "Comprimidos",
    categoria: "Antiinflamatorio",
  },
  {
    id: "2",
    nombre: "Amoxicilina 500mg",
    principioActivo: "Amoxicilina",
    presentacion: "Cápsulas",
    categoria: "Antibiótico",
  },
  {
    id: "3",
    nombre: "Paracetamol 500mg",
    principioActivo: "Paracetamol",
    presentacion: "Comprimidos",
    categoria: "Analgésico",
  },
  {
    id: "4",
    nombre: "Clindamicina 300mg",
    principioActivo: "Clindamicina",
    presentacion: "Cápsulas",
    categoria: "Antibiótico",
  },
  {
    id: "5",
    nombre: "Diclofenaco 50mg",
    principioActivo: "Diclofenaco",
    presentacion: "Comprimidos",
    categoria: "Antiinflamatorio",
  },
]

export function Prescripciones({ pacienteId }: PrescripcionesProps) {
  const [prescripciones, setPrescripciones] = useState<Prescripcion[]>([
    {
      id: "1",
      fecha: "2024-09-20",
      medicamentoId: "1",
      dosis: "1 comprimido",
      frecuencia: "Cada 8 horas",
      duracion: "5 días",
      indicaciones: "Tomar con alimentos para evitar molestias gástricas",
      odontologoId: "1",
      estado: "activa",
    },
    {
      id: "2",
      fecha: "2024-09-15",
      medicamentoId: "2",
      dosis: "1 cápsula",
      frecuencia: "Cada 12 horas",
      duracion: "7 días",
      indicaciones: "Completar todo el tratamiento aunque mejoren los síntomas",
      odontologoId: "1",
      estado: "completada",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [prescripcionSeleccionada, setPrescripcionSeleccionada] = useState<Prescripcion | undefined>()
  const [formData, setFormData] = useState({
    medicamentoId: "",
    dosis: "",
    frecuencia: "",
    duracion: "",
    indicaciones: "",
    estado: "activa" as const,
  })

  const obtenerMedicamento = (medicamentoId: string) => {
    return medicamentosComunes.find((m) => m.id === medicamentoId)
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "activa":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Activa</Badge>
      case "completada":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Completada</Badge>
      case "suspendida":
        return <Badge variant="destructive">Suspendida</Badge>
      default:
        return <Badge variant="secondary">{estado}</Badge>
    }
  }

  const handleNuevaPrescripcion = () => {
    setPrescripcionSeleccionada(undefined)
    setFormData({
      medicamentoId: "",
      dosis: "",
      frecuencia: "",
      duracion: "",
      indicaciones: "",
      estado: "activa",
    })
    setIsDialogOpen(true)
  }

  const handleEditarPrescripcion = (prescripcion: Prescripcion) => {
    setPrescripcionSeleccionada(prescripcion)
    setFormData({
      medicamentoId: prescripcion.medicamentoId,
      dosis: prescripcion.dosis,
      frecuencia: prescripcion.frecuencia,
      duracion: prescripcion.duracion,
      indicaciones: prescripcion.indicaciones,
      estado: prescripcion.estado,
    })
    setIsDialogOpen(true)
  }

  const handleSavePrescripcion = () => {
    const nuevaPrescripcion: Prescripcion = {
      id: prescripcionSeleccionada?.id || Date.now().toString(),
      fecha: prescripcionSeleccionada?.fecha || format(new Date(), "yyyy-MM-dd"),
      odontologoId: "1", // En una app real, esto vendría del usuario logueado
      ...formData,
    }

    if (prescripcionSeleccionada) {
      setPrescripciones((prev) => prev.map((p) => (p.id === prescripcionSeleccionada.id ? nuevaPrescripcion : p)))
    } else {
      setPrescripciones((prev) => [...prev, nuevaPrescripcion])
    }

    setIsDialogOpen(false)
  }

  const handleEliminarPrescripcion = (id: string) => {
    setPrescripciones((prev) => prev.filter((p) => p.id !== id))
  }

  const handleDescargarReceta = (prescripcionId: string) => {
    console.log("Descargando receta:", prescripcionId)
    // Aquí se implementaría la generación del PDF de la receta
  }

  const prescripcionesOrdenadas = prescripciones.sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Prescripciones Médicas</h3>
          <p className="text-sm text-muted-foreground">Medicamentos recetados al paciente</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleNuevaPrescripcion}>
              <Plus className="w-4 h-4 mr-2" />
              Nueva Prescripción
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{prescripcionSeleccionada ? "Editar Prescripción" : "Nueva Prescripción"}</DialogTitle>
              <DialogDescription>
                {prescripcionSeleccionada
                  ? "Modifica los detalles de la prescripción"
                  : "Prescribe un nuevo medicamento al paciente"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Medicamento</Label>
                <Select
                  value={formData.medicamentoId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, medicamentoId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar medicamento" />
                  </SelectTrigger>
                  <SelectContent>
                    {medicamentosComunes.map((medicamento) => (
                      <SelectItem key={medicamento.id} value={medicamento.id}>
                        <div>
                          <div className="font-medium">{medicamento.nombre}</div>
                          <div className="text-xs text-muted-foreground">
                            {medicamento.principioActivo} - {medicamento.categoria}
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Dosis</Label>
                  <Input
                    value={formData.dosis}
                    onChange={(e) => setFormData((prev) => ({ ...prev, dosis: e.target.value }))}
                    placeholder="Ej: 1 comprimido"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Frecuencia</Label>
                  <Select
                    value={formData.frecuencia}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, frecuencia: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar frecuencia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cada 4 horas">Cada 4 horas</SelectItem>
                      <SelectItem value="Cada 6 horas">Cada 6 horas</SelectItem>
                      <SelectItem value="Cada 8 horas">Cada 8 horas</SelectItem>
                      <SelectItem value="Cada 12 horas">Cada 12 horas</SelectItem>
                      <SelectItem value="Cada 24 horas">Cada 24 horas</SelectItem>
                      <SelectItem value="Según necesidad">Según necesidad</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Duración</Label>
                  <Select
                    value={formData.duracion}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, duracion: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar duración" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3 días">3 días</SelectItem>
                      <SelectItem value="5 días">5 días</SelectItem>
                      <SelectItem value="7 días">7 días</SelectItem>
                      <SelectItem value="10 días">10 días</SelectItem>
                      <SelectItem value="14 días">14 días</SelectItem>
                      <SelectItem value="Según evolución">Según evolución</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Indicaciones Especiales</Label>
                <Textarea
                  value={formData.indicaciones}
                  onChange={(e) => setFormData((prev) => ({ ...prev, indicaciones: e.target.value }))}
                  placeholder="Instrucciones adicionales para el paciente..."
                  rows={3}
                />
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
                    <SelectItem value="activa">Activa</SelectItem>
                    <SelectItem value="completada">Completada</SelectItem>
                    <SelectItem value="suspendida">Suspendida</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button onClick={handleSavePrescripcion} className="flex-1">
                  Guardar Prescripción
                </Button>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Lista de Prescripciones */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Prescripciones</CardTitle>
          <CardDescription>Medicamentos recetados al paciente</CardDescription>
        </CardHeader>
        <CardContent>
          {prescripcionesOrdenadas.length === 0 ? (
            <div className="text-center py-8">
              <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Sin prescripciones</h3>
              <p className="text-muted-foreground mb-4">No hay medicamentos recetados para este paciente.</p>
              <Button onClick={handleNuevaPrescripcion}>
                <Plus className="w-4 h-4 mr-2" />
                Agregar Primera Prescripción
              </Button>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medicamento</TableHead>
                    <TableHead>Posología</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="w-[120px]">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescripcionesOrdenadas.map((prescripcion) => {
                    const medicamento = obtenerMedicamento(prescripcion.medicamentoId)
                    return (
                      <TableRow key={prescripcion.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{medicamento?.nombre}</div>
                            <div className="text-sm text-muted-foreground">{medicamento?.categoria}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">
                              <strong>Dosis:</strong> {prescripcion.dosis}
                            </div>
                            <div className="text-sm">
                              <strong>Frecuencia:</strong> {prescripcion.frecuencia}
                            </div>
                            <div className="text-sm">
                              <strong>Duración:</strong> {prescripcion.duracion}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{format(new Date(prescripcion.fecha), "dd/MM/yyyy")}</TableCell>
                        <TableCell>{getEstadoBadge(prescripcion.estado)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDescargarReceta(prescripcion.id)}
                              title="Descargar receta"
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditarPrescripcion(prescripcion)}
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEliminarPrescripcion(prescripcion.id)}
                              className="text-destructive hover:text-destructive"
                              title="Eliminar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
