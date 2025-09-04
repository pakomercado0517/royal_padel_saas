
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminNewReservationPage() {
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
          Nueva Reserva (Admin)
        </h1>
        <p className="text-gray-600">
          Crear reserva manual para clientes
        </p>
      </div>

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Crear Reserva Manual
          </CardTitle>
          <CardDescription>
            Esta funcionalidad está en desarrollo
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center py-12">
          <Plus className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            En Construcción
          </h3>
          <p className="text-gray-600">
            Pronto podrás crear reservas manuales para los clientes
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
