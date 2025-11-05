"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Save, X } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import type { Insumo } from "@/lib/mock-data"

interface InsumoFormProps {
  insumo?: Insumo
  onSave: (insumo: Partial<Insumo>) => void
  onCancel: () => void
}

const categorias = [
  "Materiales de Restauración",
  "Anestésicos",
  "Material de Protección",
  "Instrumental",
  "Medicamentos",
  "Material de Limpieza",
  "Consumibles",
]

const proveedores = ["Dental Supply Co.", "MedDental", "SafetyFirst", "DentalTech", "OralCare Supplies"]

export function InsumoForm({ insumo, onSave, onCancel }: InsumoFormProps) {
  const [formData, setFormData] = useState({
    nombre: insumo?.nombre || "",
    categoria: insumo?.categoria || "",
    stock: insumo?.stock || 0,
    stockMinimo: insumo?.stockMinimo || 0,
    precio: insumo?.precio || 0,
    proveedor: insumo?.proveedor || "",
  })

  const [fechaVencimiento, setFechaVencimiento] = useState<Date | undefined>(
    insumo?.fechaVencimiento ? new Date(insumo.fechaVencimiento) : undefined,
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const insumoData: Partial<Insumo> = {
      ...formData,
      fechaVencimiento: fechaVencimiento ? format(fechaVencimiento, "yyyy-MM-dd") : undefined,
    }

    onSave(insumoData)
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{insumo ? "Editar Insumo" : "Nuevo Insumo"}</DialogTitle>
        <DialogDescription>
          {insumo ? "Modifica los datos del insumo" : "Agrega un nuevo insumo al inventario"}
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre del Producto *</Label>
            <Input
              id="nombre"
              value={formData.nombre}
              onChange={(e) => handleInputChange("nombre", e.target.value)}
              placeholder="Ej: Composite Universal"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="categoria">Categoría *</Label>
            <Select value={formData.categoria} onValueChange={(value) => handleInputChange("categoria", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar categoría" />
              </SelectTrigger>
              <SelectContent>
                {categorias.map((categoria) => (
                  <SelectItem key={categoria} value={categoria}>
                    {categoria}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="stock">Stock Actual *</Label>
            <Input
              id="stock"
              type="number"
              min="0"
              value={formData.stock}
              onChange={(e) => handleInputChange("stock", Number.parseInt(e.target.value))}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="stockMinimo">Stock Mínimo *</Label>
            <Input
              id="stockMinimo"
              type="number"
              min="0"
              value={formData.stockMinimo}
              onChange={(e) => handleInputChange("stockMinimo", Number.parseInt(e.target.value))}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="precio">Precio Unitario *</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">€</span>
              <Input
                id="precio"
                type="number"
                min="0"
                step="0.01"
                value={formData.precio}
                onChange={(e) => handleInputChange("precio", Number.parseFloat(e.target.value))}
                className="pl-8"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="proveedor">Proveedor *</Label>
            <Select value={formData.proveedor} onValueChange={(value) => handleInputChange("proveedor", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar proveedor" />
              </SelectTrigger>
              <SelectContent>
                {proveedores.map((proveedor) => (
                  <SelectItem key={proveedor} value={proveedor}>
                    {proveedor}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Fecha de Vencimiento (opcional)</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !fechaVencimiento && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {fechaVencimiento ? format(fechaVencimiento, "PPP", { locale: es }) : "Seleccionar fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={fechaVencimiento}
                onSelect={setFechaVencimiento}
                initialFocus
                locale={es}
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            {insumo ? "Actualizar" : "Guardar"}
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
