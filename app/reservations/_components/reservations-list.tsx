
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock, Euro, X } from 'lucide-react';
import { prisma } from '@/lib/db';

interface ReservationsListProps {
  userId: string;
}

export async function ReservationsList({ userId }: ReservationsListProps) {
  const reservations = await prisma.reservation.findMany({
    where: { userId },
    include: {
      court: true
    },
    orderBy: { startTime: 'desc' }
  });

  if (reservations.length === 0) {
    return (
      <Card className="animate-fade-in">
        <CardContent className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No tienes reservas aún
          </h3>
          <p className="text-gray-600 mb-6">
            ¡Comienza reservando tu primera cancha de pádel!
          </p>
          <Button asChild>
            <a href="/reservations/new">Hacer Primera Reserva</a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const upcomingReservations = reservations.filter(r => 
    new Date(r.startTime) > new Date() && r.status === 'CONFIRMED'
  );
  
  const pastReservations = reservations.filter(r => 
    new Date(r.startTime) <= new Date() || r.status !== 'CONFIRMED'
  );

  return (
    <div className="space-y-8">
      {/* Próximas Reservas */}
      {upcomingReservations.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Próximas Reservas
          </h2>
          <div className="grid gap-6">
            {upcomingReservations.map((reservation) => (
              <Card key={reservation.id} className="card-hover animate-fade-in">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        {reservation.court.name}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(reservation.startTime).toLocaleDateString('es-ES', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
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
                      <div className="flex items-center gap-1 text-lg font-semibold">
                        <Euro className="w-4 h-4" />
                        {reservation.totalPrice}
                      </div>
                      <Badge
                        variant={reservation.paymentStatus === 'PAID' ? 'success' : 'warning'}
                        className="mt-1"
                      >
                        {reservation.paymentStatus === 'PAID' ? 'Pagado' : 'Pendiente'}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <Badge variant="default">
                        {reservation.status === 'CONFIRMED' ? 'Confirmada' : reservation.status}
                      </Badge>
                      {reservation.notes && (
                        <Badge variant="outline">
                          Con notas
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Ver Detalles
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <X className="w-4 h-4 mr-1" />
                        Cancelar
                      </Button>
                    </div>
                  </div>
                  
                  {reservation.notes && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-md">
                      <p className="text-sm text-gray-700">
                        <strong>Notas:</strong> {reservation.notes}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Reservas Pasadas */}
      {pastReservations.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Historial de Reservas
          </h2>
          <div className="grid gap-4">
            {pastReservations.map((reservation) => (
              <Card key={reservation.id} className="card-hover animate-fade-in opacity-75">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2 font-medium">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        {reservation.court.name}
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <span>
                          {new Date(reservation.startTime).toLocaleDateString('es-ES')}
                        </span>
                        <span>
                          {new Date(reservation.startTime).toLocaleTimeString('es-ES', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}{' '}
                          -{' '}
                          {new Date(reservation.endTime).toLocaleTimeString('es-ES', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <Badge
                        variant={
                          reservation.status === 'COMPLETED' ? 'success' :
                          reservation.status === 'CANCELLED' ? 'destructive' :
                          'secondary'
                        }
                      >
                        {
                          reservation.status === 'COMPLETED' ? 'Completada' :
                          reservation.status === 'CANCELLED' ? 'Cancelada' :
                          reservation.status === 'NO_SHOW' ? 'No asistió' :
                          'Pendiente'
                        }
                      </Badge>
                      
                      <div className="text-right">
                        <div className="font-semibold">€{reservation.totalPrice}</div>
                        <Badge
                          variant={reservation.paymentStatus === 'PAID' ? 'success' : 'secondary'}
                          className="text-xs"
                        >
                          {reservation.paymentStatus === 'PAID' ? 'Pagado' : 'Pendiente'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
