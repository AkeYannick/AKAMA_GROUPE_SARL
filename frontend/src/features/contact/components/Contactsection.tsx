// src/features/contact/components/Contactsection.tsx
'use client';

import { useState } from 'react';
import { Mail, X, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { DevisForm } from './DevisForm';

export function SectionContact() {
  const [modaleOuverte, setModaleOuverte] = useState(false);

  const fermerModale = () => {
    setModaleOuverte(false);
  };

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center px-6 py-16 sm:px-10 sm:py-24 lg:py-32"
      style={{ backgroundImage: "url('/backg3.jpg')" }}
    >
      {/* Overlay unique : blanc en haut → noir en bas (raccord avec le Footer) */}
      <div
        className="absolute inset-0 bg-linear-to-b from-white/95 via-white/10 to-black/80"
        aria-hidden="true"
      />

      {/* Conteneur principal */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Parlons de{' '}
            <span className="font-bold text-red-600">votre projet</span>
          </h2>
          <p className="max-w-lg text-base font-medium leading-relaxed text-gray-800 sm:text-lg">
            Décrivez votre besoin. Notre équipe basée à Abidjan vous accompagne
            pour concevoir et déployer les solutions informatiques adaptées à
            votre activité et à votre budget.
          </p>

          {/* Bloc coordonnées */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Téléphone */}
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
                  Téléphone
                </h3>
                <p className="mt-1 text-sm text-gray-800">+225 0787212141</p>
              </div>
            </div>

            {/* E-mail */}
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
                  Écrivez-nous
                </h3>
                <p className="mt-1 text-sm text-gray-800">infos@akamaci.net</p>
              </div>
            </div>

            {/* Adresse */}
            <div className="flex items-start gap-3 sm:col-span-2">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
                  Visitez-nous
                </h3>
                <p className="mt-1 text-sm text-gray-800">
                  Rue des Goyaviers, Maison du PDCI-RDA, Cocody Centre,
                  08 BP 2890 Abidjan 08
                </p>
                <Link
                  href="https://maps.app.goo.gl/PNunH6yqYK4gvwRn6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-red-600 underline underline-offset-4 transition hover:text-red-700"
                >
                  Voir sur Google Maps
                </Link>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="sm:col-span-2">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
                Réseaux sociaux
              </h3>

              <div className="mt-3 flex items-center gap-3">
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full bg-white p-2 shadow-sm transition hover:bg-blue-600"
                >
                  <Image
                    src="/images/reseauSociaux/facebook.png"
                    alt="Facebook"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full bg-white p-2 shadow-sm transition hover:bg-blue-700"
                >
                  <Image
                    src="/images/reseauSociaux/linkedin-circle.png"
                    alt="LinkedIn"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </a>

                {/* TikTok */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="rounded-full bg-white p-2 shadow-sm transition hover:bg-neutral-900"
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
          </div>
        </div>

        {/* Carte noire d'action */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-neutral-950/95 p-8 text-white shadow-2xl backdrop-blur-sm sm:p-12 lg:p-14">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-red-500">
              Devis gratuit sous 24h
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Écrivez-nous
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setModaleOuverte(true)}
            className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-red-700 active:scale-95 sm:text-base"
          >
            <span>Nous écrire</span>
            <Mail className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Modale du formulaire */}
      {modaleOuverte && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
          onClick={fermerModale}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* En-tête */}
            <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  Écrivez-nous
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Remplissez ce formulaire pour obtenir une estimation précise.
                </p>
              </div>
              <button
                type="button"
                onClick={fermerModale}
                aria-label="Fermer le formulaire"
                className="cursor-pointer rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <DevisForm
              onCancel={fermerModale}
              onSuccess={() => setTimeout(fermerModale, 2500)}
            />
          </div>
        </div>
      )}
    </section>
  );
}
