import { Camera, Code2, Network, Wrench } from 'lucide-react';

interface ServiceIconProps {
  id: string;
  className?: string;
}

export function ServiceIcon({ id, className }: ServiceIconProps) {
  switch (id) {
    case 'reseaux-telephonie':
      return <Network className={className} />;
    case 'videosurveillance':
      return <Camera className={className} />;
    case 'maintenance-it':
      return <Wrench className={className} />;
    case 'dev-web-mobile':
    default:
      return <Code2 className={className} />;
  }
}
