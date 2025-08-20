import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { mockDocuments } from '../data/mock';
import { 
  Upload,
  Search,
  Download,
  FileText,
  File,
  Image,
  Video,
  Folder,
  Trash2,
  Eye,
  Share2
} from 'lucide-react';

const Documents = () => {
  const [documents] = useState(mockDocuments);
  const [searchTerm, setSearchTerm] = useState('');

  const getFileIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'pdf':
        return <FileText className="h-6 w-6 text-red-500" />;
      case 'dwg':
        return <File className="h-6 w-6 text-blue-500" />;
      case 'jpg':
      case 'png':
      case 'gif':
        return <Image className="h-6 w-6 text-green-500" />;
      case 'mp4':
      case 'avi':
        return <Video className="h-6 w-6 text-purple-500" />;
      default:
        return <File className="h-6 w-6 text-gray-500" />;
    }
  };

  const getFileTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'pdf':
        return 'bg-red-100 text-red-800';
      case 'dwg':
        return 'bg-blue-100 text-blue-800';
      case 'jpg':
      case 'png':
      case 'gif':
        return 'bg-green-100 text-green-800';
      case 'mp4':
      case 'avi':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Documentos</h1>
          <p className="text-gray-600">Gestiona todos los documentos del proyecto</p>
        </div>
        
        <Button className="bg-[#232E56] hover:bg-[#1a2142]">
          <Upload className="h-4 w-4 mr-2" />
          Subir Documento
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="relative flex-1 mr-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar documentos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex space-x-2">
              <select className="px-3 py-2 border rounded-lg text-sm">
                <option>Todos los tipos</option>
                <option>PDF</option>
                <option>DWG</option>
                <option>Imágenes</option>
                <option>Videos</option>
              </select>
              
              <select className="px-3 py-2 border rounded-lg text-sm">
                <option>Fecha reciente</option>
                <option>Fecha antigua</option>
                <option>Nombre A-Z</option>
                <option>Nombre Z-A</option>
                <option>Tamaño</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Subir Nuevos Documentos</CardTitle>
          <CardDescription>
            Documentos, planos arquitectónicos, imágenes, videos y archivos DWG
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-[#00B7FF] transition-colors cursor-pointer">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-700 mb-2">
              Subir Documentos y Archivos
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Formatos soportados: PDF, DWG, JPG, PNG, MP4, AVI (Máx. 50MB por archivo)
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              <Badge variant="outline">PDF</Badge>
              <Badge variant="outline">DWG</Badge>
              <Badge variant="outline">JPG/PNG</Badge>
              <Badge variant="outline">MP4/AVI</Badge>
            </div>
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              Seleccionar Archivos
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Document Categories */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-4 text-center">
            <Folder className="h-8 w-8 text-[#00B7FF] mx-auto mb-2" />
            <h3 className="font-semibold">Planos Arquitectónicos</h3>
            <p className="text-sm text-gray-600">DWG, PDF</p>
            <Badge variant="secondary" className="mt-2">2 archivos</Badge>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-4 text-center">
            <FileText className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <h3 className="font-semibold">Especificaciones</h3>
            <p className="text-sm text-gray-600">PDF, DOC</p>
            <Badge variant="secondary" className="mt-2">5 archivos</Badge>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-4 text-center">
            <Image className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <h3 className="font-semibold">Imágenes</h3>
            <p className="text-sm text-gray-600">JPG, PNG, GIF</p>
            <Badge variant="secondary" className="mt-2">12 archivos</Badge>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-4 text-center">
            <Video className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <h3 className="font-semibold">Videos</h3>
            <p className="text-sm text-gray-600">MP4, AVI</p>
            <Badge variant="secondary" className="mt-2">3 archivos</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Documentos Recientes</CardTitle>
          <CardDescription>
            Lista de documentos subidos recientemente
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {documents.map((document) => (
            <div key={document.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-gray-50 rounded-lg">
                  {getFileIcon(document.type)}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{document.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <Badge className={getFileTypeColor(document.type)}>
                      {document.type.toUpperCase()}
                    </Badge>
                    <span>{document.size}</span>
                    <span>Subido el {document.uploadedAt}</span>
                    <span>Por Usuario {document.uploadedBy}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="text-red-600">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* File Management */}
      <Card>
        <CardHeader>
          <CardTitle>Gestión de Archivos</CardTitle>
          <CardDescription>
            Herramientas de organización y mantenimiento
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
              <Folder className="h-6 w-6" />
              <span>Crear Carpeta</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
              <Download className="h-6 w-6" />
              <span>Descargar Todo</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
              <Trash2 className="h-6 w-6" />
              <span>Limpiar Archivos</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Documents;