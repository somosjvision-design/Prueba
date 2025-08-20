import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { mockActivities, mockUsers } from '../data/mock';
import { 
  Plus,
  MoreVertical,
  Calendar,
  Users,
  DollarSign,
  Download,
  Upload,
  BarChart4
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';

const Program = () => {
  const [activities, setActivities] = useState(mockActivities);
  const [selectedProject, setSelectedProject] = useState(1);

  const handleExport = () => {
    // Mock export functionality
    alert('Exportando programa de obra a Excel...');
  };

  const handleImport = () => {
    // Mock import functionality
    alert('Importar archivo Excel...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Programa de Obra</h1>
          <p className="text-gray-600">Gestiona las actividades y cronograma del proyecto</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleImport}>
            <Upload className="h-4 w-4 mr-2" />
            Importar Excel
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Exportar Excel
          </Button>
          <Button className="bg-[#232E56] hover:bg-[#1a2142]">
            <Plus className="h-4 w-4 mr-2" />
            Crear Grupo
          </Button>
        </div>
      </div>

      {/* Gantt Chart View */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Gantt className="h-5 w-5 text-[#00B7FF]" />
            <span>Vista de Cronograma</span>
          </CardTitle>
          <CardDescription>
            Visualización del programa de obra con diagrama de Gantt
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-8 rounded-lg text-center">
            <Gantt className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              Diagrama de Gantt interactivo se mostrará aquí
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Visualización de actividades, dependencias y cronograma
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Activities List */}
      <Card>
        <CardHeader>
          <CardTitle>Actividades del Proyecto</CardTitle>
          <CardDescription>
            Lista detallada de todas las actividades programadas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="p-6 border rounded-lg space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{activity.title}</h3>
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: activity.color }}
                    ></div>
                  </div>
                  <p className="text-gray-600 mb-4">{activity.description}</p>
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>Crear actividad</DropdownMenuItem>
                    <DropdownMenuItem>Crear hito</DropdownMenuItem>
                    <DropdownMenuItem>Crear subgrupo</DropdownMenuItem>
                    <DropdownMenuItem>Editar</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">Eliminar</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Assigned Users */}
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">Asignados:</span>
                <div className="flex -space-x-2">
                  {activity.assignedUsers.map((userId) => {
                    const user = mockUsers.find(u => u.id === userId);
                    return user ? (
                      <img
                        key={user.id}
                        src={user.avatar}
                        alt={user.name}
                        className="w-6 h-6 rounded-full border-2 border-white"
                        title={user.name}
                      />
                    ) : null;
                  })}
                </div>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Tiempos Programados</h4>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{activity.scheduledStart} - {activity.scheduledEnd}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Tiempos Reales</h4>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {activity.actualStart || 'No iniciado'} - {activity.actualEnd || 'En progreso'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Avance Físico Programado</span>
                      <span>{activity.scheduledProgress}%</span>
                    </div>
                    <Progress value={activity.scheduledProgress} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Avance Físico Real</span>
                      <span>{activity.actualProgress}%</span>
                    </div>
                    <Progress 
                      value={activity.actualProgress} 
                      className="h-2"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Avance Presupuestal</span>
                      <span>{activity.budgetProgress}%</span>
                    </div>
                    <Progress 
                      value={activity.budgetProgress} 
                      className="h-2"
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Avance en Gasto</span>
                      <span>{activity.spentProgress}%</span>
                    </div>
                    <Progress 
                      value={activity.spentProgress} 
                      className="h-2"
                    />
                  </div>
                </div>
              </div>

              {/* Budget Information */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium">Presupuesto:</span>
                  <span className="text-sm font-bold text-green-600">
                    ${activity.budget.toLocaleString()} MXN
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">Gastado:</span>
                  <span className="text-sm font-bold text-red-600">
                    ${activity.spent.toLocaleString()} MXN
                  </span>
                </div>
                
                <Badge 
                  variant={activity.spent <= activity.budget ? "default" : "destructive"}
                  className={activity.spent <= activity.budget ? "bg-green-100 text-green-800" : ""}
                >
                  {activity.spent <= activity.budget ? 'Dentro de presupuesto' : 'Sobre presupuesto'}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Program;