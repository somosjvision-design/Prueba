import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  Upload,
  Box,
  RotateCw,
  Move,
  ZoomIn,
  Camera,
  Scissors,
  Ruler,
  Layers,
  Settings,
  Maximize,
  Search,
  Eye,
  Navigation
} from 'lucide-react';

const BIM = () => {
  const [models] = useState([
    {
      id: 1,
      name: "Modelo Principal - Residencial Las Palmas",
      size: "45.2 MB",
      uploadedAt: "2024-01-20",
      uploadedBy: "Arq. Carlos Rivera",
      status: "Activo",
      elements: 2847,
      version: "v2.1"
    },
    {
      id: 2,
      name: "Modelo Estructural - Torre A",
      size: "32.8 MB", 
      uploadedAt: "2024-01-18",
      uploadedBy: "Ing. María González",
      status: "Revisión",
      elements: 1952,
      version: "v1.8"
    }
  ]);
  
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [viewerMode, setViewerMode] = useState('orbit');

  const toolbarButtons = [
    { id: 'orbit', icon: RotateCw, label: 'Orbit', description: 'Rotar alrededor del modelo' },
    { id: 'pan', icon: Move, label: 'Pan', description: 'Desplazar vista horizontal/vertical' },
    { id: 'zoom', icon: ZoomIn, label: 'Zoom', description: 'Acercar o alejar la vista' },
    { id: 'firstPerson', icon: Navigation, label: 'First Person', description: 'Recorrer en primera persona' },
    { id: 'camera', icon: Camera, label: 'Camera', description: 'Configuración de cámara' },
    { id: 'section', icon: Scissors, label: 'Section Analysis', description: 'Cortes del modelo' },
    { id: 'measure', icon: Ruler, label: 'Measure', description: 'Medir distancias' },
    { id: 'explode', icon: Layers, label: 'Explode', description: 'Separar elementos' },
    { id: 'browser', icon: Search, label: 'Model Browser', description: 'Navegador de elementos' },
    { id: 'properties', icon: Eye, label: 'Properties', description: 'Propiedades de elementos' },
    { id: 'settings', icon: Settings, label: 'Settings', description: 'Configuración del visor' },
    { id: 'fullscreen', icon: Maximize, label: 'Full Screen', description: 'Pantalla completa' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">BIM</h1>
          <p className="text-gray-600">Visualizador de modelos BIM en 3D</p>
        </div>
        
        <Button className="bg-[#232E56] hover:bg-[#1a2142]">
          <Upload className="h-4 w-4 mr-2" />
          Subir Modelo BIM
        </Button>
      </div>

      {/* Model Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Modelos BIM Disponibles</CardTitle>
          <CardDescription>
            Selecciona un modelo para visualizar en el visor 3D
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {models.map((model) => (
              <div 
                key={model.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                  selectedModel?.id === model.id ? 'border-[#00B7FF] bg-blue-50' : ''
                }`}
                onClick={() => setSelectedModel(model)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <Box className="h-8 w-8 text-[#00B7FF]" />
                    <div>
                      <h3 className="font-semibold">{model.name}</h3>
                      <p className="text-sm text-gray-600">{model.elements} elementos</p>
                    </div>
                  </div>
                  <Badge className={model.status === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                    {model.status}
                  </Badge>
                </div>
                
                <div className="text-xs text-gray-500 space-y-1">
                  <div className="flex justify-between">
                    <span>Tamaño: {model.size}</span>
                    <span>Versión: {model.version}</span>
                  </div>
                  <div>Subido el {model.uploadedAt} por {model.uploadedBy}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* BIM Viewer */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Box className="h-5 w-5 text-[#00B7FF]" />
            <span>Visualizador BIM 3D</span>
          </CardTitle>
          <CardDescription>
            {selectedModel ? `Visualizando: ${selectedModel.name}` : 'Selecciona un modelo para visualizar'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Toolbar */}
          <div className="mb-4 p-2 bg-gray-50 rounded-lg">
            <div className="flex flex-wrap gap-1">
              {toolbarButtons.map((button) => {
                const Icon = button.icon;
                return (
                  <Button
                    key={button.id}
                    size="sm"
                    variant={viewerMode === button.id ? "default" : "outline"}
                    className={`${viewerMode === button.id ? 'bg-[#00B7FF] hover:bg-blue-600' : ''}`}
                    onClick={() => setViewerMode(button.id)}
                    title={button.description}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="ml-1 hidden sm:inline">{button.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Viewer Area */}
          <div className="aspect-video bg-gray-900 rounded-lg relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Box className="h-24 w-24 mx-auto mb-4 opacity-50" />
                <p className="text-xl font-semibold mb-2">Visor BIM 3D</p>
                <p className="text-gray-300 mb-4">
                  {selectedModel ? selectedModel.name : 'Selecciona un modelo para comenzar'}
                </p>
                <div className="text-sm text-gray-400">
                  Herramienta activa: <span className="text-[#00B7FF]">{toolbarButtons.find(b => b.id === viewerMode)?.label}</span>
                </div>
              </div>
            </div>

            {/* Viewer Controls Overlay */}
            <div className="absolute top-4 right-4 space-y-2">
              <div className="bg-black/50 text-white p-2 rounded text-xs">
                <div>Elementos: {selectedModel?.elements || 0}</div>
                <div>Versión: {selectedModel?.version || 'N/A'}</div>
              </div>
            </div>
          </div>

          {/* Active Tool Info */}
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="p-1 bg-[#00B7FF] rounded">
                {React.createElement(toolbarButtons.find(b => b.id === viewerMode)?.icon || Box, { 
                  className: "h-4 w-4 text-white" 
                })}
              </div>
              <div>
                <span className="font-medium text-[#232E56]">
                  {toolbarButtons.find(b => b.id === viewerMode)?.label}
                </span>
                <p className="text-sm text-gray-600">
                  {toolbarButtons.find(b => b.id === viewerMode)?.description}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Information */}
      {selectedModel && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Información del Modelo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Nombre:</span>
                <span className="font-medium">{selectedModel.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Elementos:</span>
                <span className="font-medium">{selectedModel.elements}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tamaño:</span>
                <span className="font-medium">{selectedModel.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Versión:</span>
                <span className="font-medium">{selectedModel.version}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Subido por:</span>
                <span className="font-medium">{selectedModel.uploadedBy}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fecha:</span>
                <span className="font-medium">{selectedModel.uploadedAt}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Herramientas de Análisis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-[#00B7FF] hover:bg-blue-600" size="sm">
                <Scissors className="h-4 w-4 mr-2" />
                Crear Sección
              </Button>
              <Button className="w-full" variant="outline" size="sm">
                <Ruler className="h-4 w-4 mr-2" />
                Medir Distancia
              </Button>
              <Button className="w-full" variant="outline" size="sm">
                <Layers className="h-4 w-4 mr-2" />
                Explotar Modelo
              </Button>
              <Button className="w-full" variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Ver Propiedades
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Subir Nuevos Modelos BIM</CardTitle>
          <CardDescription>
            Sube modelos BIM en formatos IFC, RVT o similares
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-[#00B7FF] transition-colors cursor-pointer">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-700 mb-2">
              Subir Modelos BIM
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Formatos soportados: IFC, RVT, 3DS, OBJ (Máx. 200MB por archivo)
            </p>
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              Seleccionar Archivos
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BIM;