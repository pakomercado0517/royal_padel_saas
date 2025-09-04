
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Limpiar datos existentes
  await prisma.reservation.deleteMany();
  await prisma.tournamentRegistration.deleteMany();
  await prisma.tournament.deleteMany();
  await prisma.emailNotification.deleteMany();
  await prisma.cancellationPolicy.deleteMany();
  await prisma.businessSettings.deleteMany();
  await prisma.court.deleteMany();
  await prisma.user.deleteMany();

  // Crear usuario administrador de prueba
  const adminPassword = await bcrypt.hash('johndoe123', 12);
  const admin = await prisma.user.create({
    data: {
      email: 'john@doe.com',
      firstName: 'John',
      lastName: 'Doe',
      hashedPassword: adminPassword,
      role: 'ADMIN',
      phone: '+34 123 456 789',
      isActive: true
    }
  });
  console.log('✅ Usuario administrador creado');

  // Crear usuarios de prueba adicionales
  const clientPassword = await bcrypt.hash('cliente123', 12);
  const client1 = await prisma.user.create({
    data: {
      email: 'maria@example.com',
      firstName: 'María',
      lastName: 'García',
      hashedPassword: clientPassword,
      role: 'CLIENT',
      phone: '+34 987 654 321',
      isActive: true
    }
  });

  const employee = await prisma.user.create({
    data: {
      email: 'empleado@royalpadel.com',
      firstName: 'Carlos',
      lastName: 'López',
      hashedPassword: clientPassword,
      role: 'EMPLOYEE',
      phone: '+34 555 123 456',
      isActive: true
    }
  });

  const client2 = await prisma.user.create({
    data: {
      email: 'pedro@example.com',
      firstName: 'Pedro',
      lastName: 'Martínez',
      hashedPassword: clientPassword,
      role: 'CLIENT',
      phone: '+34 111 222 333',
      isActive: true
    }
  });
  console.log('✅ Usuarios de prueba creados');

  // Crear cancha principal
  const court = await prisma.court.create({
    data: {
      name: 'Cancha Real',
      description: 'Cancha principal de pádel con césped artificial de última generación y iluminación LED profesional',
      pricePerHour: 25.0,
      isActive: true,
      features: [
        'Césped artificial premium',
        'Iluminación LED profesional',
        'Cristales templados',
        'Vestuarios equipados',
        'Parking gratuito',
        'Aire acondicionado en vestuarios'
      ]
    }
  });
  console.log('✅ Cancha creada');

  // Crear políticas de cancelación
  await prisma.cancellationPolicy.createMany({
    data: [
      {
        name: 'Cancelación inmediata',
        hoursBeforeStart: 0,
        refundPercentage: 0,
        isDefault: false,
        isActive: true
      },
      {
        name: 'Cancelación 2 horas antes',
        hoursBeforeStart: 2,
        refundPercentage: 100,
        isDefault: true,
        isActive: true
      },
      {
        name: 'Cancelación 24 horas antes',
        hoursBeforeStart: 24,
        refundPercentage: 100,
        isDefault: false,
        isActive: true
      },
      {
        name: 'Cancelación 48 horas antes',
        hoursBeforeStart: 48,
        refundPercentage: 100,
        isDefault: false,
        isActive: true
      }
    ]
  });
  console.log('✅ Políticas de cancelación creadas');

  // Crear configuraciones del negocio
  await prisma.businessSettings.createMany({
    data: [
      {
        key: 'business_name',
        value: 'Royal Padel',
        description: 'Nombre del negocio'
      },
      {
        key: 'opening_time',
        value: '08:00',
        description: 'Hora de apertura'
      },
      {
        key: 'closing_time',
        value: '23:00',
        description: 'Hora de cierre'
      },
      {
        key: 'reservation_advance_days',
        value: '14',
        description: 'Días de anticipación máxima para reservas'
      },
      {
        key: 'min_reservation_time',
        value: '60',
        description: 'Tiempo mínimo de reserva en minutos'
      },
      {
        key: 'max_reservation_time',
        value: '120',
        description: 'Tiempo máximo de reserva en minutos'
      },
      {
        key: 'contact_email',
        value: 'info@royalpadel.com',
        description: 'Email de contacto'
      },
      {
        key: 'contact_phone',
        value: '+34 900 123 456',
        description: 'Teléfono de contacto'
      }
    ]
  });
  console.log('✅ Configuraciones del negocio creadas');

  // Crear reservas de ejemplo
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  
  await prisma.reservation.createMany({
    data: [
      {
        userId: client1.id,
        courtId: court.id,
        date: tomorrow,
        startTime: new Date(tomorrow.setHours(10, 0, 0, 0)),
        endTime: new Date(tomorrow.setHours(11, 30, 0, 0)),
        totalPrice: 37.50,
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        paymentMethod: 'Efectivo'
      },
      {
        userId: client2.id,
        courtId: court.id,
        date: tomorrow,
        startTime: new Date(tomorrow.setHours(16, 0, 0, 0)),
        endTime: new Date(tomorrow.setHours(17, 0, 0, 0)),
        totalPrice: 25.0,
        status: 'CONFIRMED',
        paymentStatus: 'PENDING'
      }
    ]
  });
  console.log('✅ Reservas de ejemplo creadas');

  // Crear torneo de ejemplo
  const tournamentDate = new Date();
  tournamentDate.setDate(today.getDate() + 7);
  
  const tournament = await prisma.tournament.create({
    data: {
      name: 'Torneo Royal Padel Primavera',
      description: 'Torneo de primavera para jugadores de todos los niveles. Premios para las tres primeras posiciones.',
      courtId: court.id,
      startDate: tournamentDate,
      endDate: new Date(tournamentDate.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 días después
      maxParticipants: 16,
      entryFee: 15.0,
      status: 'UPCOMING',
      prizes: {
        first: '200€ + Trofeo',
        second: '100€ + Medalla',
        third: '50€ + Medalla'
      },
      rules: 'Formato eliminación directa. Partidos a 3 sets. Desempate con golden point.'
    }
  });

  // Crear registros al torneo
  await prisma.tournamentRegistration.createMany({
    data: [
      {
        userId: client1.id,
        tournamentId: tournament.id,
        teamName: 'Las Águilas',
        partnerEmail: 'partner1@example.com',
        status: 'CONFIRMED',
        paymentStatus: 'PAID'
      },
      {
        userId: client2.id,
        tournamentId: tournament.id,
        teamName: 'Los Tigres',
        partnerEmail: 'partner2@example.com',
        status: 'PENDING',
        paymentStatus: 'PENDING'
      }
    ]
  });
  console.log('✅ Torneo y registros creados');

  console.log('🎉 Seed completado exitosamente');
  console.log('\n📋 Datos de prueba creados:');
  console.log('👤 Admin: john@doe.com / johndoe123');
  console.log('👤 Cliente 1: maria@example.com / cliente123');
  console.log('👤 Empleado: empleado@royalpadel.com / cliente123');
  console.log('👤 Cliente 2: pedro@example.com / cliente123');
  console.log('🏟️ Cancha: Cancha Real (€25/hora)');
  console.log('🏆 Torneo: Torneo Royal Padel Primavera');
  console.log('📅 Reservas: 2 reservas de ejemplo para mañana');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
