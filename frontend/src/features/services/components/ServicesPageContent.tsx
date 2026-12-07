'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';
import { Service_DATA } from '../data/service.data';
import { ServiceIcon } from './serviceIcons';

const EASE = [0.22, 1, 0.36, 1] as const;

const ETAPES = [
  {
    titre: 'Écoute & analyse',
    texte:
      'Nous prenons le temps de comprendre vos besoins, vos contraintes et vos objectifs.',
  },
  {
    titre: 'Conception',
    texte:
      'Nous vous proposons une solution claire, chiffrée et adaptée à votre budget.',
  },
  {
    titre: 'Déploiement',
    texte:
      'Nos équipes développent, installent et testent la solution avec vous.',
  },
  {
    titre: 'Suivi',
    texte:
      'Nous assurons la maintenance et les évolutions pour durer dans le temps.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function ServicesPageContent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="/backg4.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <motion.div
            variants={container}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="show"
            className="max-w-3xl"
          >
            <motion.nav
              variants={item}
              aria-label="Fil d'Ariane"
              className="flex items-center gap-2 text-sm text-gray-400"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Accueil
              </Link>
              <span aria-hidden>/</span>
              <span className="text-white">Services</span>
            </motion.nav>

            <motion.span
              variants={item}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              Nos services
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Des solutions informatiques{' '}
              <span className="text-red-500">sur mesure</span> pour votre
              activité
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              Du développement d&apos;applications à la maintenance de votre
              parc informatique, AKAMA GROUPE accompagne les entreprises,
              professionnels et particuliers à Abidjan et dans la sous-région.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-red-700"
              >
                Demander un devis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#services-list"
                className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
              >
                Voir nos services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* LISTE DES SERVICES */}
      <section id="services-list" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Ce que nous faisons
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Quatre expertises complémentaires
            </h2>
            <p className="mt-4 text-base text-gray-600">
              Choisissez un service pour découvrir en détail notre approche,
              nos prestations et les bénéfices pour votre organisation.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {Service_DATA.map((service, index) => {
              return (
                <Reveal key={service.id} delay={index * 0.08}>
                  <Link
                    href={`/services/${service.id}`}
                    className="group block h-full overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                  >
                    <div className="relative h-56 overflow-hidden sm:h-64">
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
                      <span className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/95 text-red-600 shadow-lg">
                        <ServiceIcon
                          id={service.id}
                          className="h-6 w-6"
                        />
                      </span>
                      <h3 className="absolute bottom-5 left-6 right-6 text-2xl font-bold text-white sm:text-3xl">
                        {service.title}
                      </h3>
                    </div>

                    <div className="p-8">
                      <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                        {service.Description}
                      </p>

                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red-600">
                        Découvrir le service
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* NOTRE MÉTHODE */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Notre méthode
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Un accompagnement de A à Z
            </h2>
            <p className="mt-4 text-base text-gray-600">
              Une démarche simple et transparente, à chaque étape de votre
              projet.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ETAPES.map((etape, index) => (
              <Reveal key={etape.titre} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-base font-bold text-white">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-gray-900">
                    {etape.titre}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {etape.texte}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-neutral-950 px-8 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-600/30 blur-3xl"
                aria-hidden
              />
              <div className="relative max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Un projet ? Discutons-en dès aujourd&apos;hui.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-300">
                  Notre équipe vous propose la solution la plus adaptée à vos
                  besoins et à votre budget, avec un devis gratuit sous 24h.
                </p>
              </div>
              <Link
                href="/contact"
                className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 lg:mt-0"
              >
                Demander un devis
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
