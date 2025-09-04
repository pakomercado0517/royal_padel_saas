
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Trophy, Settings, BarChart3, Plus } from 'lucide-react';
import Link from 'next/link';

export function QuickAdminActions() {
  const actions = [
    {
      title: 'Nueva Reserva',
      description: 'Crear reserva manual',
      icon: Plus,
      href: '/admin/reservations/new',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Gestionar Reservas',
      description: 'Ver todas las reservas',
      icon: Calendar,
      href: '/admin/reservations',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Gestionar Usuarios',
      description: 'Administrar clientes',
      icon: Users,
      href: '/admin/users',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'Crear Torneo',
      description: 'Organizar nuevo torneo',
      icon: Trophy,
      href: '/admin/tournaments/new',
      color: 'bg-yellow-500 hover:bg-yellow-600'
    },
    {
      title: 'Reportes',
      description: 'Ver estadísticas',
      icon: BarChart3,
      href: '/admin/reports',
      color: 'bg-indigo-500 hover:bg-indigo-600'
    },
    {
      title: 'Configuración',
      description: 'Ajustes del sistema',
      icon: Settings,
      href: '/admin/settings',
      color: 'bg-gray-500 hover:bg-gray-600'
    }
  ];

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle>Acciones Rápidas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Button
            key={action.title}
            asChild
            variant="outline"
            className="w-full justify-start h-auto p-4 hover:bg-gray-50"
          >
            <Link href={action.href}>
              <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mr-3`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="font-medium text-sm">{action.title}</div>
                <div className="text-xs text-gray-500">{action.description}</div>
              </div>
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
