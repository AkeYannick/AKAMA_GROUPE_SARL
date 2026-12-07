// src/components/layout/Footer.tsx
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, MapPin, Phone, Mail, Clock } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Footer() {
  const pathname = usePathname();
  const [annee, setAnnee] = useState<number | null>(null);

  // Calculée côté client : évite une valeur instable pendant le prerender.
  useEffect(() => {
    setAnnee(new Date().getFullYear());
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const remonterEnHaut = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-linear-to-b from-black via-neutral-900 to-neutral-100 px-4 py-12 sm:px-6 sm:py-10 lg:px-8">
      {/* Carte noire principale */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-neutral-950 p-8 text-white shadow-xl sm:p-12 lg:p-14">
        {/* Grille supérieure à 3 colonnes */}
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* COLONNE 1 : Logo & Présentation (5 colonnes) */}
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              className="inline-block"
              aria-label="Retour à l'accueil — AKAMA GROUPE"
            >
              <Image
                src="/images/logos/LOGO-AKAMA.jpg"
                alt="Logo AKAMA GROUPE"
                width={150}
                height={52}
                className="h-12 w-auto rounded-md object-contain"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-gray-300">
              <strong className="font-semibold text-white">
                AKAMA GROUPE SARL
              </strong>
              <br />
              Votre partenaire en solutions et services informatiques à Abidjan.
            </p>
          </div>

          {/* COLONNE 2 : Liens de navigation (3 colonnes) */}
          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-red-500">
              Entreprise
            </h2>
            <nav
              aria-label="Navigation pied de page"
              className="flex flex-col space-y-2.5"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`w-fit text-sm transition-colors duration-200 ${
                      active
                        ? 'font-semibold text-red-500'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* COLONNE 3 : Coordonnées Contact (4 colonnes) */}
          <div className="lg:col-span-4">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-red-500">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                  aria-hidden="true"
                />
                <span>Abidjan, Côte d’Ivoire</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-red-500"
                  aria-hidden="true"
                />
                <a
                  href="tel:+2250000000000"
                  className="transition-colors hover:text-white"
                >
                  +225 00 00 00 00 00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-red-500"
                  aria-hidden="true"
                />
                <a
                  href="mailto:contact@akamagroupe.ci"
                  className="transition-colors hover:text-white"
                >
                  contact@akamagroupe.ci
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                  aria-hidden="true"
                />
                <span>Lundi au vendredi, 8h à 18h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Séparateur horizontal */}
        <div className="border-t border-white/15 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-gray-400 sm:flex-row sm:text-sm">
            {/* Copyright avec année dynamique */}
            <p>© {annee ?? ''} AKAMA GROUPE SARL. Tous droits réservés.</p>

            {/* Signature AKE.DEV + Bouton Haut de page */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <p>
                Conçu par{' '}
                <a
                  href="https://akedevv.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline decoration-red-600 underline-offset-4 transition-colors hover:text-red-500"
                >
                  AKE.DEV
                </a>{' '}
                à Abidjan, Côte d’Ivoire
              </p>

              <button
                type="button"
                onClick={remonterEnHaut}
                aria-label="Retour en haut de page"
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/25 bg-white/5 py-1.5 pl-2 pr-4 text-xs font-medium text-white transition-all hover:border-white/50 hover:bg-white/10"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white transition-transform duration-200 group-hover:-translate-y-0.5">
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Haut de page</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}