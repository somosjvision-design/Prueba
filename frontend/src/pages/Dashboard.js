import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { mockProjects, mockTasks } from '../data/mock';
import { 
  Building, 
  Users, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Calendar
} from 'lucide-react';

const Dashboard = () => {
  const totalProjects = mockProjects.length;
  const activeProjects = mockProjects.filter(p => p.status === 'En Progreso').length;
  const totalBudget = mockProjects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = mockProjects.reduce((sum, p) => sum + p.spent, 0);

  const stats = [
    {
      title: "Proyectos Activos",
      value: activeProjects,
      total: totalProjects,
      icon: Building,
      color: "text-[#00B7FF]",
      bgColor: "bg-blue-50"
    },
    {
      title: "Presupuesto Total",
      value: `$${(totalBudget / 1000000).toFixed(1)}M`,
      subtitle: "MXN",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Gasto Acumulado",
      value: `$${(totalSpent / 1000000).toFixed(1)}M`,
      subtitle: "MXN",
      icon: TrendingUp,
      color: "text-[#232E56]",
      bgColor: "bg-purple-50"
    },
    {
      title: "Tareas Pendientes",
      value: mockTasks.filter(t => t.status === 'Pendiente').length,
      total: mockTasks.length,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#232E56]">Escritorio</h1>
        <p className="text-gray-600">Vista general de tus proyectos y actividades</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <div className="flex items-baseline space-x-2">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      {stat.total && (
                        <p className="text-sm text-gray-500">de {stat.total}</p>
                      )}
                      {stat.subtitle && (
                        <p className="text-sm text-gray-500">{stat.subtitle}</p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building className="h-5 w-5 text-[#00B7FF]" />
              <span>Proyectos Activos</span>
            </CardTitle>
            <CardDescription>
              Estado actual de tus proyectos en desarrollo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockProjects.map((project) => (
              <div key={project.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{project.name}</h3>
                    <p className="text-sm text-gray-600">{project.location}</p>
                  </div>
                  <Badge 
                    variant={project.status === 'En Progreso' ? 'default' : 'secondary'}
                    className={project.status === 'En Progreso' ? 'bg-[#00B7FF]' : ''}
                  >
                    {project.status}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progreso</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
                
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Presupuesto: ${(project.budget / 1000000).toFixed(1)}M</span>
                  <span>Gastado: ${(project.spent / 1000000).toFixed(1)}M</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-[#232E56]" />
              <span>Tareas Recientes</span>
            </CardTitle>
            <CardDescription>
              Últimas actividades y su estado actual
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockTasks.map((task) => (
              <div key={task.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{task.title}</h3>
                  <Badge 
                    variant={task.status === 'En Progreso' ? 'default' : 'secondary'}
                    className={task.status === 'En Progreso' ? 'bg-[#00B7FF]' : ''}
                  >
                    {task.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{task.endDate}</span>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={
                      task.priority === 'Alta' ? 'border-red-200 text-red-700' :
                      task.priority === 'Media' ? 'border-yellow-200 text-yellow-700' :
                      'border-green-200 text-green-700'
                    }
                  >
                    {task.priority}
                  </Badge>
                </div>
                
                {task.progress > 0 && (
                  <div className="mt-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progreso</span>
                      <span>{task.progress}%</span>
                    </div>
                    <Progress value={task.progress} className="h-2" />
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Acciones Rápidas</CardTitle>
          <CardDescription>
            Herramientas frecuentemente utilizadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-[#00B7FF] hover:bg-blue-50 transition-colors group">
              <Building className="h-8 w-8 text-gray-400 group-hover:text-[#00B7FF] mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-[#00B7FF]">
                Nuevo Proyecto
              </p>
            </button>
            
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-[#00B7FF] hover:bg-blue-50 transition-colors group">
              <CheckCircle className="h-8 w-8 text-gray-400 group-hover:text-[#00B7FF] mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-[#00B7FF]">
                Nueva Tarea
              </p>
            </button>
            
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-[#00B7FF] hover:bg-blue-50 transition-colors group">
              <Users className="h-8 w-8 text-gray-400 group-hover:text-[#00B7FF] mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-[#00B7FF]">
                Reunión
              </p>
            </button>
            
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-[#00B7FF] hover:bg-blue-50 transition-colors group">
              <AlertTriangle className="h-8 w-8 text-gray-400 group-hover:text-[#00B7FF] mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-[#00B7FF]">
                Reporte
              </p>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;