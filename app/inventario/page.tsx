"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {
  Search,
  Package,
  AlertTriangle,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  ShoppingCart,
  Calendar,
} from "lucide-react"
import { InsumoForm } from "@/components/inventario/insumo-form"
import { insumos } from "@/lib/mock-data"
import type { Insumo } from "@/lib/mock-data"
import { format } from "date-fns"

export default function InventarioPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>("todas")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedInsumo, setSelectedInsumo] = useState<Insumo | undefined>()

  const categorias = Array.from(new Set(insumos.map((i) => i.categoria)))

  const filteredInsumos = insumos.filter((insumo) => {
    const matchesSearch =
      insumo.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      insumo.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
      insumo.proveedor.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategoria = categoriaFiltro === "todas" || insumo.categoria === categoriaFiltro

    return matchesSearch && matchesCategoria
  })

  const getStockBadge = (insumo: Insumo) => {
    if (insumo.stock <= insumo.stockMinimo) {
      return <Badge variant="destructive">Stock Bajo</Badge>
    } else if (insumo.stock <= insumo.stockMinimo * 1.5) {
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Stock Medio</Badge>
    } else {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Stock OK</Badge>
    }
  }

  const handleSaveInsumo = (insumoData: Partial<Insumo>) => {
    console.log("Guardando insumo:", insumoData)
    setIsDialogOpen(false)
    setSelectedInsumo(undefined)
  }

  const handleEditInsumo = (insumo: Insumo) => {
    setSelectedInsumo(insumo)
    setIsDialogOpen(true)
  }

  const handleDeleteInsumo = (insumoId: string) => {
    console.log("Eliminando insumo:", insumoId)
  }

  // Cálculos para estadísticas
  const insumosStockBajo = insumos.filter((i) => i.stock <= i.stockMinimo)
  const valorTotalInventario = insumos.reduce((sum, i) => sum + i.stock * i.precio, 0)
  const insumosProximosVencer = insumos.filter((i) => {
    if (!i.fechaVencimiento) return false
    const fechaVencimiento = new Date(i.fechaVencimiento)
    const hoy = new Date()
    const diasHastaVencimiento = Math.ceil((fechaVencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))
    return diasHastaVencimiento <= 30 && diasHastaVencimiento > 0
  })

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestión de Inventario</h1>
          <p className="text-muted-foreground">Control de stock e insumos odontológicos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Insumo
          </Button>
          <DialogContent className="max-w-2xl">
            <InsumoForm
              insumo={selectedInsumo}
              onSave={handleSaveInsumo}
              onCancel={() => {
                setIsDialogOpen(false)
                setSelectedInsumo(undefined)
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Insumos</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insumos.length}</div>
            <p className="text-xs text-muted-foreground">Productos registrados</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Bajo</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insumosStockBajo.length}</div>
            <p className="text-xs text-muted-foreground">Requieren reposición</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Inventario</CardTitle>
            <ShoppingCart className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{valorTotalInventario.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Valor total del stock</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Próximos a Vencer</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insumosProximosVencer.length}</div>
            <p className="text-xs text-muted-foreground">En los próximos 30 días</p>
          </CardContent>
        </Card>
      </div>

      {/* Alertas */}
      {(insumosStockBajo.length > 0 || insumosProximosVencer.length > 0) && (
        <div className="space-y-3">
          {insumosStockBajo.length > 0 && (
            <Card className="border-red-200 bg-red-50 dark:bg-red-900/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <div>
                    <h3 className="font-medium text-red-800 dark:text-red-200">
                      {insumosStockBajo.length} insumos con stock bajo
                    </h3>
                    <p className="text-sm text-red-600 dark:text-red-300">
                      Los siguientes productos necesitan reposición urgente
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {insumosProximosVencer.length > 0 && (
            <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  <div>
                    <h3 className="font-medium text-orange-800 dark:text-orange-200">
                      {insumosProximosVencer.length} insumos próximos a vencer
                    </h3>
                    <p className="text-sm text-orange-600 dark:text-orange-300">
                      Revisa las fechas de vencimiento en los próximos 30 días
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Filtros y Búsqueda */}
      <Card>
        <CardHeader>
          <CardTitle>Inventario de Insumos</CardTitle>
          <CardDescription>Gestiona el stock y control de insumos odontológicos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar insumos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
              className="px-3 py-2 border border-input bg-background rounded-md text-sm"
            >
              <option value="todas">Todas las categorías</option>
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Producto</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Proveedor</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="w-[70px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInsumos.map((insumo) => (
                  <TableRow key={insumo.id}>
                    <TableCell className="font-medium">{insumo.nombre}</TableCell>
                    <TableCell>{insumo.categoria}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{insumo.stock} unidades</div>
                        <div className="text-sm text-muted-foreground">Mín: {insumo.stockMinimo}</div>
                      </div>
                    </TableCell>
                    <TableCell>€{insumo.precio.toFixed(2)}</TableCell>
                    <TableCell>{insumo.proveedor}</TableCell>
                    <TableCell>
                      {insumo.fechaVencimiento ? format(new Date(insumo.fechaVencimiento), "dd/MM/yyyy") : "-"}
                    </TableCell>
                    <TableCell>{getStockBadge(insumo)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditInsumo(insumo)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => console.log("Ajustar stock", insumo.id)}>
                            <Package className="w-4 h-4 mr-2" />
                            Ajustar Stock
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteInsumo(insumo.id)} className="text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredInsumos.length === 0 && (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No se encontraron insumos</h3>
              <p className="text-muted-foreground">
                {searchTerm || categoriaFiltro !== "todas"
                  ? "Intenta con otros filtros de búsqueda"
                  : "Comienza agregando tu primer insumo"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
