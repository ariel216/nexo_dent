"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Calendar, CreditCard, TrendingUp, Clock, AlertTriangle, CheckCircle, Activity } from "lucide-react"
import { pacientes, citas, facturas, insumos } from "@/lib/mock-data"

export default function Dashboard() {
  const citasHoy = citas.filter((cita) => cita.fecha === "2024-09-25")
  const facturasPendientes = facturas.filter((f) => f.estado === "pendiente")
  const insumosAgotandose = insumos.filter((i) => i.stock <= i.stockMinimo)

  const stats = [
    {
      title: "Total Pacientes",
      value: pacientes.length.toString(),
      description: "Pacientes activos",
      icon: Users,
      trend: "+12%",
      color: "text-blue-600",
    },
    {
      title: "Citas Hoy",
      value: citasHoy.length.toString(),
      description: "Programadas para hoy",
      icon: Calendar,
      trend: "+5%",
      color: "text-green-600",
    },
    {
      title: "Ingresos del Mes",
      value: "€2,450",
      description: "Facturación mensual",
      icon: CreditCard,
      trend: "+18%",
      color: "text-purple-600",
    },
    {
      title: "Tasa de Ocupación",
      value: "85%",
      description: "Agenda ocupada",
      icon: TrendingUp,
      trend: "+3%",
      color: "text-orange-600",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Resumen general de la clínica odontológica</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                  <Badge variant="secondary" className="text-xs">
                    {stat.trend}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Citas de Hoy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Citas de Hoy
            </CardTitle>
            <CardDescription>{citasHoy.length} citas programadas para hoy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {citasHoy.map((cita) => {
              const paciente = pacientes.find((p) => p.id === cita.pacienteId)
              return (
                <div key={cita.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">
                      {paciente?.nombre} {paciente?.apellido}
                    </p>
                    <p className="text-sm text-muted-foreground">{cita.motivo}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{cita.hora}</p>
                    <Badge variant={cita.estado === "confirmada" ? "default" : "secondary"} className="text-xs">
                      {cita.estado}
                    </Badge>
                  </div>
                </div>
              )
            })}
            <Button variant="outline" className="w-full bg-transparent">
              Ver todas las citas
            </Button>
          </CardContent>
        </Card>

        {/* Alertas y Notificaciones */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Alertas y Notificaciones
            </CardTitle>
            <CardDescription>Elementos que requieren atención</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Facturas Pendientes */}
            {facturasPendientes.length > 0 && (
              <div className="flex items-center gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{facturasPendientes.length} facturas pendientes</p>
                  <p className="text-xs text-muted-foreground">Requieren seguimiento de pago</p>
                </div>
              </div>
            )}

            {/* Stock Bajo */}
            {insumosAgotandose.length > 0 && (
              <div className="flex items-center gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {insumosAgotandose.length} insumos con stock bajo
                  </p>
                  <p className="text-xs text-muted-foreground">Necesitan reposición urgente</p>
                </div>
              </div>
            )}

            {/* Todo OK */}
            {facturasPendientes.length === 0 && insumosAgotandose.length === 0 && (
              <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Todo en orden</p>
                  <p className="text-xs text-muted-foreground">No hay alertas pendientes</p>
                </div>
              </div>
            )}

            <Button variant="outline" className="w-full bg-transparent">
              Ver todas las notificaciones
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
