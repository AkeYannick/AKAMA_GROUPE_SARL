'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';
import { ServiceIt } from '../types/service.types';
import { ServiceIcon } from './serviceIcons';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ServiceDetailProps {
  service: ServiceIt;
  others: ServiceIt[];
}

export function ServiceDetail({ service, others }: ServiceDetailProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={service.imageUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-b from-neutral-950/85 via-neutral-950/90 to-neutral-950" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24">
          {/* Fil d'Ariane */}
          <nav
            aria-label="Fil d'Ariane"
            className="flex flex-wrap items-center gap-2 text-sm text-gray-400"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Accueil
            </Link>
            <span aria-hidden>/</span>
            <Link
              href="/services"
              className="transition-colors hover:text-white"
            >
              Services
            </Link>
            <span aria-hidden>/</span>
            <span className="text-white">{service.title}</span>
          </nav>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-400">
                <ServiceIcon id={service.id} className="h-4 w-4" />
                Nos services
              </span>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                {service.title}
              </h1>

              <p className="mt-4 text-lg font-medium text-red-400">
                {service.tagline}
              </p>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
                {service.longDescription}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-red-700"
                >
                  Demander un devis
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Tous les services
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.95, y: 24 }
              }
              animate={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              className="relative"
            >
              <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                <Image
                  src={service.imageUrl}
                  alt={service.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              {service.logos && service.logos.length > 0 && (
                <ul className="absolute -bottom-5 left-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-neutral-900/90 px-5 py-3 shadow-xl backdrop-blur">
                  {service.logos.map((logo) => (
                    <li key={logo.src}>
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={40}
                        height={40}
                        className="h-9 w-auto object-contain"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRESTATIONS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                Ce que nous faisons
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Un accompagnement complet, de l&apos;idée au déploiement
              </h2>
              <p className="mt-5 text-base leading-relaxed text-gray-600">
                Chaque projet commence par une écoute attentive de vos besoins.
                Nous concevons ensuite une solution concrète, puis nous la
                déployons et l&apos;accompagnons dans le temps.
              </p>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50/60 p-5">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <p className="text-sm leading-relaxed text-gray-700">
                  Un interlocuteur dédié vous suit du premier échange jusqu&apos;à
                  la mise en service, et reste disponible pour la suite.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
              {service.features.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.08}>
                  <div className="h-full rounded-2xl border border-gray-100 bg-gray-50/70 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-100 hover:bg-white hover:shadow-md">
                    <CheckCircle2 className="h-6 w-6 text-red-600" />
                    <h3 className="mt-4 text-base font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BÉNÉFICES */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-neutral-950 px-8 py-12 text-white sm:px-12">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red-600/25 blur-3xl"
                aria-hidden
              />
              <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                    Pourquoi AKAMA GROUPE
                  </span>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    Ce que vous y gagnez
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-gray-300">
                    Une approche pragmatique, des solutions fiables et un suivi
                    humain pour que votre investissement technologique porte
                    ses fruits.
                  </p>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                      <span className="text-sm font-medium text-gray-200">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AUTRES SERVICES */}
      {others.length > 0 && (
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Continuer la visite
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                  Nos autres services
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
              >
                Voir tous les services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {others.map((other, index) => {
                return (
                  <Reveal key={other.id} delay={index * 0.08}>
                    <Link
                      href={`/services/${other.id}`}
                      className="group block h-full overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-xl"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <Image
                          src={other.imageUrl}
                          alt={other.title}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                        <span className="absolute bottom-4 left-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-red-600 shadow">
                          <ServiceIcon id={other.id} className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-red-600">
                          {other.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
                          {other.Description}
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Prêt à démarrer votre projet{' '}
              <span className="text-red-600">avec nous</span> ?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">
              Décrivez-nous votre besoin : nous vous répondons sous 24h ouvrées
              avec une proposition adaptée.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              Nous contacter
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
