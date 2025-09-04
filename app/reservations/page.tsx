
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ReservationsList } from './_components/reservations-list';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ReservationsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mis Reservas
          </h1>
          <p className="text-gray-600">
            Gestiona tus reservas de cancha
          </p>
        </div>
        
        <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600">
          <Link href="/reservations/new" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nueva Reserva
          </Link>
        </Button>
      </div>

      <ReservationsList userId={session.user.id} />
    </div>
  );
}
