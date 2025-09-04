
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trophy, Calendar, Users, Euro, MapPin } from 'lucide-react';
import { prisma } from '@/lib/db';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function TournamentsPage() {
  const tournaments = await prisma.tournament.findMany({
    include: {
      court: true,
      registrations: true,
      _count: {
        select: {
          registrations: true
        }
      }
    },
    orderBy: { startDate: 'asc' }
  });

  const upcomingTournaments = tournaments.filter(t => 
    new Date(t.startDate) > new Date() && t.status === 'UPCOMING'
  );
  
  const pastTournaments = tournaments.filter(t => 
    new Date(t.startDate) <= new Date() || t.status !== 'UPCOMING'
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Torneos de Pádel
        </h1>
        <p className="text-gray-600">
          Participa en nuestros emocionantes torneos y compite con otros jugadores
        </p>
      </div>

      {/* Próximos Torneos */}
      {upcomingTournaments.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-600" />
            Próximos Torneos
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTournaments.map((tournament) => (
              <Card key={tournament.id} className="card-hover animate-fade-in">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge
                      variant={tournament.status === 'UPCOMING' ? 'default' : 'secondary'}
                      className="mb-2"
                    >
                      {tournament.status === 'UPCOMING' ? 'Próximo' : tournament.status}
                    </Badge>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-600">€{tournament.entryFee}</div>
                      <div className="text-xs text-gray-500">Inscripción</div>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl mb-2">{tournament.name}</CardTitle>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {tournament.court.name}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(tournament.startDate).toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      {tournament._count.registrations} / {tournament.maxParticipants} inscritos
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {tournament.description}
                  </p>
                  
                  <div className="space-y-3">
                    {tournament.prizes && typeof tournament.prizes === 'object' && (
                      <div className="bg-yellow-50 p-3 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">🏆 Premios</h4>
                        <div className="text-sm text-yellow-700 space-y-1">
                          {Object.entries(tournament.prizes as Record<string, string>).map(([position, prize]) => (
                            <div key={position}>
                              <strong>{position === 'first' ? '1º' : position === 'second' ? '2º' : '3º'}:</strong> {prize}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <Button className="w-full" asChild>
                      <Link href={`/tournaments/${tournament.id}`}>
                        Ver Detalles e Inscribirse
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Torneos Pasados */}
      {pastTournaments.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Torneos Anteriores
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastTournaments.map((tournament) => (
              <Card key={tournament.id} className="card-hover animate-fade-in opacity-75">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge
                      variant={
                        tournament.status === 'COMPLETED' ? 'success' :
                        tournament.status === 'CANCELLED' ? 'destructive' :
                        'secondary'
                      }
                    >
                      {
                        tournament.status === 'COMPLETED' ? 'Finalizado' :
                        tournament.status === 'CANCELLED' ? 'Cancelado' :
                        tournament.status === 'ONGOING' ? 'En Curso' :
                        'Próximo'
                      }
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-lg">{tournament.name}</CardTitle>
                  
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(tournament.startDate).toLocaleDateString('es-ES')}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      {tournament._count.registrations} participantes
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/tournaments/${tournament.id}`}>
                      Ver Resultados
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tournaments.length === 0 && (
        <Card className="animate-fade-in">
          <CardContent className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No hay torneos disponibles
            </h3>
            <p className="text-gray-600">
              ¡Mantente atento! Pronto anunciaremos nuevos torneos emocionantes.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
