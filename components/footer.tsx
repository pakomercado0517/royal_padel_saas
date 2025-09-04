'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/" className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 via-teal-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white">Royal</span>
                  <span className="text-xs font-medium text-emerald-400 -mt-1">PADEL</span>
                </div>
              </Link>
              
              <p className="text-gray-400 text-lg leading-relaxed max-w-md mb-8">
                Tu plataforma definitiva de pádel para conectar, jugar partidos, encontrar compañeros y explorar canchas locales.
              </p>
              
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300 cursor-pointer">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300 cursor-pointer">
                  <span className="text-sm font-bold">ig</span>
                </div>
                <div className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300 cursor-pointer">
                  <span className="text-sm font-bold">tw</span>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-white font-semibold text-lg mb-6">Enlaces rápidos</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/auth/signup" className="text-gray-400 hover:text-emerald-400 transition-colors duration-200">
                    Reservar Cancha
                  </Link>
                </li>
                <li>
                  <Link href="/tournaments" className="text-gray-400 hover:text-emerald-400 transition-colors duration-200">
                    Torneos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-200">
                    Encuentra Compañeros
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-emerald-400 transition-colors duration-200">
                    Precios
                  </Link>
                </li>
              </ul>
            </motion.div>
          </div>
          
          {/* Contact */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-white font-semibold text-lg mb-6">Contacto</h3>
              <ul className="space-y-4">
                <li className="text-gray-400">
                  <span className="block text-sm">Email</span>
                  <span className="text-white">info@royalpadel.com</span>
                </li>
                <li className="text-gray-400">
                  <span className="block text-sm">Teléfono</span>
                  <span className="text-white">+34 900 123 456</span>
                </li>
                <li className="text-gray-400">
                  <span className="block text-sm">Horario</span>
                  <span className="text-white">08:00 - 23:00</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-gray-800 mt-16 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Royal Padel. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Política de Privacidad
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Términos de Servicio
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Cookies
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
