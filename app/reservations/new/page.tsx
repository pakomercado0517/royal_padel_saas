
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function NewReservationPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth/signin');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Nueva Reserva
        </h1>
        <p className="text-gray-600">
          Reserva tu cancha de pádel
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Formulario de Reserva
            </CardTitle>
            <CardDescription>
              Esta página está en construcción. Pronto podrás hacer reservas desde aquí.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center py-12">
            <div className="space-y-4">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-900">
                Próximamente
              </h3>
              <p className="text-gray-600">
                El sistema de reservas está en desarrollo. Mientras tanto, puedes contactarnos directamente.
              </p>
              <div className="pt-4">
                <p className="text-sm text-gray-500">
                  📞 Teléfono: +34 900 123 456<br />
                  ✉️ Email: info@royalpadel.com
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
