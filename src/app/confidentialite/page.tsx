import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "/confidentialite/" },
};

export default function Confidentialite() {
  return (
    <LegalPage title="Confidentialité">
      <section>
        <h2>Données collectées</h2>
        <p>
          Le formulaire de contact recueille votre prénom, votre téléphone et votre message. Ces données servent uniquement à vous
          répondre. Elles ne sont ni vendues ni cédées. Les réservations se font sur Planity, qui applique sa propre politique de confidentialité.
        </p>
      </section>
      <section>
        <h2>Durée de conservation</h2>
        <p>Un an à compter du dernier contact.</p>
      </section>
      <section>
        <h2>Cookies et mesure d&apos;audience</h2>
        <p>
          Ce site ne dépose aucun cookie publicitaire ni de mesure d&apos;audience. Si un outil de mesure ou de publicité est ajouté,
          un bandeau vous demandera votre accord au préalable.
        </p>
      </section>
      <section>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez accéder à vos données, les corriger ou les faire supprimer en contactant le salon au {site.address},{" "}
          {site.city}. Vous pouvez aussi saisir la CNIL (cnil.fr).
        </p>
      </section>
    </LegalPage>
  );
}
