import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIt } from "../types/service.types";

interface ServiceCardProps {
  service: ServiceIt;
}

/**
 * Carte portrait : image plein cadre, texte blanc en haut,
 * et une "encoche" en bas à droite qui contient le bouton.
 *
 * L'encoche est dessinée avec la couleur du fond de la section (--notch).
 * Toute la carte est un lien vers la page de présentation du service.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.id}`}
      aria-label={`Découvrir le service ${service.title}`}
      className="group block overflow-hidden rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
    >
      <article className="relative aspect-13/20 w-full overflow-hidden rounded-3xl bg-neutral-800 [--notch:white]">
        <Image
          src={service.imageUrl}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Voile sombre en haut : garde le texte blanc lisible quelle que soit l'image */}
        <div className="absolute inset-0 bg-linear-to-b from-black via-black/15 to-transparent" aria-hidden />
        {/* Léger assombrissement au survol pour faire ressortir le bouton */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />

        {/* Texte */}
        <div className="relative p-8">
          <h3 className="text-4xl leading-tight font-medium text-balance text-white">{service.title}</h3><br />
          <p className="mt-4 text-[18px] leading-relaxed font-medium text-white/95">{service.Description}</p>
        </div>

        {/* Logos (optionnel) */}
        {service.logos && service.logos.length > 0 && (
          <ul className="absolute bottom-6 left-6 flex items-end gap-5">
            {service.logos.map((logo) => (
              <li key={logo.src}>
                <Image src={logo.src} alt={logo.alt} width={44} height={44} className="h-11 w-auto brightness-0 invert" />
              </li>
            ))}
          </ul>
        )}

        {/* Encoche en bas à droite (72px) avec le bouton "découvrir" */}
        <div className="absolute right-0 bottom-0 size-18 rounded-tl-[28px] bg-(--notch) p-2">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-neutral-900 text-white transition-colors duration-300 group-hover:bg-red-600">
            <ArrowUpRight
              size={20}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        {/* Raccords concaves : adoucissent la jonction entre l'encoche et les bords de la carte */}
        <span
          aria-hidden
          className="pointer-events-none absolute right-0 bottom-18 size-7 bg-[radial-gradient(circle_at_0_0,transparent_27.5px,var(--notch)_28px)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-18 bottom-0 size-7 bg-[radial-gradient(circle_at_0_0,transparent_27.5px,var(--notch)_28px)]"
        />
      </article>
    </Link>
  );
}
