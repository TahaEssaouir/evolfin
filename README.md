# Evolfin

Landing page française pour le cabinet Evolfin, réalisée avec Next.js App Router, TypeScript, Tailwind CSS, Framer Motion et GSAP ScrollTrigger.

## Démarrage

```sh
npm install
npm run dev
```

Ouvrir http://127.0.0.1:3001. Pour la production : `npm run build`, puis `npm start`. Le projet peut être importé dans Vercel comme une application Next.js.

## Contenu et design

- Palette : anthracite #2B2B2B, blanc #FFFFFF, bleu électrique #2F6BFF, avec des nuances plus sombres pour les fonds.
- Trois visuels fournis dans `public/images`.
- Contenu métier repris et réorganisé depuis https://evolfin-a.vercel.app/ : risque de change, trade finance, approche, secteurs et contact.
- Animations d’entrée et de défilement GSAP ; menus, onglets et accordéons Framer Motion. Respect de `prefers-reduced-motion`.
- Navigation mobile, onglets de services, détails déroulants et FAQ accessibles.

## Contact

Le formulaire valide les champs puis prépare un lien email vers contact@evolfin.com. Le visiteur doit ouvrir sa messagerie et envoyer le message. Aucun envoi automatique, stockage ou service de collecte n’est configuré. Pour un envoi direct, brancher un service email côté serveur avec ses variables d’environnement. Ne jamais mettre de clé dans le code client.

Le site n’affiche pas de cours en temps réel. Les graphiques sont des illustrations. Aucun déploiement du site Vercel existant n’est effectué par ce projet local.
