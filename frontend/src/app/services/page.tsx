import type { Metadata } from 'next';
import { ServicesPageContent } from '@/features/services/components/ServicesPageContent';

export const metadata: Metadata = {
  title: 'Nos services | AKAMA GROUPE',
  description:
    'Découvrez les services informatiques d’AKAMA GROUPE à Abidjan : développement web et mobile, réseaux et téléphonie, vidéosurveillance et maintenance IT.',
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesPageContent />
    </main>
  );
}
