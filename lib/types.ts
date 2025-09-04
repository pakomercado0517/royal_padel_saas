
import { UserRole } from '@prisma/client';

declare module 'next-auth' {
  interface User {
    role: UserRole;
    firstName: string;
    lastName: string;
    phone: string;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      role: UserRole;
      firstName: string;
      lastName: string;
      phone: string;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: UserRole;
    firstName: string;
    lastName: string;
    phone: string;
  }
}

export interface ReservationData {
  id: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  courtName: string;
  totalPrice: number;
  status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW';
  paymentStatus: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED';
}

export interface CourtData {
  id: string;
  name: string;
  description?: string;
  pricePerHour: number;
  features: string[];
  isActive: boolean;
}

export interface TournamentData {
  id: string;
  name: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  maxParticipants: number;
  entryFee: number;
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
}
