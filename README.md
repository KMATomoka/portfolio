# Portfolio — Noa Chalumeau

Portfolio d'étudiant en BTS SIO option SLAM, en HTML / CSS / JavaScript simple (aucun framework).

En ligne : https://kmatomoka.github.io/portfolio/

## Organisation des fichiers

```
index.html              Page d'accueil (à propos, parcours, BTS, projets, stages, expérience, veille, attestations, contact)
pages/                  Pages de détail
  projet-1.html … projet-4.html
  stage-centrale-digitale.html
  stage-ims-on-line.html
  veille.html
css/style.css           Tout le style (thème clair/sombre automatique)
js/script.js            Menu mobile + agrandissement des captures
assets/
  img/
    profil.jpg
    projets/projet-N/   miniature.png, base-de-donnees.png, capture-1.png …
    stages/<stage>/     logo, captures
    experience/         photos Intermarché
    veille/             captures Feedly
    attestations/       logos Pix, ANSSI, CNIL
  docs/
    cv.pdf
    rapports/           comptes rendus des projets et rapports de stage
    attestations/       attestations en PDF
```

## Modifier le site

- Changer un texte : ouvrir le fichier `.html` concerné et modifier le texte.
- Ajouter une capture à un projet : déposer `capture-8.png` dans `assets/img/projets/projet-N/` et ajouter une ligne `<img src="../assets/img/projets/projet-N/capture-8.png" alt="…">` dans la `gallery` de la page.
- Mettre à jour le CV : remplacer `assets/docs/cv.pdf`.

Chaque `git push` sur `main` met le site à jour en une minute environ (GitHub Pages).
