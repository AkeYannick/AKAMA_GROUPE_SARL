'use client';

import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { PARTNERS_LOGOS } from '@/lib/constants';

export function PartenaireSection() {
  // Configuration du carrousel automatique
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true, // Boucle infinie
      align: 'start',
      dragFree: true, // Permet aussi de glisser avec le doigt sur mobile
    },
    [
      Autoplay({
        delay: 2500, // Défile toutes les 2,5 secondes
        stopOnInteraction: false, // Reprend le défilement même après un clic/glissement
        stopOnMouseEnter: true, // Met en pause quand la souris passe dessus
      }),
    ]
  );

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Titre centré */}
        <div className="text-center">
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Ils nous font confiance
          </h2>
        </div>

        {/* Conteneur principal avec extrémités floutées */}
        <div
          className="relative mt-10"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          {/* Voiles floutés sur les extrémités gauche et droite */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-white via-white/80 to-transparent backdrop-blur-[2px] sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-white via-white/80 to-transparent backdrop-blur-[2px] sm:w-24" />

          {/* Viewport Embla Carousel */}
          <div className="overflow-hidden py-4" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {PARTNERS_LOGOS.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  // Affiche 2 logos sur mobile, 4 sur tablette, 5 sur grand écran
                  className="min-w-0 flex-[0_0_50%] pl-6 sm:flex-[0_0_25%] lg:flex-[0_0_20%]"
                >
                  <div className="flex h-20 items-center justify-center rounded-xl border border-gray-100 bg-gray-50/50 px-6 grayscale opacity-75 transition-all duration-300 hover:border-gray-200 hover:bg-white hover:grayscale-0 hover:opacity-100">
                    <Image
                      src={partner.logoUrl}
                      alt={`Logo ${partner.name}`}
                      width={140}
                      height={56}
                      className="max-h-11 w-auto object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

