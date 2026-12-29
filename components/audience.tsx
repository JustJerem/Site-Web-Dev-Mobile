/**
 * Mesure d'audience : Umami, sans cookie. Script commun à tous les sites : dossier umami/ du dépôt Butterfly.
 */
export function AudienceScript({ lang }: { lang: string }) {
  return (
    <script
      defer
      src="https://stats.jeremieguillot.com/mesure.js"
      data-site="82eecdae-4e37-453e-8ced-fb294d1d5429"
      data-domaine="jeremieguillot.com"
      data-langue={lang}
    />
  );
}
