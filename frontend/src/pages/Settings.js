import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Switch } from '../components/ui/switch';
import { useAuth } from '../contexts/AuthContext';
import { 
  Settings as SettingsIcon,
  User,
  Shield,
  Bell,
  Palette,
  Globe,
  Save,
  Upload,
  Key,
  Download,
  Trash2,
  HelpCircle
} from 'lucide-react';

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#232E56]">Configuración</h1>
        <p className="text-gray-600">Configura tu cuenta y preferencias del sistema</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="security">Seguridad</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
          <TabsTrigger value="appearance">Apariencia</TabsTrigger>
          <TabsTrigger value="advanced">Avanzado</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          {/* Profile Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Información del Perfil</span>
              </CardTitle>
              <CardDescription>
                Actualiza tu información personal y datos de contacto
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={user?.avatar} alt={user?.name} />
                  <AvatarFallback className="text-lg">
                    {user?.name?.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button size="sm" className="mb-2">
                    <Upload className="h-4 w-4 mr-2" />
                    Cambiar Foto
                  </Button>
                  <p className="text-sm text-gray-500">
                    JPG, GIF o PNG. Máximo 1MB.
                  </p>
                </div>
              </div>

              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nombre Completo</label>
                  <Input defaultValue={user?.name} />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Correo Electrónico</label>
                  <Input type="email" defaultValue={user?.email} />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Teléfono</label>
                  <Input defaultValue={user?.phone} />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Puesto</label>
                  <Input placeholder="Ej: Ingeniero Civil" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Biografía</label>
                <textarea 
                  className="w-full p-2 border rounded-lg" 
                  rows="3"
                  placeholder="Describe tu experiencia y especialidades..."
                />
              </div>

              <Button className="bg-[#232E56] hover:bg-[#1a2142]">
                <Save className="h-4 w-4 mr-2" />
                Guardar Cambios
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Seguridad de la Cuenta</span>
              </CardTitle>
              <CardDescription>
                Gestiona tu contraseña y configuración de seguridad
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Password Change */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Cambiar Contraseña</h3>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contraseña Actual</label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nueva Contraseña</label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Confirmar Nueva Contraseña</label>
                  <Input type="password" />
                </div>
                <Button className="bg-[#232E56] hover:bg-[#1a2142]">
                  <Key className="h-4 w-4 mr-2" />
                  Cambiar Contraseña
                </Button>
              </div>

              {/* Two-Factor Authentication */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold">Autenticación de Dos Factores</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Habilitar 2FA</p>
                    <p className="text-sm text-gray-600">
                      Agrega una capa extra de seguridad a tu cuenta
                    </p>
                  </div>
                  <Switch />
                </div>
              </div>

              {/* Sessions */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold">Sesiones Activas</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Navegador actual</p>
                      <p className="text-sm text-gray-600">Chrome en Windows • México</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Actual</Badge>
                  </div>
                </div>
                <Button variant="outline" className="text-red-600">
                  Cerrar todas las sesiones
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Configuración de Notificaciones</span>
              </CardTitle>
              <CardDescription>
                Personaliza cómo y cuándo recibes notificaciones
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {[
                  { id: 'tasks', label: 'Nuevas tareas asignadas', description: 'Cuando se te asigne una nueva tarea' },
                  { id: 'meetings', label: 'Reuniones programadas', description: 'Recordatorios de reuniones próximas' },
                  { id: 'reports', label: 'Reportes completados', description: 'Cuando se genere un nuevo reporte' },
                  { id: 'mentions', label: 'Menciones', description: 'Cuando alguien te mencione en comentarios' },
                  { id: 'deadlines', label: 'Fechas límite', description: 'Recordatorios de tareas próximas a vencer' }
                ].map((notification) => (
                  <div key={notification.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{notification.label}</p>
                      <p className="text-sm text-gray-600">{notification.description}</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette className="h-5 w-5" />
                <span>Apariencia</span>
              </CardTitle>
              <CardDescription>
                Personaliza la apariencia de la aplicación
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Theme Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Tema</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 border-2 border-[#00B7FF] rounded-lg cursor-pointer">
                    <div className="w-full h-16 bg-white border rounded mb-2"></div>
                    <p className="text-sm font-medium text-center">Claro</p>
                  </div>
                  <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#00B7FF]">
                    <div className="w-full h-16 bg-gray-900 rounded mb-2"></div>
                    <p className="text-sm font-medium text-center">Oscuro</p>
                  </div>
                  <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#00B7FF]">
                    <div className="w-full h-16 bg-gradient-to-r from-white to-gray-900 rounded mb-2"></div>
                    <p className="text-sm font-medium text-center">Automático</p>
                  </div>
                </div>
              </div>

              {/* Language */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold flex items-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <span>Idioma</span>
                </h3>
                <select className="w-full p-2 border rounded-lg">
                  <option value="es">Español</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                </select>
              </div>

              {/* Density */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold">Densidad de la Interfaz</h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="density" defaultChecked />
                    <span>Cómoda</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="density" />
                    <span>Compacta</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          {/* Advanced Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <SettingsIcon className="h-5 w-5" />
                <span>Configuración Avanzada</span>
              </CardTitle>
              <CardDescription>
                Configuraciones avanzadas del sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Data Export */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Datos de la Cuenta</h3>
                <div className="space-y-2">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar mis datos
                  </Button>
                  <p className="text-sm text-gray-600">
                    Descarga una copia de todos tus datos
                  </p>
                </div>
              </div>

              {/* Account Deletion */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold text-red-600">Zona de Peligro</h3>
                <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <h4 className="font-medium text-red-800 mb-2">Eliminar Cuenta</h4>
                  <p className="text-sm text-red-700 mb-4">
                    Esta acción eliminará permanentemente tu cuenta y todos los datos asociados.
                  </p>
                  <Button variant="destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Eliminar Cuenta
                  </Button>
                </div>
              </div>

              {/* Help & Support */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold flex items-center space-x-2">
                  <HelpCircle className="h-5 w-5" />
                  <span>Ayuda y Soporte</span>
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Centro de Ayuda
                  </Button>
                  <Button variant="outline">
                    Contactar Soporte
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;