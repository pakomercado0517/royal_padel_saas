
'use client';

import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { 
  Menu, 
  X, 
  Calendar, 
  Trophy, 
  Settings, 
  Users,
  BarChart3,
  LogOut,
  Home
} from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const { data: session, status } = useSession() || {};
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (status === 'loading') return null;

  if (!session) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Royal</span>
                <span className="text-xs font-medium text-emerald-600 -mt-1">PADEL</span>
              </div>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200">Reservar Cancha</Link>
              <Link href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200">Encuentra Compañeros</Link>
              <Link href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200">Nuestras Instalaciones</Link>
              <Link href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200">Comunidad</Link>
            </nav>
            
            <div className="flex items-center space-x-4">
              <Button asChild variant="ghost" className="hover:bg-gray-50">
                <Link href="/auth/signin" className="font-medium">Iniciar Sesión</Link>
              </Button>
              <Button asChild className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 font-medium px-6">
                <Link href="/auth/signup">Registrarse Gratis</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  const isAdmin = session?.user?.role === 'ADMIN';
  const isEmployee = session?.user?.role === 'EMPLOYEE';

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Royal</span>
              <span className="text-xs font-medium text-emerald-600 -mt-1">PADEL</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href={isAdmin || isEmployee ? '/admin' : '/dashboard'}
              className="flex items-center space-x-1 text-gray-700 hover:text-emerald-600 transition-colors"
            >
              <Home size={16} />
              <span>Inicio</span>
            </Link>
            
            <Link 
              href="/reservations"
              className="flex items-center space-x-1 text-gray-700 hover:text-emerald-600 transition-colors"
            >
              <Calendar size={16} />
              <span>Reservas</span>
            </Link>
            
            <Link 
              href="/tournaments"
              className="flex items-center space-x-1 text-gray-700 hover:text-emerald-600 transition-colors"
            >
              <Trophy size={16} />
              <span>Torneos</span>
            </Link>

            {(isAdmin || isEmployee) && (
              <>
                <Link 
                  href="/admin/users"
                  className="flex items-center space-x-1 text-gray-700 hover:text-emerald-600 transition-colors"
                >
                  <Users size={16} />
                  <span>Usuarios</span>
                </Link>
                
                <Link 
                  href="/admin/reports"
                  className="flex items-center space-x-1 text-gray-700 hover:text-emerald-600 transition-colors"
                >
                  <BarChart3 size={16} />
                  <span>Reportes</span>
                </Link>
              </>
            )}

            {isAdmin && (
              <Link 
                href="/admin/settings"
                className="flex items-center space-x-1 text-gray-700 hover:text-emerald-600 transition-colors"
              >
                <Settings size={16} />
                <span>Configuración</span>
              </Link>
            )}
          </nav>

          {/* User Info & Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-gray-900">
                {session?.user?.firstName} {session?.user?.lastName}
              </p>
              <div className="flex items-center justify-end space-x-1">
                <div className="text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm">
                  {session?.user?.role === 'ADMIN' ? 'Admin' : 
                   session?.user?.role === 'EMPLOYEE' ? 'Empleado' : 'Cliente'}
                </div>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => signOut({ callbackUrl: '/' })}
              className="flex items-center space-x-2"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Salir</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link 
                href={isAdmin || isEmployee ? '/admin' : '/dashboard'}
                className="flex items-center space-x-2 px-2 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Home size={16} />
                <span>Inicio</span>
              </Link>
              
              <Link 
                href="/reservations"
                className="flex items-center space-x-2 px-2 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Calendar size={16} />
                <span>Reservas</span>
              </Link>
              
              <Link 
                href="/tournaments"
                className="flex items-center space-x-2 px-2 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Trophy size={16} />
                <span>Torneos</span>
              </Link>

              {(isAdmin || isEmployee) && (
                <>
                  <Link 
                    href="/admin/users"
                    className="flex items-center space-x-2 px-2 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Users size={16} />
                    <span>Usuarios</span>
                  </Link>
                  
                  <Link 
                    href="/admin/reports"
                    className="flex items-center space-x-2 px-2 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <BarChart3 size={16} />
                    <span>Reportes</span>
                  </Link>
                </>
              )}

              {isAdmin && (
                <Link 
                  href="/admin/settings"
                  className="flex items-center space-x-2 px-2 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Settings size={16} />
                  <span>Configuración</span>
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
