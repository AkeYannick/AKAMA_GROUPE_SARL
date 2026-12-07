// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AKAMA GROUPE | Solutions et Services Informatiques à Abidjan',
  description: 'Votre partenaire technologique à Abidjan : développement web et mobile, réseaux, téléphonie et vidéosurveillance.',
  icons: {
    icon: '/images/logos/LOGO-AKAMA.jpg', 
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${inter.className} flex min-h-screen flex-col bg-white text-gray-900 antialiased`}>
        {/* La Navbar reste fixe en haut sur toutes les pages */}
        <Navbar />
        
        {/* Le contenu de chaque page s'affiche ici */}
        <div className="flex-1">
          {children}
        </div>

        {/* Nous ajouterons le <Footer /> ici ensuite */}
      </body>
    </html>
  );
}
