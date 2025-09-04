
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || session.user.id;

    // Solo los admins y empleados pueden ver reservas de otros usuarios
    if (userId !== session.user.id && session.user.role !== 'ADMIN' && session.user.role !== 'EMPLOYEE') {
      return NextResponse.json({ error: 'Sin permisos' }, { status: 403 });
    }

    const reservations = await prisma.reservation.findMany({
      where: { userId },
      include: {
        court: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true
          }
        }
      },
      orderBy: { startTime: 'desc' }
    });

    return NextResponse.json(reservations);
  } catch (error) {
    console.error('Error al obtener reservas:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const { courtId, date, startTime, endTime, notes } = await request.json();

    if (!courtId || !date || !startTime || !endTime) {
      return NextResponse.json(
        { error: 'Datos requeridos faltantes' },
        { status: 400 }
      );
    }

    // Obtener información de la cancha para calcular el precio
    const court = await prisma.court.findUnique({
      where: { id: courtId, isActive: true }
    });

    if (!court) {
      return NextResponse.json(
        { error: 'Cancha no encontrada o no disponible' },
        { status: 404 }
      );
    }

    // Calcular duración y precio
    const start = new Date(startTime);
    const end = new Date(endTime);
    const durationHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    const totalPrice = court.pricePerHour * durationHours;

    // Verificar disponibilidad
    const conflictingReservation = await prisma.reservation.findFirst({
      where: {
        courtId,
        status: 'CONFIRMED',
        OR: [
          {
            AND: [
              { startTime: { lt: end } },
              { endTime: { gt: start } }
            ]
          }
        ]
      }
    });

    if (conflictingReservation) {
      return NextResponse.json(
        { error: 'La cancha no está disponible en ese horario' },
        { status: 400 }
      );
    }

    // Crear reserva
    const reservation = await prisma.reservation.create({
      data: {
        userId: session.user.id,
        courtId,
        date: new Date(date),
        startTime: start,
        endTime: end,
        totalPrice,
        notes: notes || null,
        status: 'CONFIRMED',
        paymentStatus: 'PENDING'
      },
      include: {
        court: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    });

    return NextResponse.json(reservation);
  } catch (error) {
    console.error('Error al crear reserva:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
