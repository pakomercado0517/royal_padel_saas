
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { prisma } from '@/lib/db';
import Link from 'next/link';

interface UpcomingReservationsProps {
  userId: string;
}

export async function UpcomingReservations({ userId }: UpcomingReservationsProps) {
  const reservations = await prisma.reservation.findMany({
    where: {
      userId,
      startTime: { gte: new Date() },
      status: 'CONFIRMED'
    },
    include: {
      court: true
    },
    orderBy: { startTime: 'asc' },
    take: 5
  });

  if (reservations.length === 0) {
    return (
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Próximas Reservas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No tienes reservas próximas</p>
            <Button asChild>
              <Link href="/reservations/new">Hacer una Reserva</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Próximas Reservas
          </CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href="/reservations">Ver Todas</Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {reservations.map((reservation) => (
          <div
            key={reservation.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="font-medium">{reservation.court.name}</span>
                <Badge
                  variant={reservation.status === 'CONFIRMED' ? 'success' : 'warning'}
                  className="text-xs"
                >
                  {reservation.status === 'CONFIRMED' ? 'Confirmada' : 'Pendiente'}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(reservation.startTime).toLocaleDateString('es-ES', {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'short'
                  })}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(reservation.startTime).toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}{' '}
                  -{' '}
                  {new Date(reservation.endTime).toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-lg">€{reservation.totalPrice}</div>
              <Badge
                variant={reservation.paymentStatus === 'PAID' ? 'success' : 'warning'}
                className="text-xs"
              >
                {reservation.paymentStatus === 'PAID' ? 'Pagado' : 'Pendiente'}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
