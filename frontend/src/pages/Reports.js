import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { mockReports } from '../data/mock';
import { 
  Plus,
  FileText,
  Download,
  Calendar,
  BarChart3,
  TrendingUp,
  Search,
  Filter
} from 'lucide-react';

const Reports = () => {
  const [reports] = useState(mockReports);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Reportes</h1>
          <p className="text-gray-600">Genera y gestiona reportes del proyecto</p>
        </div>
        
        <Button className="bg-[#232E56] hover:bg-[#1a2142]">
          <Plus className="h-4 w-4 mr-2" />
          Crear Reporte
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar reportes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Plantillas de Reportes</CardTitle>
          <CardDescription>
            Selecciona el tipo de reporte que deseas generar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-[#00B7FF] hover:bg-blue-50 transition-colors cursor-pointer group">
              <BarChart3 className="h-8 w-8 text-gray-400 group-hover:text-[#00B7FF] mx-auto mb-3" />
              <h3 className="font-semibold text-center mb-2">Reporte de Avance</h3>
              <p className="text-sm text-gray-600 text-center">
                Progreso físico y financiero del proyecto
              </p>
            </div>
            
            <div className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-[#00B7FF] hover:bg-blue-50 transition-colors cursor-pointer group">
              <TrendingUp className="h-8 w-8 text-gray-400 group-hover:text-[#00B7FF] mx-auto mb-3" />
              <h3 className="font-semibold text-center mb-2">Reporte Financiero</h3>
              <p className="text-sm text-gray-600 text-center">
                Análisis de costos y presupuesto
              </p>
            </div>
            
            <div className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-[#00B7FF] hover:bg-blue-50 transition-colors cursor-pointer group">
              <Calendar className="h-8 w-8 text-gray-400 group-hover:text-[#00B7FF] mx-auto mb-3" />
              <h3 className="font-semibold text-center mb-2">Reporte Semanal</h3>
              <p className="text-sm text-gray-600 text-center">
                Resumen de actividades semanales
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generated Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Reportes Generados</CardTitle>
          <CardDescription>
            Historial de reportes creados
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <FileText className="h-6 w-6 text-[#00B7FF]" />
                </div>
                
                <div>
                  <h3 className="font-semibold">{report.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Tipo: {report.type}</span>
                    <span>•</span>
                    <span>Fecha: {report.date}</span>
                    <span>•</span>
                    <span>Creado por: Usuario {report.createdBy}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{report.summary}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge 
                  className={report.status === 'Completado' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                >
                  {report.status}
                </Badge>
                
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Descargar
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Create Report Form */}
      <Card>
        <CardHeader>
          <CardTitle>Crear Nuevo Reporte</CardTitle>
          <CardDescription>
            Configura los parámetros para generar un nuevo reporte
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Título del Reporte</label>
              <Input placeholder="Ej: Reporte Mensual - Enero 2024" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Tipo de Reporte</label>
              <select className="w-full p-2 border rounded-lg">
                <option value="">Seleccionar tipo...</option>
                <option value="weekly">Semanal</option>
                <option value="monthly">Mensual</option>
                <option value="progress">Avance</option>
                <option value="financial">Financiero</option>
                <option value="custom">Personalizado</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Fecha de Inicio</label>
              <Input type="date" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Fecha de Fin</label>
              <Input type="date" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Secciones a Incluir</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {['Avance Físico', 'Presupuesto', 'Cronograma', 'Recursos', 'Calidad', 'Seguridad'].map((section) => (
                <label key={section} className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked />
                  <span className="text-sm">{section}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2 pt-4">
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              Generar Reporte
            </Button>
            <Button variant="outline">
              Vista Previa
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;