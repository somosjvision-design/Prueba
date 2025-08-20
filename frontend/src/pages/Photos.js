import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { mockPhotos } from '../data/mock';
import { 
  Upload,
  Search,
  Download,
  Trash2,
  RotateCcw,
  Grid,
  List,
  Calendar,
  User
} from 'lucide-react';

const Photos = () => {
  const [photos] = useState(mockPhotos);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const handleUpload = () => {
    alert('Funcionalidad de subida de fotos...');
  };

  const handleDownload = () => {
    alert('Descargando reporte de fotos...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Fotos</h1>
          <p className="text-gray-600">Gestiona las imágenes del proyecto</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Reporte PDF
          </Button>
          <Button className="bg-[#232E56] hover:bg-[#1a2142]" onClick={handleUpload}>
            <Upload className="h-4 w-4 mr-2" />
            Subir Fotos
          </Button>
        </div>
      </div>

      {/* Filters and Controls */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar fotos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-80"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-[#00B7FF]' : ''}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-[#00B7FF]' : ''}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Subir Nuevas Fotos</CardTitle>
          <CardDescription>
            Arrastra y suelta las imágenes o haz clic para seleccionarlas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-[#00B7FF] transition-colors cursor-pointer">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-700 mb-2">
              Subir Fotos e Imágenes
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Formatos soportados: JPG, PNG, GIF (Máx. 10MB por archivo)
            </p>
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              Seleccionar Archivos
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Photos Gallery */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <Card key={photo.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative">
                <img
                  src={photo.url}
                  alt={photo.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="outline" className="bg-white/80">
                    <Download className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline" className="bg-white/80 text-red-600">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-medium text-sm mb-2">{photo.name}</h3>
                <p className="text-xs text-gray-600 mb-2">{photo.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{photo.uploadedAt}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="h-3 w-3" />
                    <span>Usuario {photo.uploadedBy}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {photos.map((photo) => (
                <div key={photo.id} className="p-4 flex items-center space-x-4">
                  <img
                    src={photo.url}
                    alt={photo.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium">{photo.name}</h3>
                    <p className="text-sm text-gray-600">{photo.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                      <span>Subido el {photo.uploadedAt}</span>
                      <span>Por Usuario {photo.uploadedBy}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Deleted Photos Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <RotateCcw className="h-5 w-5 text-gray-600" />
            <span>Fotos Eliminadas</span>
          </CardTitle>
          <CardDescription>
            Gestiona y restaura fotos eliminadas recientemente
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Trash2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No hay fotos eliminadas</p>
            <p className="text-sm text-gray-500">
              Las fotos eliminadas aparecerán aquí y podrán ser restauradas
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Photos;