
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Trophy, CreditCard } from 'lucide-react';
import { prisma } from '@/lib/db';

interface DashboardStatsProps {
  userId: string;
}

export async function DashboardStats({ userId }: DashboardStatsProps) {
  const [totalReservations, upcomingReservations, completedReservations, tournamentRegistrations] = await Promise.all([
    prisma.reservation.count({
      where: { userId }
    }),
    prisma.reservation.count({
      where: { 
        userId,
        startTime: { gte: new Date() },
        status: 'CONFIRMED'
      }
    }),
    prisma.reservation.count({
      where: { 
        userId,
        status: 'COMPLETED'
      }
    }),
    prisma.tournamentRegistration.count({
      where: { userId }
    })
  ]);

  const stats = [
    {
      title: 'Total Reservas',
      value: totalReservations,
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      title: 'Próximas Reservas',
      value: upcomingReservations,
      icon: Clock,
      color: 'bg-green-500'
    },
    {
      title: 'Partidos Jugados',
      value: completedReservations,
      icon: Trophy,
      color: 'bg-purple-500'
    },
    {
      title: 'Torneos Inscritos',
      value: tournamentRegistrations,
      icon: CreditCard,
      color: 'bg-yellow-500'
    }
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={stat.title} className="animate-fade-in card-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {stat.title}
            </CardTitle>
            <div className={`w-8 h-8 ${stat.color} rounded-lg flex items-center justify-center`}>
              <stat.icon className="w-4 h-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
