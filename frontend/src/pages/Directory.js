import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Switch } from '../components/ui/switch';
import { mockUsers } from '../data/mock';
import { 
  Plus,
  Search,
  Edit,
  UserX,
  UserCheck,
  Mail,
  Phone,
  Shield
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';

const Directory = () => {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');

  const getRoleColor = (role) => {
    switch (role) {
      case 'Owner':
        return 'bg-purple-100 text-purple-800';
      case 'Administrator':
        return 'bg-blue-100 text-blue-800';
      case 'Editor':
        return 'bg-green-100 text-green-800';
      case 'Worker':
        return 'bg-yellow-100 text-yellow-800';
      case 'Viewer':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const toggleUserStatus = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, active: !user.active } : user
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Directorio</h1>
          <p className="text-gray-600">Gestiona los usuarios del proyecto</p>
        </div>
        
        <Button className="bg-[#232E56] hover:bg-[#1a2142]">
          <Plus className="h-4 w-4 mr-2" />
          Agregar Usuario
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar usuarios por nombre, email o rol..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <Card>
        <CardHeader>
          <CardTitle>Usuarios del Proyecto</CardTitle>
          <CardDescription>
            Lista de todos los usuarios con acceso al proyecto
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div>
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Mail className="h-4 w-4" />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Phone className="h-4 w-4" />
                      <span>{user.phone}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Badge className={getRoleColor(user.role)}>
                  <Shield className="h-3 w-3 mr-1" />
                  {user.role}
                </Badge>
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
                    {user.active ? 'Activo' : 'Inactivo'}
                  </span>
                  <Switch
                    checked={user.active}
                    onCheckedChange={() => toggleUserStatus(user.id)}
                  />
                </div>
                
                <Button size="sm" variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Editar
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* User Management Form */}
      <Card>
        <CardHeader>
          <CardTitle>Editar Rol y Puesto</CardTitle>
          <CardDescription>
            Modifica los permisos y rol de un usuario en el proyecto
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Usuario</label>
              <select className="w-full p-2 border rounded-lg">
                <option>Seleccionar usuario...</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Nuevo Rol</label>
              <select className="w-full p-2 border rounded-lg">
                <option value="Owner">Dueño</option>
                <option value="Administrator">Administrador</option>
                <option value="Editor">Editor/Colaborador</option>
                <option value="Worker">Usuario/Trabajador</option>
                <option value="Viewer">Visualizador</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Puesto</label>
            <Input placeholder="Ej: Supervisor de Obra, Ingeniero Civil, etc." />
          </div>

          <div className="flex items-center space-x-2 pt-4">
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              Guardar Cambios
            </Button>
            <Button variant="outline">
              Cancelar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Role Information */}
      <Card>
        <CardHeader>
          <CardTitle>Información de Roles</CardTitle>
          <CardDescription>
            Descripción de permisos por cada rol del sistema
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">Dueño</h4>
              <p className="text-sm text-gray-600">
                Acceso completo: Inicio, Escritorio, Programa, Buscar, Módulos, Configuración
              </p>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Administrador</h4>
              <p className="text-sm text-gray-600">
                Acceso a: Escritorio, Programa, Buscar, Módulos (sin configuración)
              </p>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Editor/Colaborador</h4>
              <p className="text-sm text-gray-600">
                Acceso a: Módulos, Programa. Puede crear y editar tareas
              </p>
            </div>
            
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">Usuario/Trabajador</h4>
              <p className="text-sm text-gray-600">
                Acceso limitado para ver y completar tareas asignadas
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Directory;