"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, FileText, CreditCard, User, Phone, Mail, MapPin } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

// Datos simulados del paciente
const pacienteActual = {
  id: 1,
  nombre: "María González",
  email: "maria.gonzalez@email.com",
  telefono: "+34 666 123 456",
  direccion: "Calle Mayor 123, Madrid",
  fechaNacimiento: "1985-03-15",
}

const citasPaciente = [
  {
    id: 1,
    fecha: "2024-01-15",
    hora: "10:00",
    odontologo: "Dr. García",
    tratamiento: "Limpieza dental",
    estado: "completada",
    sillon: "Sillón 1",
  },
  {
    id: 2,
    fecha: "2024-01-28",
    hora: "15:30",
    odontologo: "Dra. López",
    tratamiento: "Revisión",
    estado: "confirmada",
    sillon: "Sillón 2",
  },
]

const facturasPaciente = [
  {
    id: "F-2024-001",
    fecha: "2024-01-15",
    tratamiento: "Limpieza dental",
    importe: 80,
    estado: "pagada",
  },
  {
    id: "F-2024-002",
    fecha: "2024-01-28",
    tratamiento: "Revisión",
    importe: 50,
    estado: "pendiente",
  },
]

export default function PortalPacientePage() {
  const [nuevaCita, setNuevaCita] = useState({
    fecha: "",
    hora: "",
    tratamiento: "",
    observaciones: "",
  })

  const handleSolicitarCita = () => {
    console.log("Solicitar cita:", nuevaCita)
    // Aquí iría la lógica para solicitar la cita
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Portal del Paciente</h1>
          <p className="text-muted-foreground">Bienvenido/a, {pacienteActual.nombre}</p>
        </div>
        <Button variant="outline">
          <User className="mr-2 h-4 w-4" />
          Mi Perfil
        </Button>
      </div>

      <Tabs defaultValue="citas" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="citas">Mis Citas</TabsTrigger>
          <TabsTrigger value="solicitar">Solicitar Cita</TabsTrigger>
          <TabsTrigger value="historial">Historial</TabsTrigger>
          <TabsTrigger value="facturas">Facturas</TabsTrigger>
        </TabsList>

        <TabsContent value="citas" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Mis Citas</CardTitle>
              <CardDescription>Próximas citas y historial de consultas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {citasPaciente.map((cita) => (
                  <div key={cita.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center">
                        <Calendar className="h-5 w-5 text-primary mb-1" />
                        <span className="text-sm font-medium">{cita.fecha}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Clock className="h-5 w-5 text-primary mb-1" />
                        <span className="text-sm font-medium">{cita.hora}</span>
                      </div>
                      <div>
                        <p className="font-medium">{cita.tratamiento}</p>
                        <p className="text-sm text-muted-foreground">
                          {cita.odontologo} - {cita.sillon}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={cita.estado === "completada" ? "default" : "secondary"}>{cita.estado}</Badge>
                      {cita.estado === "confirmada" && (
                        <Button size="sm" variant="outline">
                          Cancelar
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="solicitar" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Solicitar Nueva Cita</CardTitle>
              <CardDescription>Complete el formulario para solicitar una cita</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fecha">Fecha preferida</Label>
                  <Input
                    id="fecha"
                    type="date"
                    value={nuevaCita.fecha}
                    onChange={(e) => setNuevaCita({ ...nuevaCita, fecha: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hora">Hora preferida</Label>
                  <Select value={nuevaCita.hora} onValueChange={(value) => setNuevaCita({ ...nuevaCita, hora: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar hora" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00</SelectItem>
                      <SelectItem value="10:00">10:00</SelectItem>
                      <SelectItem value="11:00">11:00</SelectItem>
                      <SelectItem value="15:00">15:00</SelectItem>
                      <SelectItem value="16:00">16:00</SelectItem>
                      <SelectItem value="17:00">17:00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tratamiento">Tipo de consulta</Label>
                <Select
                  value={nuevaCita.tratamiento}
                  onValueChange={(value) => setNuevaCita({ ...nuevaCita, tratamiento: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tipo de consulta" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="revision">Revisión general</SelectItem>
                    <SelectItem value="limpieza">Limpieza dental</SelectItem>
                    <SelectItem value="dolor">Dolor dental</SelectItem>
                    <SelectItem value="urgencia">Urgencia</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones">Observaciones</Label>
                <Textarea
                  id="observaciones"
                  placeholder="Describa brevemente el motivo de la consulta..."
                  value={nuevaCita.observaciones}
                  onChange={(e) => setNuevaCita({ ...nuevaCita, observaciones: e.target.value })}
                />
              </div>

              <Button onClick={handleSolicitarCita} className="w-full">
                Solicitar Cita
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="historial" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Historial Clínico</CardTitle>
              <CardDescription>Resumen de sus tratamientos y evolución</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Limpieza dental</h4>
                    <span className="text-sm text-muted-foreground">15/01/2024</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Limpieza completa realizada. Estado dental bueno. Se recomienda continuar con higiene regular.
                  </p>
                  <p className="text-sm font-medium mt-2">Dr. García</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Revisión general</h4>
                    <span className="text-sm text-muted-foreground">02/12/2023</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Revisión anual. Se detecta pequeña caries en molar superior derecho. Programar tratamiento.
                  </p>
                  <p className="text-sm font-medium mt-2">Dra. López</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="facturas" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Mis Facturas</CardTitle>
              <CardDescription>Historial de pagos y facturas pendientes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {facturasPaciente.map((factura) => (
                  <div key={factura.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <FileText className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">{factura.id}</p>
                        <p className="text-sm text-muted-foreground">{factura.tratamiento}</p>
                        <p className="text-sm text-muted-foreground">{factura.fecha}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">€{factura.importe}</p>
                        <Badge variant={factura.estado === "pagada" ? "default" : "destructive"}>
                          {factura.estado}
                        </Badge>
                      </div>
                      {factura.estado === "pendiente" && (
                        <Button size="sm">
                          <CreditCard className="mr-2 h-4 w-4" />
                          Pagar
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Información de contacto */}
      <Card>
        <CardHeader>
          <CardTitle>Información de Contacto</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span className="text-sm">+34 91 123 45 67</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <span className="text-sm">info@clinicadental.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm">Calle Salud 123, Madrid</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm">Lun-Vie: 9:00-20:00</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
