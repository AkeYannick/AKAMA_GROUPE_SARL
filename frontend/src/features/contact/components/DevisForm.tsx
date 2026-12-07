'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Loader2,
  Paperclip,
  Send,
  Trash2,
} from 'lucide-react';
import { envoyerDevisAction } from '../actions/envoyerDevis.action';

const LISTE_PAYS = [
  "Côte d'Ivoire",
  'Sénégal',
  'Mali',
  'Burkina Faso',
  'Bénin',
  'Togo',
  'Niger',
  'Guinée',
  'Cameroun',
  'Gabon',
  'Congo',
  'RDC',
  'France',
  'Autre pays',
];

interface DonneesFormulaireDevis {
  nomComplet: string;
  entreprise: string;
  email: string;
  pays: string;
  objet: string;
  budget: string;
  cahierDesCharges: string;
}

const ETAT_INITIAL_FORMULAIRE: DonneesFormulaireDevis = {
  nomComplet: '',
  entreprise: '',
  email: '',
  pays: "Côte d'Ivoire",
  objet: '',
  budget: '',
  cahierDesCharges: '',
};

interface DevisFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

/**
 * Formulaire de demande de devis, réutilisable en modale (accueil) ou
 * directement sur la page Contact.
 */
export function DevisForm({ onSuccess, onCancel }: DevisFormProps) {
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [envoiReussi, setEnvoiReussi] = useState(false);

  const [valeursFormulaire, setValeursFormulaire] =
    useState<DonneesFormulaireDevis>(ETAT_INITIAL_FORMULAIRE);

  const [fichierCahierDesCharges, setFichierCahierDesCharges] =
    useState<File | null>(null);

  const gererChangement = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setValeursFormulaire((precedent) => ({
      ...precedent,
      [name]: value,
    }));
  };

  const gererChangementFichier = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fichierSelectionne = e.target.files?.[0] || null;
    setFichierCahierDesCharges(fichierSelectionne);
  };

  const gererSoumission = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnvoiEnCours(true);

    const donneesAEnvoyer = new FormData();
    Object.entries(valeursFormulaire).forEach(([cle, valeur]) => {
      donneesAEnvoyer.append(cle, valeur);
    });
    if (fichierCahierDesCharges) {
      donneesAEnvoyer.append(
        'fichierCahierDesCharges',
        fichierCahierDesCharges
      );
    }

    const resultat = await envoyerDevisAction(donneesAEnvoyer);

    setEnvoiEnCours(false);

    if (resultat.succes) {
      setEnvoiReussi(true);
      setValeursFormulaire(ETAT_INITIAL_FORMULAIRE);
      setFichierCahierDesCharges(null);
      onSuccess?.();
    }
  };

  if (envoiReussi) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h4 className="mt-4 text-xl font-bold text-gray-900">
          Demande envoyée avec succès !
        </h4>
        <p className="mt-2 max-w-md text-sm text-gray-600">
          Merci pour votre confiance. Un conseiller AKAMA GROUPE analysera votre
          besoin et vous répondra sous 24h ouvrées.
        </p>
        <button
          type="button"
          onClick={() => setEnvoiReussi(false)}
          className="mt-6 cursor-pointer rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={gererSoumission} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Nom et prénoms */}
        <div>
          <label
            htmlFor="nomComplet"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Nom et prénoms *
          </label>
          <input
            id="nomComplet"
            name="nomComplet"
            type="text"
            required
            value={valeursFormulaire.nomComplet}
            onChange={gererChangement}
            placeholder="Ex. Jean Kouassi"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
          />
        </div>

        {/* Société */}
        <div>
          <label
            htmlFor="entreprise"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Société *
          </label>
          <input
            id="entreprise"
            name="entreprise"
            type="text"
            required
            value={valeursFormulaire.entreprise}
            onChange={gererChangement}
            placeholder="Nom de votre entreprise"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
          />
        </div>

        {/* Adresse e-mail */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Adresse e-mail *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={valeursFormulaire.email}
            onChange={gererChangement}
            placeholder="nom@entreprise.com"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
          />
        </div>

        {/* Sélection du Pays */}
        <div>
          <label
            htmlFor="pays"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Pays *
          </label>
          <select
            id="pays"
            name="pays"
            required
            value={valeursFormulaire.pays}
            onChange={gererChangement}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
          >
            {LISTE_PAYS.map((nomPays) => (
              <option key={nomPays} value={nomPays}>
                {nomPays}
              </option>
            ))}
          </select>
        </div>

        {/* Objet de la demande */}
        <div className="sm:col-span-2">
          <label
            htmlFor="objet"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Votre demande concerne *
          </label>
          <select
            id="objet"
            name="objet"
            required
            value={valeursFormulaire.objet}
            onChange={gererChangement}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
          >
            <option value="">Sélectionnez un service</option>
            <option value="Développement web et mobile">
              Développement web et mobile
            </option>
            <option value="Réseaux et téléphonie">Réseaux et téléphonie</option>
            <option value="Vidéosurveillance">Vidéosurveillance</option>
            <option value="Maintenance et support IT">
              Maintenance et support IT
            </option>
            <option value="Conseil / Autre demande">
              Conseil / Autre demande
            </option>
          </select>
        </div>

        {/* Budget estimé */}
        <div className="sm:col-span-2">
          <label
            htmlFor="budget"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Budget estimé *
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            required
            value={valeursFormulaire.budget}
            onChange={gererChangement}
            placeholder="Ex. 1 500 000 FCFA"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
          />
        </div>
      </div>

      {/* Cahier des charges (Texte) */}
      <div>
        <label
          htmlFor="cahierDesCharges"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Cahier des charges / Description du besoin *
        </label>
        <textarea
          id="cahierDesCharges"
          name="cahierDesCharges"
          required
          rows={4}
          value={valeursFormulaire.cahierDesCharges}
          onChange={gererChangement}
          placeholder="Décrivez votre projet, vos objectifs et vos contraintes..."
          className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
        />
      </div>

      {/* Pièce jointe : Fichier du cahier des charges */}
      <div>
        <label
          htmlFor="fichierCahierDesCharges"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Joindre un cahier des charges (Optionnel)
        </label>
        {!fichierCahierDesCharges ? (
          <label
            htmlFor="fichierCahierDesCharges"
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 px-4 py-6 text-sm text-gray-500 transition hover:border-red-600 hover:text-red-600"
          >
            <Paperclip className="h-5 w-5" />
            <span>Cliquez pour joindre un fichier (PDF, DOC...)</span>
            <input
              id="fichierCahierDesCharges"
              name="fichierCahierDesCharges"
              type="file"
              onChange={gererChangementFichier}
              className="hidden"
              accept=".pdf,.doc,.docx,.txt"
            />
          </label>
        ) : (
          <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <FileText className="h-5 w-5 shrink-0 text-red-600" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">
                  {fichierCahierDesCharges.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(fichierCahierDesCharges.size / 1024).toFixed(1)} Ko
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFichierCahierDesCharges(null)}
              aria-label="Supprimer le fichier"
              className="ml-2 cursor-pointer rounded-lg p-1.5 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Boutons d'action */}
      <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={envoiEnCours}
            className="cursor-pointer rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Annuler
          </button>
        )}
        <button
          type="submit"
          disabled={envoiEnCours}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {envoiEnCours ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              Envoyer ma demande
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
