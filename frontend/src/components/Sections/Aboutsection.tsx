// src/components/sections/AboutSection.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export function AboutSection() {
  const [count, setCount] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const target = 8;
  const duration = 5000; // Durée de l'animation en millisecondes (2 secondes)

  useEffect(() => {
    let animationFrameId: number;
    let hasAnimated = false;

    const startCounting = () => {
      if (hasAnimated) return;
      hasAnimated = true;

      const startTime = performance.now();

      const updateCount = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);

        // Effet de ralentissement naturel à la fin (easeOutExpo)
        const easedProgress =
          progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

        setCount(Math.floor(easedProgress * target));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(updateCount);
        } else {
          setCount(target);
        }
      };

      animationFrameId = requestAnimationFrame(updateCount);
    };

    // Déclenche le compteur uniquement quand la section devient visible à l'écran
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          startCounting();
          observer.disconnect();
        }
      },
      { threshold: 0.3 } // Démarre quand 30 % de la carte est visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl bg-white px-4 py-10 sm:px-6 lg:px-8"
    >
      {/* CARTE : Fond sombre + Motif XXX */}
      <div className="relative flex min-h-95 flex-col justify-between overflow-hidden rounded-3xl bg-[#1E1E1E] p-8 text-white md:p-12">
        <div className="relative z-10 max-w-md">
          {/* Chiffre animé en contour (Outline) */}
          <span
            className="mb-4 block text-6xl font-light tracking-tight text-transparent tabular-nums md:text-7xl"
            style={{ WebkitTextStroke: '1.5px #ffffff' }}
          >
            +{count}
          </span>

          <h2 className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
            Entreprises accompagnées
          </h2>

          <p className="mb-8 text-sm leading-relaxed text-gray-300">
            Des PME aux grands comptes, en Côte d’Ivoire et dans la sous-région,
            nous concevons et maintenons les outils numériques qui font tourner
            leur activité au quotidien.
          </p>

          <Link
            href="/a-propos"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-red-500"
          >
            <span>Notre histoire</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Motif géométrique XXX en bas à droite */}
        <svg
          className="pointer-events-none absolute bottom-0 right-4 h-auto w-64 opacity-90 md:w-80"
          viewBox="0 0 300 100"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          {/* Premier X (Rouge AKAMA) */}
          <path
            d="M10 10L45 45M45 55L10 90M90 10L55 45M55 55L90 90"
            stroke="#dc2626"
            strokeWidth="15"
            strokeLinecap="square"
          />
          {/* Deuxième X (Rouge AKAMA) */}
          <path
            d="M110 10L145 45M145 55L110 90M190 10L155 45M155 55L190 90"
            stroke="#dc2626"
            strokeWidth="15"
            strokeLinecap="square"
          />
          {/* Troisième X (Blanc) */}
          <path
            d="M210 10L245 45M245 55L210 90M290 10L255 45M255 55L290 90"
            stroke="#FFFFFF"
            strokeWidth="15"
            strokeLinecap="square"
          />
        </svg>
      </div>
    </section>
  );
}
