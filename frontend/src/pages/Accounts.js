import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockUsers, userRoles } from '../data/mock';
import { 
  Plus,
  Search,
  Edit,
  Save,
  Key,
  Shield,
  Eye,
  EyeOff,
  UserX
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';

const Accounts = () => {
  const [accounts, setAccounts] = useState(
    mockUsers.map(user => ({
      ...user,
      password: '••••••••',
      showPassword: false
    }))
  );
  const [roles, setRoles] = useState(userRoles);

  const togglePasswordVisibility = (accountId) => {
    setAccounts(accounts.map(account => 
      account.id === accountId 
        ? { ...account, showPassword: !account.showPassword }
        : account
    ));
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#232E56]">Cuentas y Permisos</h1>
        <p className="text-gray-600">Gestiona las cuentas de usuario y sus permisos en el sistema</p>
      </div>

      <Tabs defaultValue="accounts" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="accounts">Cuentas</TabsTrigger>
          <TabsTrigger value="permissions">Permisos</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="space-y-4">
          {/* Create Account */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Crear Nueva Cuenta</span>
              </CardTitle>
              <CardDescription>
                Registra un nuevo usuario en el sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nombre Completo</label>
                  <Input placeholder="Nombre del usuario" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Correo Electrónico</label>
                  <Input type="email" placeholder="usuario@gestiondpv.com" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Teléfono</label>
                  <Input placeholder="+52 55 1234 5678" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rol</label>
                  <select className="w-full p-2 border rounded-lg">
                    <option value="">Seleccionar rol...</option>
                    {roles.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Contraseña (asignada manualmente)</label>
                <div className="flex space-x-2">
                  <Input type="password" placeholder="Contraseña segura" className="flex-1" />
                  <Button variant="outline">
                    <Key className="h-4 w-4 mr-2" />
                    Generar
                  </Button>
                </div>
              </div>

              <Button className="bg-[#232E56] hover:bg-[#1a2142]">
                <Plus className="h-4 w-4 mr-2" />
                Crear Cuenta
              </Button>
            </CardContent>
          </Card>

          {/* Accounts List */}
          <Card>
            <CardHeader>
              <CardTitle>Cuentas Existentes</CardTitle>
              <CardDescription>
                Lista de todas las cuentas registradas en el sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar cuentas..."
                  className="pl-10"
                />
              </div>
              
              <div className="space-y-3">
                {accounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={account.avatar} alt={account.name} />
                        <AvatarFallback>
                          {account.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div>
                        <h3 className="font-semibold">{account.name}</h3>
                        <p className="text-sm text-gray-600">{account.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <Badge className={getRoleColor(account.role)}>
                        {account.role}
                      </Badge>
                      
                      <div className="flex items-center space-x-2">
                        <Input
                          type={account.showPassword ? "text" : "password"}
                          value={account.showPassword ? "123456" : account.password}
                          readOnly
                          className="w-32 text-xs"
                        />
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => togglePasswordVisibility(account.id)}
                        >
                          {account.showPassword ? 
                            <EyeOff className="h-4 w-4" /> : 
                            <Eye className="h-4 w-4" />
                          }
                        </Button>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-600">
                          {account.active ? 'Activo' : 'Inactivo'}
                        </span>
                        <Switch checked={account.active} />
                      </div>
                      
                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600">
                          <UserX className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          {/* Role Permissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Configuración de Permisos por Rol</span>
              </CardTitle>
              <CardDescription>
                Edita los permisos asignados a cada rol del sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {roles.map((role) => (
                <div key={role.id} className="p-4 border rounded-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{role.name}</h3>
                    <Badge className={getRoleColor(role.name)}>
                      {role.id}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      'dashboard', 'program', 'search', 'modules', 
                      'settings', 'tasks', 'view', 'all'
                    ].map((permission) => (
                      <div key={permission} className="flex items-center space-x-2">
                        <Switch 
                          checked={role.permissions.includes(permission)}
                          id={`${role.id}-${permission}`}
                        />
                        <label 
                          htmlFor={`${role.id}-${permission}`}
                          className="text-sm capitalize cursor-pointer"
                        >
                          {permission}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              <div className="flex justify-end pt-4">
                <Button className="bg-[#232E56] hover:bg-[#1a2142]">
                  <Save className="h-4 w-4 mr-2" />
                  Guardar Cambios
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Individual Permissions */}
          <Card>
            <CardHeader>
              <CardTitle>Permisos Individuales</CardTitle>
              <CardDescription>
                Configura permisos específicos para usuarios individuales
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Usuario</label>
                  <select className="w-full p-2 border rounded-lg">
                    <option>Seleccionar usuario...</option>
                    {accounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Permisos Especiales</label>
                  <div className="flex flex-wrap gap-2">
                    {['Crear Proyectos', 'Eliminar Usuarios', 'Exportar Datos', 'Configuración Avanzada'].map((permission) => (
                      <Badge key={permission} variant="outline" className="cursor-pointer">
                        {permission}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <Button className="bg-[#232E56] hover:bg-[#1a2142]">
                <Save className="h-4 w-4 mr-2" />
                Aplicar Permisos
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Accounts;