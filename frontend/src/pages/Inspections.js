import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { mockInspections } from '../data/mock';
import { 
  Plus,
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Search,
  Calendar,
  User,
  ClipboardList
} from 'lucide-react';

const Inspections = () => {
  const [inspections] = useState(mockInspections);
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aprobado':
        return 'bg-green-100 text-green-800';
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'Rechazado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Aprobado':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'Pendiente':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'Rechazado':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Shield className="h-5 w-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Inspecciones</h1>
          <p className="text-gray-600">Gestiona las inspecciones de calidad y seguridad</p>
        </div>
        
        <Button className="bg-[#232E56] hover:bg-[#1a2142]">
          <Plus className="h-4 w-4 mr-2" />
          Nueva Inspección
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar inspecciones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">1</span>
            </div>
            <p className="text-sm text-gray-600">Aprobadas</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <span className="text-2xl font-bold text-yellow-600">0</span>
            </div>
            <p className="text-sm text-gray-600">Pendientes</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <XCircle className="h-5 w-5 text-red-600" />
              <span className="text-2xl font-bold text-red-600">0</span>
            </div>
            <p className="text-sm text-gray-600">Rechazadas</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Shield className="h-5 w-5 text-[#00B7FF]" />
              <span className="text-2xl font-bold text-[#00B7FF]">1</span>
            </div>
            <p className="text-sm text-gray-600">Total</p>
          </CardContent>
        </Card>
      </div>

      {/* Create Inspection Form */}
      <Card>
        <CardHeader>
          <CardTitle>Crear Nueva Inspección</CardTitle>
          <CardDescription>
            Programa una nueva inspección de calidad o seguridad
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Título de la Inspección</label>
              <Input placeholder="Ej: Inspección de seguridad - Área de trabajo" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Fecha de Inspección</label>
              <Input type="date" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Inspector Asignado</label>
              <Input placeholder="Nombre del inspector" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Tipo de Inspección</label>
              <select className="w-full p-2 border rounded-lg">
                <option value="">Seleccionar tipo...</option>
                <option value="safety">Seguridad</option>
                <option value="quality">Calidad</option>
                <option value="progress">Avance</option>
                <option value="materials">Materiales</option>
                <option value="environmental">Ambiental</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Área/Zona a Inspeccionar</label>
            <Input placeholder="Descripción del área específica" />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Aspectos a Evaluar</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                'Uso de EPP', 'Señalización', 'Orden y limpieza', 
                'Estructuras', 'Instalaciones', 'Materiales',
                'Procedimientos', 'Documentación', 'Capacitación'
              ].map((aspect) => (
                <label key={aspect} className="flex items-center space-x-2">
                  <input type="checkbox" />
                  <span className="text-sm">{aspect}</span>
                </label>
              ))}
            </div>
          </div>

          <Button className="bg-[#232E56] hover:bg-[#1a2142]">
            <Plus className="h-4 w-4 mr-2" />
            Crear Inspección
          </Button>
        </CardContent>
      </Card>

      {/* Inspections List */}
      <Card>
        <CardHeader>
          <CardTitle>Inspecciones Realizadas</CardTitle>
          <CardDescription>
            Historial de inspecciones completadas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {inspections.map((inspection) => (
            <div key={inspection.id} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {getStatusIcon(inspection.status)}
                    <h3 className="text-lg font-semibold">{inspection.title}</h3>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{inspection.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{inspection.inspector}</span>
                    </div>
                  </div>
                </div>
                
                <Badge className={getStatusColor(inspection.status)}>
                  {inspection.status}
                </Badge>
              </div>

              {/* Findings */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                  <ClipboardList className="h-4 w-4" />
                  <span>Hallazgos:</span>
                </h4>
                <div className="pl-6 space-y-1">
                  {inspection.findings.map((finding, index) => (
                    <div key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{finding}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t">
                <div className="text-sm text-gray-500">
                  Proyecto: Proyecto Residencial Las Palmas
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    Ver Detalles
                  </Button>
                  <Button size="sm" variant="outline">
                    Generar Reporte
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Inspections;