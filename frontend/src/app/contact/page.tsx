import type { Metadata } from 'next';
import { ContactPageContent } from '@/features/contact/components/ContactPageContent';

export const metadata: Metadata = {
  title: 'Contact | AKAMA GROUPE',
  description:
    'Contactez AKAMA GROUPE à Abidjan : téléphone, e-mail, adresse et formulaire de devis gratuit pour vos projets informatiques.',
};

export default function ContactPage() {
  return (
    <main>
      <ContactPageContent />
    </main>
  );
}
