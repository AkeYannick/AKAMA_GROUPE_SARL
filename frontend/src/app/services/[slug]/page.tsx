import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Service_DATA } from '@/features/services/data/service.data';
import { ServiceDetail } from '@/features/services/components/ServiceDetail';

export function generateStaticParams() {
  return Service_DATA.map((service) => ({ slug: service.id }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const service = Service_DATA.find((item) => item.id === slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.title} | AKAMA GROUPE`,
    description: service.Description,
  };
}

export default async function ServicePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = Service_DATA.find((item) => item.id === slug);

  if (!service) {
    notFound();
  }

  const others = Service_DATA.filter((item) => item.id !== slug).slice(0, 3);

  return (
    <main>
      <ServiceDetail service={service} others={others} />
    </main>
  );
}
