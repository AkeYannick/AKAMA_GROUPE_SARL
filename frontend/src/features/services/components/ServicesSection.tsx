// src/features/services/components/ServicesSection.tsx
'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { Service_DATA } from '../data/service.data';
import { ServiceCard } from './servicesCard';
import { ServiceIt } from '../types/service.types';

export function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 3;
  const maxStartIndex = Math.max(0, Service_DATA.length - itemsPerPage);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxStartIndex, prev + 1));
  };

  // Sur desktop, on affiche 3 cartes à la fois selon startIndex
  const visibleServices = Service_DATA.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <section className="bg-white py-16 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* En-tête centré de la section */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Nos services
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Des services pensés pour vos besoins
          </h2>
          <p className="mt-4 text-base text-gray-600">
            AKAMA GROUPE accompagne les entreprises, les professionnels et les
            particuliers dans leurs projets informatiques.
          </p>
        </Reveal>

        {/* Grille des 3 cartes (animée à chaque changement de diapositive) */}
        <Reveal delay={0.1}>
          <motion.div
            key={startIndex}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleServices.map((service: ServiceIt, index: number) => (
              <motion.div
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        {/* Contrôles du carrousel (Flèches et points rouges comme sur la maquette) */}
        {Service_DATA.length > itemsPerPage && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Service précédent"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Points indicateurs */}
            <div className="flex items-center gap-2">
              {Array.from({ length: maxStartIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`Aller à la diapositive ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    startIndex === idx
                      ? 'w-6 bg-red-600'
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={startIndex === maxStartIndex}
              aria-label="Service suivant"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
