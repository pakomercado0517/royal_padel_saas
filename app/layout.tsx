
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Royal Padel - Tu Plataforma Definitiva de Pádel',
  description: 'Conecta, juega partidos, encuentra compañeros y explora canchas locales en la mejor plataforma de pádel.',
};

// Preload hero image
const PreloadResources = () => (
  <>
    <link rel="preload" href="/assets/royal_padel_hero.png" as="image" />
  </>
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/assets/royal_padel_hero.png" as="image" />
      </head>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-white flex flex-col">
            <Navigation />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
