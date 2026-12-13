# RATZ — site gaming

Site statique HTML / CSS / JavaScript, prêt pour GitHub Pages. Aucun abonnement ni outil payant nécessaire.

## Aperçu local
Ouvre `index.html` dans ton navigateur. Pour les modifications, garde les 4 fichiers dans le même dossier.

## Modifier le contenu sans toucher au design
Ouvre `content.js` avec Bloc-notes ou Visual Studio Code.
- `heroDescription` : texte de la page d'accueil.
- `discordUrl` : colle ton lien d'invitation Discord entre guillemets.
- `games` : liste des jeux.
- `news` : actualités.
- `clips` : vidéos et clips.

Pour ajouter une carte, copie un objet existant dans la liste, sépare les objets par une virgule, puis change les textes. Respecte les guillemets et les virgules.

## Modifier l'apparence
Ouvre `styles.css`. Les couleurs principales sont tout en haut dans `:root` :
- `--bg` : fond du site.
- `--purple` : violet principal.
- `--pink` : violet clair / accent.
- `--surface` : fond des cartes.

## Mettre à jour le site en ligne avec GitHub
1. Ouvre le dépôt GitHub de ton site.
2. Va dans les fichiers du dépôt.
3. Clique sur `Add file` puis `Upload files` (ou remplace les fichiers existants).
4. Envoie `index.html`, `styles.css`, `app.js` et `content.js` à la racine du dépôt.
5. Clique sur `Commit changes`.
6. Attends quelques instants, puis recharge ton adresse GitHub Pages.

Important : le fichier d'accueil doit s'appeler exactement `index.html`. Les quatre fichiers doivent rester ensemble à la racine du dépôt.

## Structure
- `index.html` : structure des pages et sections.
- `styles.css` : couleurs, mise en page et adaptation mobile.
- `content.js` : textes, jeux, actualités, clips et lien Discord.
- `app.js` : affiche automatiquement le contenu et gère le menu mobile.

## À savoir
Cette version est un site vitrine public. Elle n'a pas de comptes utilisateurs, de base de données ni de panneau d'administration. Pour changer le contenu, modifie `content.js` puis republie les fichiers.
