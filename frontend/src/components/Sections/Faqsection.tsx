'use client';

import { useState } from 'react';
import { ArrowDownRightIcon } from 'lucide-react';
import { FAQ_DATA } from '@/lib/constants';

interface FaqSectionProps {
  /** Permet de masquer le lien "Voir toutes les questions" quand on est déjà sur la page /faq */
  showAllLink?: boolean;
}

export function FaqSection({ showAllLink = true }: FaqSectionProps) {
  // Stocke l'ID de la question actuellement ouverte (null si toutes fermées)
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleItem = (id: number) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        
        {/* En-tête centré */}
        <div className="text-center">
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Vos questions, <span className='tracking-wider text-red-600'> Nos réponses</span>
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Retrouvez ici quelques réponses rapides sur nos services et notre
            accompagnement.
          </p>
        </div>

        {/* Liste des questions (Accordéon) */}
        <div className="mt-10 space-y-4">
          {FAQ_DATA.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-sm transition-colors hover:border-gray-300"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                >
                  <span className="text-sm font-bold text-gray-900 sm:text-base">
                    {item.question}
                  </span>

                  {/* Icône + rouge qui pivote à 45° pour devenir × */}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 transition-transform duration-300">
                    <ArrowDownRightIcon
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-250' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                {/* Réponse animée */}
                {isOpen && (
                  <div className="border-t border-gray-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-gray-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Lien vers la page complète /faq
        {showAllLink && (
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
            >
              <span>Voir toutes les questions</span>
              <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        )} */}

      </div>
    </section>
  );
}
