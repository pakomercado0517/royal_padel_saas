
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminNewTournamentPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  if (session.user.role !== 'ADMIN' && session.user.role !== 'EMPLOYEE') {
    redirect('/dashboard');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Crear Nuevo Torneo
        </h1>
        <p className="text-gray-600">
          Organiza un nuevo torneo de pádel
        </p>
      </div>

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Formulario de Torneo
          </CardTitle>
          <CardDescription>
            Esta funcionalidad está en desarrollo
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center py-12">
          <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Próximamente
          </h3>
          <p className="text-gray-600">
            El sistema de creación de torneos estará disponible pronto
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
