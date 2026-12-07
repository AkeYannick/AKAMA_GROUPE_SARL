// src/features/quote/actions/envoyerDevis.action.ts
'use server';

export interface ResultatEnvoiDevis {
  succes: boolean;
  message: string;
}

export async function envoyerDevisAction(
  donneesFormulaire: FormData
): Promise<ResultatEnvoiDevis> {
  const fichier = donneesFormulaire.get('fichierCahierDesCharges') as File | null;

  const donnees = {
    nomComplet: donneesFormulaire.get('nomComplet') as string,
    entreprise: donneesFormulaire.get('entreprise') as string,
    email: donneesFormulaire.get('email') as string,
    pays: donneesFormulaire.get('pays') as string,
    objet: donneesFormulaire.get('objet') as string,
    budget: donneesFormulaire.get('budget') as string,
    cahierDesCharges: donneesFormulaire.get('cahierDesCharges') as string,
    nomFichier:
      fichier && fichier.size > 0 ? fichier.name : 'Aucun fichier joint',
    tailleFichier:
      fichier && fichier.size > 0
        ? `${(fichier.size / 1024).toFixed(1)} Ko`
        : '0 Ko',
  };

  // Simulation d'un délai d'envoi (à remplacer par votre service d'e-mail)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log('Nouvelle demande reçue :', donnees);

  return {
    succes: true,
    message: 'Votre demande a bien été envoyée !',
  };
}
