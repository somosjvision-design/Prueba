import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { mockMeetings, mockUsers } from '../data/mock';
import { 
  Plus,
  Calendar,
  Clock,
  MapPin,
  Users,
  Eye,
  Download,
  Video
} from 'lucide-react';

const Meetings = () => {
  const [meetings] = useState(mockMeetings);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#232E56]">Reuniones</h1>
          <p className="text-gray-600">Programa y gestiona las reuniones del proyecto</p>
        </div>
        
        <Button className="bg-[#232E56] hover:bg-[#1a2142]">
          <Plus className="h-4 w-4 mr-2" />
          Nueva Reunión
        </Button>
      </div>

      {/* Meeting Form */}
      <Card>
        <CardHeader>
          <CardTitle>Crear Nueva Reunión</CardTitle>
          <CardDescription>
            Completa la información para programar una nueva reunión
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Título *</label>
              <Input placeholder="Nombre de la reunión" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Fecha *</label>
              <Input type="date" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Hora *</label>
              <Input type="time" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Ubicación</label>
              <Input placeholder="Lugar de la reunión" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">URL de la reunión</label>
            <Input placeholder="https://meet.google.com/..." />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Asistentes *</label>
            <div className="flex flex-wrap gap-2">
              {mockUsers.slice(0, 4).map((user) => (
                <Badge key={user.id} variant="outline" className="cursor-pointer hover:bg-gray-100">
                  {user.name}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4 pt-4">
            <Button className="bg-[#232E56] hover:bg-[#1a2142]">
              Crear Reunión
            </Button>
            <Button variant="outline">
              Guardar como Borrador
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Meetings List */}
      <div className="space-y-4">
        {meetings.map((meeting) => (
          <Card key={meeting.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{meeting.title}</CardTitle>
                  <CardDescription className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{meeting.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{meeting.time}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{meeting.location}</span>
                    </div>
                  </CardDescription>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge className={meeting.status === 'Abierto' ? 'bg-[#00B7FF]' : 'bg-gray-500'}>
                    {meeting.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Attendees */}
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">Asistentes:</span>
                <div className="flex -space-x-2">
                  {meeting.attendees.map((userId) => {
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

              {/* Agenda */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-700">Agenda:</h4>
                {meeting.agenda.map((item) => (
                  <div key={item.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <h5 className="font-medium">{item.title}</h5>
                      <span className="text-sm text-gray-500">{item.duration} min</span>
                    </div>
                    <div className="mt-2 space-y-1">
                      {item.topics.map((topic, index) => (
                        <div key={index} className="text-sm text-gray-600 ml-4">
                          • {topic}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Detalles
                  </Button>
                  <Button size="sm" variant="outline">
                    <Video className="h-4 w-4 mr-2" />
                    Iniciar Reunión
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar PDF
                  </Button>
                </div>
                
                <Button size="sm" className="bg-[#00B7FF] hover:bg-blue-600">
                  Confirmar Asistencia
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Meetings;