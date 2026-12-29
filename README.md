# Mon Congélateur — PWA

Application web progressive installable sur Android, utilisable hors connexion.

## Lancer en local
Un service worker ne fonctionne pas depuis `file://`. Il faut servir le dossier via HTTPS ou localhost.

Exemple avec Python :
```bash
python -m http.server 8000
```
Puis ouvrir `http://localhost:8000` sur l'ordinateur.

## Publier pour Android
1. Décompresser le dossier.
2. Publier son contenu sur un hébergement HTTPS (par exemple GitHub Pages, Netlify ou votre hébergement).
3. Ouvrir l'URL dans Chrome sur Android.
4. Menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil ».

## Fonctions incluses
- Ajouter, modifier et supprimer des fiches.
- Nom obligatoire ; quantité obligatoire et >= 0.
- Unités : unité, sac, part, g, kg.
- Date d'entrée par défaut à aujourd'hui.
- DLC calculée selon le type, avec saisie manuelle facultative.
- Catégories et durées configurables.
- Congélateur à tiroirs ou coffre, emplacements configurables.
- Liste triée par DLC, recherche partielle par nom.
- Quantité ajustable rapidement, y compris à zéro.
- Export/import JSON.
- Cache hors connexion.

## Données et synchronisation
Les données sont actuellement stockées localement dans le navigateur de chaque appareil. L'export/import permet de transférer une sauvegarde manuellement. La synchronisation automatique entre plusieurs appareils nécessite un backend cloud et une configuration de compte (par exemple Supabase ou Firebase) ; elle n'est pas activée dans cette version.
