"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Save, RotateCcw, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface DienteEstado {
  id: number
  estado: "sano" | "caries" | "empaste" | "corona" | "extraido" | "endodoncia" | "implante"
  observaciones?: string
  fecha?: string
}

interface OdontogramaProps {
  pacienteId: string
  readonly?: boolean
}

const estadosDiente = [
  { value: "sano", label: "Sano", color: "bg-white border-gray-300", textColor: "text-gray-700" },
  { value: "caries", label: "Caries", color: "bg-red-500", textColor: "text-white" },
  { value: "empaste", label: "Empaste", color: "bg-blue-500", textColor: "text-white" },
  { value: "corona", label: "Corona", color: "bg-yellow-500", textColor: "text-white" },
  { value: "extraido", label: "Extraído", color: "bg-gray-800", textColor: "text-white" },
  { value: "endodoncia", label: "Endodoncia", color: "bg-purple-500", textColor: "text-white" },
  { value: "implante", label: "Implante", color: "bg-green-500", textColor: "text-white" },
]

// Numeración dental estándar (adulto)
const dientesSuperiores = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28]
const dientesInferiores = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38]

export function Odontograma({ pacienteId, readonly = false }: OdontogramaProps) {
  const [dientes, setDientes] = useState<DienteEstado[]>(() => {
    // Inicializar todos los dientes como sanos
    const todosDientes = [...dientesSuperiores, ...dientesInferiores]
    return todosDientes.map((id) => ({ id, estado: "sano" as const }))
  })

  const [dienteSeleccionado, setDienteSeleccionado] = useState<DienteEstado | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [estadoTemporal, setEstadoTemporal] = useState<string>("")
  const [observacionesTemporal, setObservacionesTemporal] = useState("")

  const obtenerEstadoDiente = (dienteId: number) => {
    return dientes.find((d) => d.id === dienteId) || { id: dienteId, estado: "sano" as const }
  }

  const obtenerColorDiente = (estado: string) => {
    const estadoInfo = estadosDiente.find((e) => e.value === estado)
    return estadoInfo || estadosDiente[0]
  }

  const handleClickDiente = (dienteId: number) => {
    if (readonly) return

    const diente = obtenerEstadoDiente(dienteId)
    setDienteSeleccionado(diente)
    setEstadoTemporal(diente.estado)
    setObservacionesTemporal(diente.observaciones || "")
    setIsDialogOpen(true)
  }

  const handleSaveDiente = () => {
    if (!dienteSeleccionado) return

    setDientes((prev) => {
      const nuevoDiente: DienteEstado = {
        ...dienteSeleccionado,
        estado: estadoTemporal as any,
        observaciones: observacionesTemporal,
        fecha: new Date().toISOString().split("T")[0],
      }

      const index = prev.findIndex((d) => d.id === dienteSeleccionado.id)
      if (index >= 0) {
        const newDientes = [...prev]
        newDientes[index] = nuevoDiente
        return newDientes
      } else {
        return [...prev, nuevoDiente]
      }
    })

    setIsDialogOpen(false)
    setDienteSeleccionado(null)
  }

  const resetearOdontograma = () => {
    setDientes((prev) => prev.map((d) => ({ ...d, estado: "sano" as const, observaciones: undefined })))
  }

  const renderDiente = (dienteId: number, posicion: "superior" | "inferior") => {
    const diente = obtenerEstadoDiente(dienteId)
    const colorInfo = obtenerColorDiente(diente.estado)

    return (
      <div
        key={dienteId}
        className={cn(
          "relative w-8 h-10 border-2 rounded-sm cursor-pointer transition-all hover:scale-110 hover:shadow-md",
          colorInfo.color,
          readonly && "cursor-default hover:scale-100 hover:shadow-none",
        )}
        onClick={() => handleClickDiente(dienteId)}
        title={`Diente ${dienteId} - ${colorInfo.label}`}
      >
        <div className={cn("absolute inset-0 flex items-center justify-center text-xs font-bold", colorInfo.textColor)}>
          {dienteId}
        </div>
        {diente.observaciones && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full flex items-center justify-center">
            <Info className="w-2 h-2 text-white" />
          </div>
        )}
      </div>
    )
  }

  const contarEstados = () => {
    const conteos = estadosDiente.reduce(
      (acc, estado) => {
        acc[estado.value] = dientes.filter((d) => d.estado === estado.value).length
        return acc
      },
      {} as Record<string, number>,
    )
    return conteos
  }

  const estadosConteo = contarEstados()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Odontograma Digital</h3>
          <p className="text-sm text-muted-foreground">Estado actual de las piezas dentales</p>
        </div>
        {!readonly && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={resetearOdontograma}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Resetear
            </Button>
            <Button size="sm">
              <Save className="w-4 h-4 mr-2" />
              Guardar
            </Button>
          </div>
        )}
      </div>

      {/* Leyenda */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Leyenda de Estados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {estadosDiente.map((estado) => (
              <div key={estado.value} className="flex items-center gap-2">
                <div className={cn("w-4 h-4 border rounded-sm", estado.color)} />
                <span className="text-sm">{estado.label}</span>
                <Badge variant="secondary" className="text-xs">
                  {estadosConteo[estado.value] || 0}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Odontograma */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-8">
            {/* Dientes Superiores */}
            <div className="space-y-2">
              <div className="text-center text-sm font-medium text-muted-foreground">Arcada Superior</div>
              <div className="flex justify-center gap-1">
                {dientesSuperiores.map((dienteId) => renderDiente(dienteId, "superior"))}
              </div>
            </div>

            <Separator />

            {/* Dientes Inferiores */}
            <div className="space-y-2">
              <div className="flex justify-center gap-1">
                {dientesInferiores.map((dienteId) => renderDiente(dienteId, "inferior"))}
              </div>
              <div className="text-center text-sm font-medium text-muted-foreground">Arcada Inferior</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dialog para editar diente */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Diente {dienteSeleccionado?.id}</DialogTitle>
            <DialogDescription>Modifica el estado y observaciones del diente seleccionado</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="estado">Estado del Diente</Label>
              <Select value={estadoTemporal} onValueChange={setEstadoTemporal}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {estadosDiente.map((estado) => (
                    <SelectItem key={estado.value} value={estado.value}>
                      <div className="flex items-center gap-2">
                        <div className={cn("w-3 h-3 border rounded-sm", estado.color)} />
                        {estado.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="observaciones">Observaciones</Label>
              <Textarea
                id="observaciones"
                value={observacionesTemporal}
                onChange={(e) => setObservacionesTemporal(e.target.value)}
                placeholder="Observaciones adicionales sobre este diente..."
                rows={3}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={handleSaveDiente} className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Guardar Cambios
              </Button>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
