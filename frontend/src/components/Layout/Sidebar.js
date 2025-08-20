import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home,
  BarChart3,
  Calendar,
  Search,
  Settings,
  FolderOpen,
  FileText,
  Image,
  Users,
  MessageSquare,
  HelpCircle,
  Bell,
  Building2,
  ClipboardList,
  Shield,
  Box
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const { user, hasPermission } = useAuth();

  const menuSections = [
    {
      title: "Gestión de Proyectos",
      items: [
        { name: "Inicio", path: "/dashboard", icon: Home, permission: "dashboard" },
        { name: "Programa de obra", path: "/program", icon: Calendar, permission: "program" },
        { name: "Tareas", path: "/tasks", icon: ClipboardList, permission: "modules" },
        { name: "Reportes", path: "/reports", icon: BarChart3, permission: "modules" },
        { name: "Inspecciones", path: "/inspections", icon: Shield, permission: "modules" },
      ]
    },
    {
      title: "Documentación y Diseño",
      items: [
        { name: "Documentos", path: "/documents", icon: FileText, permission: "modules" },
        { name: "Planos", path: "/plans", icon: FolderOpen, permission: "modules" },
        { name: "BIM", path: "/bim", icon: Box, permission: "modules" },
        { name: "Fotos", path: "/photos", icon: Image, permission: "modules" },
      ]
    },
    {
      title: "Colaboración y Comunicación",
      items: [
        { name: "Directorio", path: "/directory", icon: Users, permission: "modules" },
        { name: "Reuniones", path: "/meetings", icon: MessageSquare, permission: "modules" },
      ]
    },
    {
      title: "Recursos y Soporte",
      items: [
        { name: "Cuentas y Permisos", path: "/accounts", icon: Users, permission: "settings" },
        { name: "Notificaciones", path: "/notifications", icon: Bell, permission: "all" },
        { name: "Configuración", path: "/settings", icon: Settings, permission: "settings" },
      ]
    }
  ];

  if (!user) return null;

  return (
    <div className="w-64 bg-white h-screen shadow-lg border-r border-gray-200">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Building2 className="h-8 w-8 text-[#00B7FF]" />
          <span className="text-xl font-bold text-[#232E56]">GestionDPV</span>
        </div>
      </div>

      {/* Search */}
      {hasPermission('search') && (
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00B7FF] focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        {menuSections.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                if (!hasPermission(item.permission)) return null;
                
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        isActive
                          ? 'bg-[#00B7FF] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;