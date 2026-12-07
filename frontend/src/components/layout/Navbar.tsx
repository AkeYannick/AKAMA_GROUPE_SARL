// src/components/layout/Navbar.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { Nav_LIENS } from '@/lib/constants';
import { Service_DATA } from '@/features/services/data/service.data';
import { ServiceIcon } from '@/features/services/components/serviceIcons';
import Image from 'next/image';

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  // Fonction pour vérifier si le lien correspond à la page actuelle
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* 1. LOGO AKAMA GROUPE */}
        
        <Link 
          href="/" 
          className="flex items-center focus:outline-none"
          onClick={() => setIsMobileMenuOpen(false)}
        >

           <Image
            src="/images/logos/LOGO-AKAMA.jpg"
            alt="Logo AKAMA GROUPE"
            width={140}
            height={48}
            priority // Indique à Next.js de charger le logo en priorité absolue
            className="h-10 w-auto object-contain sm:h-12"
          />
          
        </Link>

        {/* 2. NAVIGATION DESKTOP (Centrée) */}
        <nav className="hidden items-center gap-8 md:flex">
          {Nav_LIENS.map((link) => {
            const active = isActive(link.href);

            if (link.href === '/services') {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                  onFocus={() => setIsServicesOpen(true)}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null
                      )
                    ) {
                      setIsServicesOpen(false);
                    }
                  }}
                >
                  <Link
                    href={link.href}
                    aria-haspopup="true"
                    aria-expanded={isServicesOpen}
                    className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? 'font-semibold text-red-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isServicesOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden
                    />
                  </Link>

                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
                          {Service_DATA.map((service) => {
                            return (
                              <Link
                                key={service.id}
                                href={`/services/${service.id}`}
                                onClick={() => setIsServicesOpen(false)}
                                className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-gray-50"
                              >
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                                  <ServiceIcon
                                    id={service.id}
                                    className="h-4 w-4"
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-gray-900 transition-colors group-hover:text-red-600">
                                    {service.title}
                                  </span>
                                  <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-gray-500">
                                    {service.Description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}

                          <Link
                            href="/services"
                            onClick={() => setIsServicesOpen(false)}
                            className="flex items-center justify-between border-t border-gray-100 px-4 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                          >
                            Tous les services
                            <ArrowRight className="h-4 w-4" aria-hidden />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'font-semibold text-red-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* 3. BOUTON D'ACTION DESKTOP (Droite) */}
        <div className="hidden md:flex">
          <Link
            href="/contact"
            className="rounded-md bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            Demander un devis
          </Link>
        </div>

        {/* 4. BOUTON HAMBURGER MOBILE */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Ouvrir le menu principal"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* 5. MENU DÉROULANT MOBILE (animé) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-gray-100 bg-white shadow-lg md:hidden"
          >
            <nav className="flex flex-col space-y-3 px-4 pb-6 pt-4">
              {Nav_LIENS.map((link) => {
                const active = isActive(link.href);

                if (link.href === '/services') {
                  return (
                    <div key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block rounded-md px-3 py-2 text-base font-medium ${
                          active
                            ? 'bg-red-50 font-semibold text-red-600'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        {link.label}
                      </Link>

                      <div className="ml-3 mt-1 space-y-1 border-l border-gray-100 pl-3">
                        {Service_DATA.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-red-600"
                          >
                            <ServiceIcon
                              id={service.id}
                              className="h-4 w-4 shrink-0 text-red-500"
                            />
                            {service.title}
                          </Link>
                        ))}
                        <Link
                          href="/services"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                        >
                          <ArrowRight className="h-4 w-4" />
                          Tous les services
                        </Link>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`rounded-md px-3 py-2 text-base font-medium ${
                      active
                        ? 'bg-red-50 font-semibold text-red-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full rounded-md bg-red-600 px-4 py-3 text-center text-base font-semibold text-white shadow-sm hover:bg-red-700"
                >
                  Demander un devis
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
