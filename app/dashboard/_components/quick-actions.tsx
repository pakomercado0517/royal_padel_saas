
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Trophy, User, Clock } from 'lucide-react';
import Link from 'next/link';

export function QuickActions() {
  const actions = [
    {
      title: 'Nueva Reserva',
      description: 'Reservar una cancha',
      icon: Calendar,
      href: '/reservations/new',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Ver Torneos',
      description: 'Próximos torneos disponibles',
      icon: Trophy,
      href: '/tournaments',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'Mi Perfil',
      description: 'Editar información personal',
      icon: User,
      href: '/profile',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Historial',
      description: 'Ver reservas anteriores',
      icon: Clock,
      href: '/reservations',
      color: 'bg-orange-500 hover:bg-orange-600'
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
                <div className="font-medium">{action.title}</div>
                <div className="text-xs text-gray-500">{action.description}</div>
              </div>
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
