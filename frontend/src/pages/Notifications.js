import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Badge } from '../components/ui/badge';
import { 
  Bell,
  Mail,
  Smartphone,
  Settings,
  Save,
  Check,
  X,
  Clock,
  User,
  MessageSquare
} from 'lucide-react';

const Notifications = () => {
  const [notifications] = useState([
    {
      id: 1,
      title: "Nueva tarea asignada",
      message: "Se te ha asignado la tarea: Excavación de cimientos",
      type: "task",
      time: "Hace 2 horas",
      read: false
    },
    {
      id: 2,
      title: "Reunión programada",
      message: "Reunión semanal programada para mañana a las 9:00 AM",
      type: "meeting",
      time: "Hace 4 horas",
      read: false
    },
    {
      id: 3,
      title: "Reporte completado",
      message: "El reporte semanal ha sido generado exitosamente",
      type: "report",
      time: "Ayer",
      read: true
    }
  ]);

  const [preferences, setPreferences] = useState({
    email: {
      tasks: true,
      meetings: true,
      reports: false,
      inspections: true,
      messages: true
    },
    push: {
      tasks: true,
      meetings: true,
      reports: false,
      inspections: false,
      messages: true
    }
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'task':
        return <Check className="h-4 w-4 text-blue-600" />;
      case 'meeting':
        return <MessageSquare className="h-4 w-4 text-green-600" />;
      case 'report':
        return <Bell className="h-4 w-4 text-orange-600" />;
      default:
        return <Bell className="h-4 w-4 text-gray-600" />;
    }
  };

  const updatePreference = (category, type) => {
    setPreferences(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: !prev[category][type]
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#232E56]">Notificaciones</h1>
        <p className="text-gray-600">Configura tus preferencias de notificaciones</p>
      </div>

      {/* Recent Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Notificaciones Recientes</CardTitle>
            <Button variant="outline" size="sm">
              Marcar todas como leídas
            </Button>
          </div>
          <CardDescription>
            Últimas notificaciones del sistema
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`flex items-start space-x-3 p-4 rounded-lg border ${
                notification.read ? 'bg-gray-50' : 'bg-blue-50 border-blue-200'
              }`}
            >
              <div className="flex-shrink-0 mt-1">
                {getNotificationIcon(notification.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {notification.title}
                  </h3>
                  {!notification.read && (
                    <Badge className="bg-[#00B7FF] text-xs">Nuevo</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Clock className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-500">{notification.time}</span>
                </div>
              </div>
              
              <div className="flex space-x-1">
                <Button size="sm" variant="outline">
                  <Check className="h-3 w-3" />
                </Button>
                <Button size="sm" variant="outline">
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Preferencias de Notificaciones</span>
          </CardTitle>
          <CardDescription>
            Configura cómo y cuándo quieres recibir notificaciones
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Email Notifications */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5 text-[#00B7FF]" />
              <h3 className="text-lg font-semibold">Notificaciones por Correo</h3>
            </div>
            
            <div className="space-y-3 ml-7">
              {Object.entries(preferences.email).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <label className="text-sm font-medium capitalize">
                    {key === 'tasks' && 'Tareas'}
                    {key === 'meetings' && 'Reuniones'}
                    {key === 'reports' && 'Reportes'}
                    {key === 'inspections' && 'Inspecciones'}
                    {key === 'messages' && 'Mensajes'}
                  </label>
                  <Switch
                    checked={value}
                    onCheckedChange={() => updatePreference('email', key)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Push Notifications */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center space-x-2">
              <Smartphone className="h-5 w-5 text-[#00B7FF]" />
              <h3 className="text-lg font-semibold">Notificaciones Push</h3>
            </div>
            
            <div className="space-y-3 ml-7">
              {Object.entries(preferences.push).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <label className="text-sm font-medium capitalize">
                    {key === 'tasks' && 'Tareas'}
                    {key === 'meetings' && 'Reuniones'}
                    {key === 'reports' && 'Reportes'}
                    {key === 'inspections' && 'Inspecciones'}
                    {key === 'messages' && 'Mensajes'}
                  </label>
                  <Switch
                    checked={value}
                    onCheckedChange={() => updatePreference('push', key)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Additional Settings */}
          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-semibold">Configuración Adicional</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Resumen diario
                </label>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Recordatorios de tareas vencidas
                </label>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Notificaciones de actividad del equipo
                </label>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Alertas de seguridad
                </label>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          {/* Quiet Hours */}
          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-semibold">Horas de Silencio</h3>
            <p className="text-sm text-gray-600">
              No recibir notificaciones durante estas horas
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Hora de inicio</label>
                <input 
                  type="time" 
                  defaultValue="22:00"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Hora de fin</label>
                <input 
                  type="time" 
                  defaultValue="08:00"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              <Save className="h-4 w-4 mr-2" />
              Guardar Configuración
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification History */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Notificaciones</CardTitle>
          <CardDescription>
            Todas las notificaciones de los últimos 30 días
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <User className="h-4 w-4 text-gray-500" />
                <span className="text-sm">Usuario agregado al proyecto</span>
              </div>
              <span className="text-xs text-gray-500">Hace 3 días</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Bell className="h-4 w-4 text-gray-500" />
                <span className="text-sm">Actualización del sistema</span>
              </div>
              <span className="text-xs text-gray-500">Hace 5 días</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Check className="h-4 w-4 text-gray-500" />
                <span className="text-sm">Tarea completada</span>
              </div>
              <span className="text-xs text-gray-500">Hace 1 semana</span>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <Button variant="outline" size="sm">
              Ver todas las notificaciones
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;