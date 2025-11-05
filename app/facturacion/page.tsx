"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {
  Search,
  Euro,
  FileText,
  AlertCircle,
  CheckCircle,
  MoreHorizontal,
  Edit,
  Eye,
  Download,
  Plus,
  TrendingUp,
} from "lucide-react"
import { FacturaForm } from "@/components/facturacion/factura-form"
import { facturas, pacientes, tratamientos } from "@/lib/mock-data"
import type { Factura } from "@/lib/mock-data"
import { format } from "date-fns"

export default function FacturacionPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedFactura, setSelectedFactura] = useState<Factura | undefined>()

  const filteredFacturas = facturas.filter((factura) => {
    const paciente = pacientes.find((p) => p.id === factura.pacienteId)
    const searchLower = searchTerm.toLowerCase()

    return (
      paciente?.nombre.toLowerCase().includes(searchLower) ||
      paciente?.apellido.toLowerCase().includes(searchLower) ||
      factura.id.toLowerCase().includes(searchLower)
    )
  })

  const obtenerPacienteNombre = (pacienteId: string) => {
    const paciente = pacientes.find((p) => p.id === pacienteId)
    return paciente ? `${paciente.nombre} ${paciente.apellido}` : "Desconocido"
  }

  const obtenerTratamientosFactura = (factura: Factura) => {
    return factura.tratamientos.map((item) => {
      const tratamiento = tratamientos.find((t) => t.id === item.tratamientoId)
      return {
        ...item,
        nombre: tratamiento?.nombre || "Desconocido",
        precio: tratamiento?.precio || 0,
      }
    })
  }

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "pagada":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Pagada</Badge>
      case "pendiente":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pendiente</Badge>
      case "vencida":
        return <Badge variant="destructive">Vencida</Badge>
      default:
        return <Badge variant="secondary">{estado}</Badge>
    }
  }

  const handleSaveFactura = (facturaData: Partial<Factura>) => {
    console.log("Guardando factura:", facturaData)
    setIsDialogOpen(false)
    setSelectedFactura(undefined)
  }

  const handleEditFactura = (factura: Factura) => {
    setSelectedFactura(factura)
    setIsDialogOpen(true)
  }

  const handleDescargarFactura = (facturaId: string) => {
    console.log("Descargando factura:", facturaId)
  }

  // Cálculos para estadísticas
  const totalFacturado = facturas.reduce((sum, f) => sum + f.total, 0)
  const facturasPendientes = facturas.filter((f) => f.estado === "pendiente")
  const facturasPagadas = facturas.filter((f) => f.estado === "pagada")
  const facturasVencidas = facturas.filter((f) => f.estado === "vencida")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Facturación</h1>
          <p className="text-muted-foreground">Gestión de facturas y pagos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nueva Factura
          </Button>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <FacturaForm
              factura={selectedFactura}
              onSave={handleSaveFactura}
              onCancel={() => {
                setIsDialogOpen(false)
                setSelectedFactura(undefined)
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Facturado</CardTitle>
            <Euro className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{totalFacturado.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Este período</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Facturas Pagadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{facturasPagadas.length}</div>
            <p className="text-xs text-muted-foreground">
              €{facturasPagadas.reduce((sum, f) => sum + f.total, 0).toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{facturasPendientes.length}</div>
            <p className="text-xs text-muted-foreground">
              €{facturasPendientes.reduce((sum, f) => sum + f.total, 0).toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vencidas</CardTitle>
            <TrendingUp className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{facturasVencidas.length}</div>
            <p className="text-xs text-muted-foreground">Requieren seguimiento</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="facturas" className="space-y-4">
        <TabsList>
          <TabsTrigger value="facturas" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Facturas
          </TabsTrigger>
          <TabsTrigger value="reportes" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Reportes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="facturas">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Facturas</CardTitle>
              <CardDescription>Todas las facturas emitidas en el sistema</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Buscar por paciente o número de factura..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Número</TableHead>
                      <TableHead>Paciente</TableHead>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Tratamientos</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Método Pago</TableHead>
                      <TableHead className="w-[70px]">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFacturas.map((factura) => {
                      const tratamientosFactura = obtenerTratamientosFactura(factura)
                      return (
                        <TableRow key={factura.id}>
                          <TableCell className="font-medium">#{factura.id}</TableCell>
                          <TableCell>{obtenerPacienteNombre(factura.pacienteId)}</TableCell>
                          <TableCell>{format(new Date(factura.fecha), "dd/MM/yyyy")}</TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {tratamientosFactura.map((item, index) => (
                                <div key={index} className="text-sm">
                                  {item.cantidad}x {item.nombre}
                                </div>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">€{factura.total.toFixed(2)}</TableCell>
                          <TableCell>{getEstadoBadge(factura.estado)}</TableCell>
                          <TableCell>{factura.metodoPago || "-"}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => console.log("Ver detalles", factura.id)}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  Ver Detalles
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleEditFactura(factura)}>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Editar
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDescargarFactura(factura.id)}>
                                  <Download className="w-4 h-4 mr-2" />
                                  Descargar PDF
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>

              {filteredFacturas.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No se encontraron facturas</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? "Intenta con otros términos de búsqueda" : "Comienza creando tu primera factura"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reportes">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ingresos por Mes</CardTitle>
                <CardDescription>Evolución de los ingresos mensuales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Gráfico de Ingresos</h3>
                  <p className="text-muted-foreground">Los reportes gráficos estarán disponibles pronto</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tratamientos Más Facturados</CardTitle>
                <CardDescription>Ranking de tratamientos por ingresos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tratamientos.slice(0, 5).map((tratamiento, index) => (
                    <div key={tratamiento.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{tratamiento.nombre}</div>
                          <div className="text-sm text-muted-foreground">{tratamiento.categoria}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">€{tratamiento.precio}</div>
                        <div className="text-sm text-muted-foreground">por sesión</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
