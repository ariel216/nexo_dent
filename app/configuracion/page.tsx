"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings, Building, Bell, Shield, Clock, Mail, Phone, MapPin, Save, Upload } from "lucide-react"

export default function ConfiguracionPage() {
  const [configuracion, setConfiguracion] = useState({
    // Información de la clínica
    nombreClinica: "Clínica Dental Sonrisa",
    direccion: "Calle Principal 123, Madrid",
    telefono: "+34 91 123 4567",
    email: "info@clinicasonrisa.com",
    sitioWeb: "www.clinicasonrisa.com",

    // Horarios
    horarioApertura: "08:00",
    horarioCierre: "20:00",
    diasLaborales: ["lunes", "martes", "miercoles", "jueves", "viernes"],

    // Notificaciones
    recordatoriosCitas: true,
    notificacionesEmail: true,
    notificacionesSMS: false,
    tiempoRecordatorio: "24", // horas

    // Facturación
    iva: "21",
    moneda: "EUR",
    numeracionFacturas: "auto",

    // Sistema
    idioma: "es",
    zonaHoraria: "Europe/Madrid",
    formatoFecha: "dd/MM/yyyy",

    // Seguridad
    sesionExpira: "8", // horas
    intentosLogin: "3",
    backupAutomatico: true,
  })

  const handleSave = () => {
    console.log("Guardando configuración:", configuracion)
    // Aquí se guardaría la configuración
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Configuración del Sistema</h1>
          <p className="text-muted-foreground">Personaliza y configura tu clínica dental</p>
        </div>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Guardar Cambios
        </Button>
      </div>

      <Tabs defaultValue="clinica" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="clinica">Clínica</TabsTrigger>
          <TabsTrigger value="horarios">Horarios</TabsTrigger>
          <TabsTrigger value="notificaciones">Notificaciones</TabsTrigger>
          <TabsTrigger value="facturacion">Facturación</TabsTrigger>
          <TabsTrigger value="sistema">Sistema</TabsTrigger>
        </TabsList>

        <TabsContent value="clinica" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                Información de la Clínica
              </CardTitle>
              <CardDescription>Datos básicos y de contacto de tu clínica</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombreClinica">Nombre de la Clínica</Label>
                  <Input
                    id="nombreClinica"
                    value={configuracion.nombreClinica}
                    onChange={(e) => setConfiguracion({ ...configuracion, nombreClinica: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sitioWeb">Sitio Web</Label>
                  <Input
                    id="sitioWeb"
                    value={configuracion.sitioWeb}
                    onChange={(e) => setConfiguracion({ ...configuracion, sitioWeb: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="direccion">Dirección</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="direccion"
                    className="pl-10"
                    value={configuracion.direccion}
                    onChange={(e) => setConfiguracion({ ...configuracion, direccion: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="telefono"
                      className="pl-10"
                      value={configuracion.telefono}
                      onChange={(e) => setConfiguracion({ ...configuracion, telefono: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="email"
                      className="pl-10"
                      value={configuracion.email}
                      onChange={(e) => setConfiguracion({ ...configuracion, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Logo de la Clínica</Label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                    <Building className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Subir Logo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="horarios" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Horarios de Atención
              </CardTitle>
              <CardDescription>Configura los horarios de funcionamiento de la clínica</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="horarioApertura">Hora de Apertura</Label>
                  <Input
                    id="horarioApertura"
                    type="time"
                    value={configuracion.horarioApertura}
                    onChange={(e) => setConfiguracion({ ...configuracion, horarioApertura: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="horarioCierre">Hora de Cierre</Label>
                  <Input
                    id="horarioCierre"
                    type="time"
                    value={configuracion.horarioCierre}
                    onChange={(e) => setConfiguracion({ ...configuracion, horarioCierre: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Días Laborales</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"].map((dia) => (
                    <div key={dia} className="flex items-center space-x-2">
                      <Switch
                        id={dia}
                        checked={configuracion.diasLaborales.includes(dia)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setConfiguracion({
                              ...configuracion,
                              diasLaborales: [...configuracion.diasLaborales, dia],
                            })
                          } else {
                            setConfiguracion({
                              ...configuracion,
                              diasLaborales: configuracion.diasLaborales.filter((d) => d !== dia),
                            })
                          }
                        }}
                      />
                      <Label htmlFor={dia} className="capitalize">
                        {dia}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notificaciones" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Configuración de Notificaciones
              </CardTitle>
              <CardDescription>Gestiona cómo y cuándo enviar recordatorios y notificaciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Recordatorios de Citas</Label>
                    <p className="text-sm text-muted-foreground">Enviar recordatorios automáticos a los pacientes</p>
                  </div>
                  <Switch
                    checked={configuracion.recordatoriosCitas}
                    onCheckedChange={(checked) => setConfiguracion({ ...configuracion, recordatoriosCitas: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones por Email</Label>
                    <p className="text-sm text-muted-foreground">Recibir notificaciones del sistema por email</p>
                  </div>
                  <Switch
                    checked={configuracion.notificacionesEmail}
                    onCheckedChange={(checked) => setConfiguracion({ ...configuracion, notificacionesEmail: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones por SMS</Label>
                    <p className="text-sm text-muted-foreground">Enviar recordatorios por mensaje de texto</p>
                  </div>
                  <Switch
                    checked={configuracion.notificacionesSMS}
                    onCheckedChange={(checked) => setConfiguracion({ ...configuracion, notificacionesSMS: checked })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tiempoRecordatorio">Tiempo de Recordatorio (horas antes)</Label>
                <Select
                  value={configuracion.tiempoRecordatorio}
                  onValueChange={(value) => setConfiguracion({ ...configuracion, tiempoRecordatorio: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 hora</SelectItem>
                    <SelectItem value="2">2 horas</SelectItem>
                    <SelectItem value="4">4 horas</SelectItem>
                    <SelectItem value="24">24 horas</SelectItem>
                    <SelectItem value="48">48 horas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="facturacion" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuración de Facturación</CardTitle>
              <CardDescription>Parámetros para la emisión de facturas y cobros</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="iva">IVA (%)</Label>
                  <Input
                    id="iva"
                    value={configuracion.iva}
                    onChange={(e) => setConfiguracion({ ...configuracion, iva: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="moneda">Moneda</Label>
                  <Select
                    value={configuracion.moneda}
                    onValueChange={(value) => setConfiguracion({ ...configuracion, moneda: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EUR">Euro (€)</SelectItem>
                      <SelectItem value="USD">Dólar ($)</SelectItem>
                      <SelectItem value="GBP">Libra (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="numeracionFacturas">Numeración de Facturas</Label>
                <Select
                  value={configuracion.numeracionFacturas}
                  onValueChange={(value) => setConfiguracion({ ...configuracion, numeracionFacturas: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Automática</SelectItem>
                    <SelectItem value="manual">Manual</SelectItem>
                    <SelectItem value="anual">Por año</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sistema" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Configuración del Sistema
              </CardTitle>
              <CardDescription>Parámetros generales y de seguridad del sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="idioma">Idioma</Label>
                  <Select
                    value={configuracion.idioma}
                    onValueChange={(value) => setConfiguracion({ ...configuracion, idioma: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zonaHoraria">Zona Horaria</Label>
                  <Select
                    value={configuracion.zonaHoraria}
                    onValueChange={(value) => setConfiguracion({ ...configuracion, zonaHoraria: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Europe/Madrid">Madrid (GMT+1)</SelectItem>
                      <SelectItem value="Europe/London">Londres (GMT+0)</SelectItem>
                      <SelectItem value="America/New_York">Nueva York (GMT-5)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="formatoFecha">Formato de Fecha</Label>
                <Select
                  value={configuracion.formatoFecha}
                  onValueChange={(value) => setConfiguracion({ ...configuracion, formatoFecha: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dd/MM/yyyy">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/dd/yyyy">MM/DD/YYYY</SelectItem>
                    <SelectItem value="yyyy-MM-dd">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h4 className="font-medium flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Seguridad
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sesionExpira">Expiración de Sesión (horas)</Label>
                    <Input
                      id="sesionExpira"
                      value={configuracion.sesionExpira}
                      onChange={(e) => setConfiguracion({ ...configuracion, sesionExpira: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="intentosLogin">Intentos de Login</Label>
                    <Input
                      id="intentosLogin"
                      value={configuracion.intentosLogin}
                      onChange={(e) => setConfiguracion({ ...configuracion, intentosLogin: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Backup Automático</Label>
                    <p className="text-sm text-muted-foreground">Realizar copias de seguridad automáticas</p>
                  </div>
                  <Switch
                    checked={configuracion.backupAutomatico}
                    onCheckedChange={(checked) => setConfiguracion({ ...configuracion, backupAutomatico: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
