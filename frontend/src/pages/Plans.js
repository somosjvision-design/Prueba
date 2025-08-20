import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { 
  Upload,
  Search,
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  Layers,
  ZoomIn,
  RotateCw,
  Move,
  Ruler
} from 'lucide-react';

const Plans = () => {
  const [plans] = useState([
    {
      id: 1,
      name: "Planta Baja - Arquitectónico",
      type: "DWG",
      size: "2.5 MB",
      version: "v1.3",
      uploadedAt: "2024-01-20",
      uploadedBy: "Arq. Carlos Rivera",
      status: "Activo",
      description: "Plano arquitectónico de planta baja con distribución completa"
    },
    {
      id: 2,
      name: "Planta Alta - Estructural",
      type: "DWG", 
      size: "3.8 MB",
      version: "v2.1",
      uploadedAt: "2024-01-22",
      uploadedBy: "Ing. María González",
      status: "Revisión",
      description: "Plano estructural de planta alta con detalles de armado"
    }
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Activo':
        return 'bg-green-100 text-green-800';
      case 'Revisión':
        return 'bg-yellow-100 text-yellow-800';
      case 'Obsoleto':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Planos</h1>
          <p className="text-gray-600">Gestiona los planos arquitectónicos y técnicos</p>
        </div>
        
        <Button className="bg-[#232E56] hover:bg-[#1a2142]">
          <Upload className="h-4 w-4 mr-2" />
          Subir Plano
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 mr-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar planos por nombre o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex space-x-2">
              <select className="px-3 py-2 border rounded-lg text-sm">
                <option>Todos los tipos</option>
                <option>Arquitectónico</option>
                <option>Estructural</option>
                <option>Instalaciones</option>
                <option>Detalles</option>
              </select>
              
              <select className="px-3 py-2 border rounded-lg text-sm">
                <option>Todas las versiones</option>
                <option>Activos</option>
                <option>En revisión</option>
                <option>Obsoletos</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Subir Nuevos Planos</CardTitle>
          <CardDescription>
            Sube planos arquitectónicos en formato DWG, PDF o imágenes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-[#00B7FF] transition-colors cursor-pointer">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-700 mb-2">
              Subir Planos Arquitectónicos
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Formatos soportados: DWG, PDF, JPG, PNG (Máx. 50MB por archivo)
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              <Badge variant="outline">DWG</Badge>
              <Badge variant="outline">PDF</Badge>
              <Badge variant="outline">JPG/PNG</Badge>
            </div>
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              Seleccionar Archivos
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plans List */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Planos</CardTitle>
              <CardDescription>
                Todos los planos del proyecto organizados por tipo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {plans.map((plan) => (
                <div 
                  key={plan.id} 
                  className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                    selectedPlan?.id === plan.id ? 'border-[#00B7FF] bg-blue-50' : ''
                  }`}
                  onClick={() => setSelectedPlan(plan)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-50 rounded-lg">
                        <FileText className="h-6 w-6 text-[#00B7FF]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                        <p className="text-sm text-gray-600">{plan.description}</p>
                      </div>
                    </div>
                    
                    <Badge className={getStatusColor(plan.status)}>
                      {plan.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-4">
                      <span>Tipo: {plan.type}</span>
                      <span>Tamaño: {plan.size}</span>
                      <span>Versión: {plan.version}</span>
                    </div>
                    
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-500">
                    Subido el {plan.uploadedAt} por {plan.uploadedBy}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Plan Viewer/Details */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Visor de Planos</CardTitle>
              <CardDescription>
                {selectedPlan ? `Visualizando: ${selectedPlan.name}` : 'Selecciona un plano para visualizar'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedPlan ? (
                <div className="space-y-4">
                  {/* Plan Preview */}
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <FileText className="h-16 w-16 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Vista previa del plano</p>
                      <p className="text-xs text-gray-500">{selectedPlan.name}</p>
                    </div>
                  </div>
                  
                  {/* Viewer Controls */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button size="sm" variant="outline">
                      <ZoomIn className="h-4 w-4 mr-1" />
                      Zoom
                    </Button>
                    <Button size="sm" variant="outline">
                      <Move className="h-4 w-4 mr-1" />
                      Mover
                    </Button>
                    <Button size="sm" variant="outline">
                      <RotateCw className="h-4 w-4 mr-1" />
                      Rotar
                    </Button>
                    <Button size="sm" variant="outline">
                      <Ruler className="h-4 w-4 mr-1" />
                      Medir
                    </Button>
                  </div>
                  
                  {/* Plan Info */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Versión:</span>
                      <span className="font-medium">{selectedPlan.version}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tamaño:</span>
                      <span className="font-medium">{selectedPlan.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subido por:</span>
                      <span className="font-medium">{selectedPlan.uploadedBy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fecha:</span>
                      <span className="font-medium">{selectedPlan.uploadedAt}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Layers className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Selecciona un plano</p>
                    <p className="text-sm text-gray-500">para visualizarlo aquí</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Acciones Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-[#00B7FF] hover:bg-blue-600" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Vista Completa
              </Button>
              <Button className="w-full" variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Descargar Original
              </Button>
              <Button className="w-full" variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Comentar/Marcar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Plans;