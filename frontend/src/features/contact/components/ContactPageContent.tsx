'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';
import { DevisForm } from './DevisForm';

const EASE = [0.22, 1, 0.36, 1] as const;

const COORDONNEES = [
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+225 0787212141',
    href: 'tel:+2250787212141',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'infos@akamaci.net',
    href: 'mailto:infos@akamaci.net',
  },
  {
    icon: MapPin,
    label: 'Adresse',
    value:
      'Rue des Goyaviers, Maison du PDCI-RDA, Cocody Centre, 08 BP 2890 Abidjan 08',
    href: 'https://maps.app.goo.gl/PNunH6yqYK4gvwRn6',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lundi au vendredi, 8h à 18h',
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

export function ContactPageContent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="/backg3.jpg"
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
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              Contact
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Parlons de{' '}
              <span className="text-red-500">votre projet</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              Une question, un besoin ou une idée à concrétiser ? Notre équipe
              basée à Abidjan vous répond sous 24h ouvrées et vous accompagne
              dans le choix de la solution la plus adaptée.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-gray-300"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-red-500" />
                Devis gratuit et sans engagement
              </span>
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-red-500" />
                Réponse sous 24h ouvrées
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CONTENU PRINCIPAL */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            {/* Coordonnées */}
            <div className="lg:col-span-2">
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Nos coordonnées
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                  Restons en contact
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Passez nous voir, appelez-nous ou écrivez-nous : nous sommes à
                  votre écoute pour transformer votre besoin en solution
                  concrète.
                </p>
              </Reveal>

              <div className="mt-8 space-y-4">
                {COORDONNEES.map((coordonnee, index) => {
                  const Icon = coordonnee.icon;
                  const contenu = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">
                          {coordonnee.label}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-gray-900">
                          {coordonnee.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <Reveal key={coordonnee.label} delay={index * 0.06}>
                      {coordonnee.href ? (
                        <Link
                          href={coordonnee.href}
                          target={
                            coordonnee.href.startsWith('http')
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            coordonnee.href.startsWith('http')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-100 hover:shadow-md"
                        >
                          {contenu}
                          <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 self-center text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-600" />
                        </Link>
                      ) : (
                        <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                          {contenu}
                        </div>
                      )}
                    </Reveal>
                  );
                })}
              </div>

              {/* Réseaux sociaux */}
              <Reveal delay={0.15}>
                <div className="mt-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
                    Suivez-nous
                  </h3>
                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="rounded-full bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-md"
                    >
                      <Image
                        src="/images/reseauSociaux/facebook.png"
                        alt="Facebook"
                        width={20}
                        height={20}
                        className="h-5 w-5 object-contain"
                      />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="rounded-full bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
                    >
                      <Image
                        src="/images/reseauSociaux/linkedin-circle.png"
                        alt="LinkedIn"
                        width={20}
                        height={20}
                        className="h-5 w-5 object-contain"
                      />
                    </a>
                    <a
                      href="https://tiktok.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TikTok"
                      className="rounded-full bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:bg-neutral-900 hover:shadow-md"
                    >
                      <Image
                        src="/images/reseauSociaux/tiktok-circle.png"
                        alt="TikTok"
                        width={20}
                        height={20}
                        className="h-5 w-5 object-contain"
                      />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Formulaire */}
            <div className="lg:col-span-3">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-10">
                  <div className="mb-8 border-b border-gray-100 pb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Devis gratuit sous 24h
                    </span>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                      Demander un devis
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                      Remplissez ce formulaire : nous revenons vers vous avec
                      une proposition claire et adaptée à votre budget.
                    </p>
                  </div>

                  <DevisForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
