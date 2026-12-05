# Le Barbiy'O – refonte v2 (session du 01/12/2026)

Ouvrir `phone.html` dans Chrome : la maquette retenue (`story.html`) s'affiche dans un cadre iPhone.

## Décisions prises
- Refaire la DA du site du 30/11 (que le client préfère comme base) en **streetwear**, max de motion design (« mieux trop que pas assez », il dira quoi enlever).
- **Pas de réservation** (retirer Planity partout).
- **On travaille d'abord le mobile.**
- Couleurs : **noir + or** (identité réelle : devanture noire, logo script doré, miroirs baroques) + **rose fluo #FF0F80** en accent (vient du gorille graffiti à coulures devant le salon). Pas de jaune/cyan/orange.
- Il veut quelque chose d'**original**, qui **raconte une histoire**, avec de la **3D animée**.

## Historique des maquettes
- A–D (images) : directions streetwear génériques → « ça fait pas coiffeur ».
- E–G (images) : codes barbier + photos Unsplash → « manque de motion, le site du 30/11 était mieux ».
- `anim.html` : version ordi animée. `m.html` : version mobile animée avec ses photos → « il faut plus original ».
- **`story.html` (en cours)** : une visite racontée en 6 chapitres (rue/gorille → portes → fauteuil + choix de prestation → coupe au scroll avec cheveux rasés → miroir doré « Frais. » → sortie/infos). 3D Three.js : enseigne de barbier qui tourne (glisser pour la faire tourner), ciseaux dorés, pièces. Éclaboussures de peinture au toucher.

## En attente du retour client sur story.html
- Ce qu'il garde / enlève / ajoute.
- Fluidité et performance à tester sur un vrai téléphone.

## À confirmer avec le salon
- Horaires (10h–19h ? Planity 19h / Booksy 20h), compte Instagram `@le.barbiyo` (vu sur la plaque QR), prénoms Sabri / Zak / Obyd, ton « bonne zik ».
- Photos Unsplash (tondeuse, tunnel, salon) = démo uniquement, à remplacer par des photos du salon.

## Étapes suivantes (workflow superpowers)
Maquette validée → design doc court → `superpowers:writing-plans` → intégration dans le vrai projet Next.js (`src/`), en reprenant les animations de `story.html`.
