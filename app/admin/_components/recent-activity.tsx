
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Trophy, CreditCard, Clock } from 'lucide-react';
import { prisma } from '@/lib/db';

export async function RecentActivity() {
  const recentReservations = await prisma.reservation.findMany({
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          email: true
        }
      },
      court: true
    },
    orderBy: { createdAt: 'desc' },
    take: 10
  });

  const recentUsers = await prisma.user.findMany({
    where: { role: 'CLIENT' },
    orderBy: { createdAt: 'desc' },
    take: 5,
    select: {
      firstName: true,
      lastName: true,
      email: true,
      createdAt: true
    }
  });

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Reservas Recientes */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Reservas Recientes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentReservations.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay reservas recientes</p>
          ) : (
            recentReservations.map((reservation) => (
              <div
                key={reservation.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">
                      {reservation.user.firstName} {reservation.user.lastName}
                    </span>
                    <Badge
                      variant={reservation.status === 'CONFIRMED' ? 'success' : 'warning'}
                      className="text-xs"
                    >
                      {reservation.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-600">
                    {reservation.court.name} • {' '}
                    {new Date(reservation.startTime).toLocaleDateString('es-ES')} • {' '}
                    {new Date(reservation.startTime).toLocaleTimeString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-sm">€{reservation.totalPrice}</div>
                  <Badge
                    variant={reservation.paymentStatus === 'PAID' ? 'success' : 'warning'}
                    className="text-xs"
                  >
                    {reservation.paymentStatus}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Nuevos Usuarios */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Nuevos Clientes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentUsers.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay usuarios recientes</p>
          ) : (
            recentUsers.map((user, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <div className="font-medium text-sm">
                    {user.firstName} {user.lastName}
                  </div>
                  <div className="text-xs text-gray-600">{user.email}</div>
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(user.createdAt).toLocaleDateString('es-ES')}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
