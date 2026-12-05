import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "/mentions-legales/" },
};

// Les champs [À COMPLÉTER] doivent être remplis avec le salon avant la mise en ligne.
export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales">
      <section>
        <h2>Éditeur du site</h2>
        <p>
          {site.fullName}
          <br />
          {site.address}, {site.city}
          <br />
          Téléphone : [À COMPLÉTER]
          <br />
          Forme juridique et capital : [À COMPLÉTER] · SIRET : [À COMPLÉTER]
          <br />

          Directeur de la publication : [À COMPLÉTER]
        </p>
      </section>
      <section>
        <h2>Hébergement</h2>
        <p>[À COMPLÉTER : nom, adresse et téléphone de l&apos;hébergeur]</p>
      </section>
      <section>
        <h2>Tarifs et avis</h2>
        <p>
          Les tarifs affichés sont ceux pratiqués au salon. La note et le nombre d&apos;avis proviennent de la plateforme Planity, à la
          date indiquée sur le site.
        </p>
      </section>
    </LegalPage>
  );
}
