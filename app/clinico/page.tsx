"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Stethoscope, Users, FileText, Pill, Calendar } from "lucide-react"
import { Odontograma } from "@/components/clinico/odontograma"
import { EvolucionTratamientos } from "@/components/clinico/evolucion-tratamientos"
import { Prescripciones } from "@/components/clinico/prescripciones"
import { pacientes } from "@/lib/mock-data"

export default function ClinicoPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [pacienteSeleccionado, setPacienteSeleccionado] = useState<string>("")

  const filteredPacientes = pacientes.filter(
    (paciente) =>
      paciente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paciente.apellido.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const pacienteActual = pacientes.find((p) => p.id === pacienteSeleccionado)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Módulo Clínico</h1>
          <p className="text-muted-foreground">Gestión clínica y odontograma digital</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pacientes Activos</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pacientes.filter((p) => p.estado === "activo").length}</div>
            <p className="text-xs text-muted-foreground">En tratamiento</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tratamientos Activos</CardTitle>
            <Stethoscope className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">En progreso</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prescripciones</CardTitle>
            <Pill className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Este mes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Consultas Hoy</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Programadas</p>
          </CardContent>
        </Card>
      </div>

      {/* Selección de Paciente */}
      <Card>
        <CardHeader>
          <CardTitle>Seleccionar Paciente</CardTitle>
          <CardDescription>Elige un paciente para acceder a su información clínica</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar paciente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={pacienteSeleccionado} onValueChange={setPacienteSeleccionado}>
              <SelectTrigger className="w-[300px]">
                <SelectValue placeholder="Seleccionar paciente" />
              </SelectTrigger>
              <SelectContent>
                {filteredPacientes.map((paciente) => (
                  <SelectItem key={paciente.id} value={paciente.id}>
                    {paciente.nombre} {paciente.apellido} - {paciente.telefono}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Contenido Clínico */}
      {pacienteSeleccionado ? (
        <div className="space-y-6">
          {/* Info del Paciente */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                {pacienteActual?.nombre} {pacienteActual?.apellido}
              </CardTitle>
              <CardDescription>
                {pacienteActual?.email} • {pacienteActual?.telefono}
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Tabs del Módulo Clínico */}
          <Tabs defaultValue="odontograma" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="odontograma" className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                Odontograma
              </TabsTrigger>
              <TabsTrigger value="evoluciones" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Evoluciones
              </TabsTrigger>
              <TabsTrigger value="prescripciones" className="flex items-center gap-2">
                <Pill className="w-4 h-4" />
                Prescripciones
              </TabsTrigger>
            </TabsList>

            <TabsContent value="odontograma">
              <Odontograma pacienteId={pacienteSeleccionado} />
            </TabsContent>

            <TabsContent value="evoluciones">
              <EvolucionTratamientos pacienteId={pacienteSeleccionado} />
            </TabsContent>

            <TabsContent value="prescripciones">
              <Prescripciones pacienteId={pacienteSeleccionado} />
            </TabsContent>
          </Tabs>
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Stethoscope className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">Selecciona un Paciente</h3>
            <p className="text-muted-foreground text-center">
              Elige un paciente de la lista para acceder a su odontograma, evoluciones y prescripciones.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
