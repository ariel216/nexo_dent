"use client"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Edit, Phone, Mail, MapPin, Calendar, Shield, User, FileText } from "lucide-react"
import { HistorialClinicoComponent } from "@/components/pacientes/historial-clinico"
import { pacientes } from "@/lib/mock-data"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import Link from "next/link"

export default function PacienteDetailPage() {
  const params = useParams()
  const pacienteId = params.id as string
  const paciente = pacientes.find((p) => p.id === pacienteId)

  if (!paciente) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Paciente no encontrado</h2>
          <p className="text-muted-foreground mb-4">El paciente que buscas no existe o ha sido eliminado.</p>
          <Button asChild>
            <Link href="/pacientes">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a Pacientes
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  const calcularEdad = (fechaNacimiento: string) => {
    const hoy = new Date()
    const nacimiento = new Date(fechaNacimiento)
    let edad = hoy.getFullYear() - nacimiento.getFullYear()
    const mes = hoy.getMonth() - nacimiento.getMonth()
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--
    }
    return edad
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/pacientes">
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {paciente.nombre} {paciente.apellido}
            </h1>
            <p className="text-muted-foreground">Información completa del paciente</p>
          </div>
        </div>
        <Button>
          <Edit className="w-4 h-4 mr-2" />
          Editar Paciente
        </Button>
      </div>

      {/* Patient Info Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">
                  {paciente.nombre} {paciente.apellido}
                </CardTitle>
                <CardDescription className="text-base">
                  {calcularEdad(paciente.fechaNacimiento)} años • Paciente desde{" "}
                  {format(new Date(paciente.fechaRegistro), "MMMM yyyy", { locale: es })}
                </CardDescription>
              </div>
            </div>
            <Badge variant={paciente.estado === "activo" ? "default" : "secondary"} className="text-sm">
              {paciente.estado}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Información de Contacto */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Contacto
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{paciente.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{paciente.telefono}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <span>{paciente.direccion}</span>
                </div>
              </div>
            </div>

            {/* Información Personal */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Información Personal
              </h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-muted-foreground">Fecha de Nacimiento:</span>
                  <br />
                  <span>{format(new Date(paciente.fechaNacimiento), "PPP", { locale: es })}</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Edad:</span>
                  <br />
                  <span>{calcularEdad(paciente.fechaNacimiento)} años</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Fecha de Registro:</span>
                  <br />
                  <span>{format(new Date(paciente.fechaRegistro), "PPP", { locale: es })}</span>
                </div>
              </div>
            </div>

            {/* Información del Seguro */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Seguro Médico
              </h3>
              <div className="space-y-3">
                {paciente.seguroMedico ? (
                  <>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Compañía:</span>
                      <br />
                      <span className="font-medium">{paciente.seguroMedico}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Número de Póliza:</span>
                      <br />
                      <span className="font-mono">{paciente.numeroSeguro}</span>
                    </div>
                  </>
                ) : (
                  <div className="text-sm text-muted-foreground">Sin seguro médico registrado</div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="historial" className="space-y-4">
        <TabsList>
          <TabsTrigger value="historial" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Historial Clínico
          </TabsTrigger>
          <TabsTrigger value="citas" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Citas
          </TabsTrigger>
          <TabsTrigger value="facturacion" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Facturación
          </TabsTrigger>
        </TabsList>

        <TabsContent value="historial">
          <HistorialClinicoComponent pacienteId={pacienteId} />
        </TabsContent>

        <TabsContent value="citas">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Citas</CardTitle>
              <CardDescription>Todas las citas programadas y completadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Próximamente</h3>
                <p className="text-muted-foreground">El historial de citas estará disponible pronto</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="facturacion">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Facturación</CardTitle>
              <CardDescription>Facturas y pagos del paciente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Próximamente</h3>
                <p className="text-muted-foreground">El historial de facturación estará disponible pronto</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
