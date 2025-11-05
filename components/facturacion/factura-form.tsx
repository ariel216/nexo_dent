"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Save, X, Plus, Trash2 } from "lucide-react"
import { pacientes, tratamientos } from "@/lib/mock-data"
import type { Factura } from "@/lib/mock-data"

interface FacturaFormProps {
  factura?: Factura
  onSave: (factura: Partial<Factura>) => void
  onCancel: () => void
}

interface ItemFactura {
  tratamientoId: string
  cantidad: number
  precio: number
  subtotal: number
}

export function FacturaForm({ factura, onSave, onCancel }: FacturaFormProps) {
  const [formData, setFormData] = useState({
    pacienteId: factura?.pacienteId || "",
    estado: factura?.estado || "pendiente",
    metodoPago: factura?.metodoPago || "",
    descuento: factura?.descuento || 0,
  })

  const [items, setItems] = useState<ItemFactura[]>(() => {
    if (factura) {
      return factura.tratamientos.map((item) => {
        const tratamiento = tratamientos.find((t) => t.id === item.tratamientoId)
        return {
          tratamientoId: item.tratamientoId,
          cantidad: item.cantidad,
          precio: tratamiento?.precio || 0,
          subtotal: (tratamiento?.precio || 0) * item.cantidad,
        }
      })
    }
    return []
  })

  const [nuevoItem, setNuevoItem] = useState({
    tratamientoId: "",
    cantidad: 1,
  })

  const obtenerPacienteInfo = (pacienteId: string) => {
    const paciente = pacientes.find((p) => p.id === pacienteId)
    return paciente ? `${paciente.nombre} ${paciente.apellido}` : ""
  }

  const obtenerTratamientoInfo = (tratamientoId: string) => {
    const tratamiento = tratamientos.find((t) => t.id === tratamientoId)
    return tratamiento
  }

  const agregarItem = () => {
    if (!nuevoItem.tratamientoId) return

    const tratamiento = obtenerTratamientoInfo(nuevoItem.tratamientoId)
    if (!tratamiento) return

    const nuevoItemFactura: ItemFactura = {
      tratamientoId: nuevoItem.tratamientoId,
      cantidad: nuevoItem.cantidad,
      precio: tratamiento.precio,
      subtotal: tratamiento.precio * nuevoItem.cantidad,
    }

    setItems((prev) => [...prev, nuevoItemFactura])
    setNuevoItem({ tratamientoId: "", cantidad: 1 })
  }

  const eliminarItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  const actualizarCantidad = (index: number, cantidad: number) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              cantidad,
              subtotal: item.precio * cantidad,
            }
          : item,
      ),
    )
  }

  const calcularSubtotal = () => {
    return items.reduce((sum, item) => sum + item.subtotal, 0)
  }

  const calcularTotal = () => {
    const subtotal = calcularSubtotal()
    return subtotal - formData.descuento
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const facturaData: Partial<Factura> = {
      ...formData,
      tratamientos: items.map((item) => ({
        tratamientoId: item.tratamientoId,
        cantidad: item.cantidad,
      })),
      subtotal: calcularSubtotal(),
      total: calcularTotal(),
      fecha: factura?.fecha || new Date().toISOString().split("T")[0],
    }

    onSave(facturaData)
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{factura ? "Editar Factura" : "Nueva Factura"}</DialogTitle>
        <DialogDescription>
          {factura ? "Modifica los detalles de la factura" : "Crea una nueva factura para el paciente"}
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información del Paciente */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="paciente">Paciente *</Label>
            <Select
              value={formData.pacienteId}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, pacienteId: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar paciente" />
              </SelectTrigger>
              <SelectContent>
                {pacientes.map((paciente) => (
                  <SelectItem key={paciente.id} value={paciente.id}>
                    <div>
                      <div className="font-medium">
                        {paciente.nombre} {paciente.apellido}
                      </div>
                      <div className="text-xs text-muted-foreground">{paciente.email}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="estado">Estado</Label>
            <Select
              value={formData.estado}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, estado: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pendiente">Pendiente</SelectItem>
                <SelectItem value="pagada">Pagada</SelectItem>
                <SelectItem value="vencida">Vencida</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Agregar Tratamientos */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tratamientos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Formulario para agregar item */}
            <div className="flex gap-3 items-end">
              <div className="flex-1 space-y-2">
                <Label>Tratamiento</Label>
                <Select
                  value={nuevoItem.tratamientoId}
                  onValueChange={(value) => setNuevoItem((prev) => ({ ...prev, tratamientoId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tratamiento" />
                  </SelectTrigger>
                  <SelectContent>
                    {tratamientos.map((tratamiento) => (
                      <SelectItem key={tratamiento.id} value={tratamiento.id}>
                        <div>
                          <div className="font-medium">{tratamiento.nombre}</div>
                          <div className="text-xs text-muted-foreground">€{tratamiento.precio}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="w-24 space-y-2">
                <Label>Cantidad</Label>
                <Input
                  type="number"
                  min="1"
                  value={nuevoItem.cantidad}
                  onChange={(e) => setNuevoItem((prev) => ({ ...prev, cantidad: Number.parseInt(e.target.value) }))}
                />
              </div>
              <Button type="button" onClick={agregarItem} disabled={!nuevoItem.tratamientoId}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Lista de items */}
            {items.length > 0 && (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tratamiento</TableHead>
                      <TableHead className="w-24">Cantidad</TableHead>
                      <TableHead className="w-24">Precio</TableHead>
                      <TableHead className="w-24">Subtotal</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item, index) => {
                      const tratamiento = obtenerTratamientoInfo(item.tratamientoId)
                      return (
                        <TableRow key={index}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{tratamiento?.nombre}</div>
                              <div className="text-sm text-muted-foreground">{tratamiento?.categoria}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="1"
                              value={item.cantidad}
                              onChange={(e) => actualizarCantidad(index, Number.parseInt(e.target.value))}
                              className="w-20"
                            />
                          </TableCell>
                          <TableCell>€{item.precio.toFixed(2)}</TableCell>
                          <TableCell className="font-medium">€{item.subtotal.toFixed(2)}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => eliminarItem(index)}>
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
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

        {/* Totales */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>€{calcularSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <Label htmlFor="descuento">Descuento:</Label>
                <div className="flex items-center gap-2">
                  <span>€</span>
                  <Input
                    id="descuento"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.descuento}
                    onChange={(e) => setFormData((prev) => ({ ...prev, descuento: Number.parseFloat(e.target.value) }))}
                    className="w-24"
                  />
                </div>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-semibold">
                <span>Total:</span>
                <span>€{calcularTotal().toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Método de Pago */}
        <div className="space-y-2">
          <Label htmlFor="metodoPago">Método de Pago</Label>
          <Select
            value={formData.metodoPago}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, metodoPago: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar método de pago" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="efectivo">Efectivo</SelectItem>
              <SelectItem value="tarjeta">Tarjeta</SelectItem>
              <SelectItem value="transferencia">Transferencia</SelectItem>
              <SelectItem value="seguro">Seguro Médico</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Botones */}
        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1" disabled={items.length === 0}>
            <Save className="w-4 h-4 mr-2" />
            {factura ? "Actualizar Factura" : "Crear Factura"}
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
