
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, Euro, Trophy, Clock, TrendingUp } from 'lucide-react';
import { prisma } from '@/lib/db';

export async function AdminStats() {
  const [
    totalReservations,
    totalUsers,
    totalTournaments,
    todayReservations,
    pendingPayments,
    monthlyRevenue
  ] = await Promise.all([
    prisma.reservation.count(),
    prisma.user.count({ where: { role: 'CLIENT' } }),
    prisma.tournament.count(),
    prisma.reservation.count({
      where: {
        date: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999))
        }
      }
    }),
    prisma.reservation.count({
      where: { paymentStatus: 'PENDING' }
    }),
    prisma.reservation.aggregate({
      _sum: { totalPrice: true },
      where: {
        createdAt: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        },
        paymentStatus: 'PAID'
      }
    })
  ]);

  const stats = [
    {
      title: 'Total Reservas',
      value: totalReservations.toString(),
      icon: Calendar,
      color: 'bg-blue-500',
      trend: '+12% este mes'
    },
    {
      title: 'Clientes Activos',
      value: totalUsers.toString(),
      icon: Users,
      color: 'bg-green-500',
      trend: '+8 nuevos'
    },
    {
      title: 'Ingresos del Mes',
      value: `€${monthlyRevenue._sum.totalPrice?.toFixed(2) || '0.00'}`,
      icon: Euro,
      color: 'bg-yellow-500',
      trend: '+15% vs anterior'
    },
    {
      title: 'Torneos Activos',
      value: totalTournaments.toString(),
      icon: Trophy,
      color: 'bg-purple-500',
      trend: '2 próximos'
    },
    {
      title: 'Reservas Hoy',
      value: todayReservations.toString(),
      icon: Clock,
      color: 'bg-indigo-500',
      trend: 'Día actual'
    },
    {
      title: 'Pagos Pendientes',
      value: pendingPayments.toString(),
      icon: TrendingUp,
      color: 'bg-orange-500',
      trend: 'Requieren atención'
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        Estadísticas Generales
      </h2>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </div>
              <Badge variant="outline" className="text-xs">
                {stat.trend}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
