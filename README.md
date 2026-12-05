# Le Barbiy'O – site vitrine

Site one-page animé pour le barbier Le Barbiy'O (139 av. Rouget de Lisle, Vitry-sur-Seine), avec mentions légales et confidentialité, exporté en fichiers statiques. Construit à partir du modèle de l'Auto-École de la Gare.

**Stack :** Next.js 16 (App Router, export statique) · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion · Lenis.

## Lancer le projet

Node.js est installé dans `~/.local/node` (sa commande est ajoutée au PATH dans `~/.zshrc`).

```bash
npm install       # première fois seulement
npm run dev       # http://localhost:3000, rechargement à chaud
npm run build     # génère le site final dans le dossier out/
npm run lint      # contrôle qualité du code
```

Pour voir le site final : double-cliquer sur « Voir le site (Mac).command », ou `cd out && python3 -m http.server 8080` puis http://localhost:8080.

## Mettre en ligne

`npm run build`, puis déposer **le contenu du dossier `out/`** à la racine de l'hébergement (FTP OVH, Netlify, Vercel...). Aucun serveur Node n'est nécessaire.

Nom de domaine : le salon n'en a pas. Réserver par exemple `lebarbiyo.fr` (vérifier la disponibilité), puis mettre à jour `site.url` dans `src/lib/content.ts`.

## Personnaliser

| Quoi | Où |
|---|---|
| Textes, tarifs, horaires, lien Planity, savoir-faire, équipe, chiffres | `src/lib/content.ts` (un seul fichier) |
| Couleurs et polices | `src/app/globals.css` (bloc `@theme`) et `src/app/layout.tsx` |
| Titre Google, description, données structurées | `src/app/layout.tsx` |
| Image de partage (WhatsApp, Facebook) | `public/og.png` (1200 × 630) |
| Mentions légales | `src/app/mentions-legales/page.tsx` : remplir les champs **[À COMPLÉTER]** |

### Avant la mise en ligne

- [ ] Faire valider les tarifs et horaires par le salon (relevés sur Planity au 30/11/2026 ; Planity indique 19h, Booksy 20h).
- [ ] Remplir les mentions légales (SIRET, téléphone, hébergeur, directeur de publication).
- [ ] Ajouter le numéro de téléphone du salon s'il veut le rendre public.
- [ ] Remplacer les cartes « Photo à venir » de l'équipe par de vraies photos (Sabri, Zak, Obyd).
- [ ] Brancher le formulaire (voir ci-dessous).
- [ ] Ajouter des photos du salon et de coupes (la déco colorée du salon s'y prête).

### Brancher le formulaire « Une question ? »

Le site étant statique, l'envoi passe par un service externe. Dans `src/components/sections/Visit.tsx`, fonction `submit`, remplacer la ligne `// À BRANCHER` par un `fetch` vers :
- **Formspree / Basin / Web3Forms** (gratuit pour de petits volumes, aucune config serveur) ;
- ou un petit script PHP `mail()` sur l'hébergement OVH.

## Architecture

```
src/
  app/            layout (SEO, JSON-LD, curseur, preloader...), page d'accueil, pages légales, sitemap, robots
  components/
    sections/     Hero, Marquee, About, Prices, Skills, Stats, Team, Visit
    SplitText, MagneticButton, TiltCard, Cursor, Preloader, Navbar, ScrollProgress, MobileCallBar, Footer
  hooks/useReveal.ts   révélation au scroll avec stagger (GSAP)
  lib/content.ts       tout le contenu
  lib/gsap.ts          enregistrement GSAP / ScrollTrigger
```

## Choix techniques

- **Pas de Three.js** : le hero affiche une enseigne de barbier en CSS dont les rayures tournent, avec néons et dégradés fluides. Léger, ce qui compte pour Google et sur mobile en 4G.
- **Réservations** : tous les boutons « Réserver » mènent à la page Planity du salon ; aucun avis n'est recopié, la note renvoie vers Planity.
- **Animations** : uniquement `transform` et `opacity`. Lenis est synchronisé sur le ticker GSAP.
- **Mouvement réduit** (`prefers-reduced-motion`) : pas de preloader, de curseur, de smooth scroll ni de pin ; la galerie du savoir-faire devient un défilement horizontal natif.
- **Tactile** : curseur, effet magnétique et tilt désactivés ; barre « Réserver / Itinéraire » fixe en bas d'écran.
- **Accessibilité** : HTML sémantique, lien d'évitement, focus visibles, menus et carrousel utilisables au clavier, titres animés lisibles par les lecteurs d'écran.
- **Transitions de page** : composant React `<ViewTransition>` (API View Transitions du navigateur).
