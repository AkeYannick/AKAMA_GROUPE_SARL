import Link from "next/link";



export function HeroSection (){
    return(

        <section className="relative overflow-hidden bg-white bg-cover bg-center py-12 sm:py-16 lg:py-25" style={{ backgroundImage: "url('/backg2.jpg')"}}>            

         {/* Overlay sombre pour améliorer la lisibilité */}
  <div
    className="absolute inset-0 bg-black/65"
    aria-hidden="true"
  />

  <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">

      {/* COLONNE GAUCHE */}
      <div className="flex flex-col items-start text-left lg:col-span-7">

        {/* Titre principal */}
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
          Votre partenaire en{" "}
          <span className="text-red-500">solutions</span>{" "}
          informatiques à Abidjan
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-100 sm:text-lg">
          AKAMA GROUPE accompagne les entreprises, les professionnels et les
          particuliers avec des solutions informatiques fiables, modernes et
          parfaitement adaptées à vos objectifs et à votre budget.
        </p>


                        {/* Boutons d'action (CTA) */}
                        <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center rounded-md bg-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-red-700 focus-visible:outline focus-visible:outline-2focus-visible:outline-offset-2 focus-visible:outline-red-600"
                            >
                               Demander un devis
                            </Link>

                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-800 shadow-sm transition-colors duration-200 hover:bg-gray-50"
                            >
                                Découvrir nos services
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
            
    )
}