
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { DashboardStats } from './_components/dashboard-stats';
import { UpcomingReservations } from './_components/upcoming-reservations';
import { QuickActions } from './_components/quick-actions';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  if (session.user.role === 'ADMIN' || session.user.role === 'EMPLOYEE') {
    redirect('/admin');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          ¡Hola, {session.user.firstName}!
        </h1>
        <p className="text-gray-600">
          Bienvenido a tu dashboard de Royal Padel
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <DashboardStats userId={session.user.id} />
          <UpcomingReservations userId={session.user.id} />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
