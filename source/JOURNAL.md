# Plume, journal des sessions

Ce dossier garde la source complète de Plume, pour reprendre le travail dans une nouvelle session avec Claude, même si l'ancienne est perdue.

## Les fichiers
* `app.html` est la source unique de l'app. Tout part d'ici.
* `build_artifacts.py` fabrique les deux versions Claude (Jennifer et Marion) à partir de `app.html`.
* `web_build.py` fabrique la version en ligne (`index.html` et `app.js`) à partir de `app.html` et du dossier `web`.
* `web/` contient la connexion Firebase, le service worker, le manifeste, les icônes et les règles Firestore.
* `humeur.html` est le prototype de suggestions selon l'humeur (artefact séparé).

## Où vit l'app
* En ligne sur https://plume-note.web.app (Firebase Hosting, site plume-note, projet plume-13a4f, plan gratuit Spark, aucun moyen de paiement).
* Copie sur https://kaymsl.github.io/plume/ (GitHub Pages, dépôt kaymsl/plume).
* Artefacts Claude « Plume » (Jennifer) et « Plume de Marion ».
* Les données de chaque personne sont dans Firestore, sous data/users/<uid>/, et en cache hors ligne sur l'appareil.

## Pour reprendre dans une nouvelle session
1. Cloner https://github.com/kaymsl/plume et copier `source/` dans un dossier de travail (les scripts attendent /home/claude/semaine, à adapter).
2. Modifier `app.html`, lancer `web_build.py`, copier `index.html` et `app.js` à la racine du dépôt, commit et push.
3. Déployer depuis Cloud Shell avec la commande
   `cd ~ && rm -rf plume && git clone -q https://github.com/kaymsl/plume && cd plume && firebase deploy --only hosting --project plume-13a4f`
4. Vérifier les quotas sur https://console.firebase.google.com/project/plume-13a4f/usage et les donner à Marion après chaque mise à jour.

## Règles de travail voulues par Marion
* Prévenir des quotas et du coût à chaque mise à jour. Ne jamais passer au plan payant Blaze sans son accord.
* Textes de l'app fluides, clairs, sans tirets ni deux points qui font « IA ».
* Chiffres scientifiques uniquement avec une source fiable citée.
* Uniquement des services gratuits, sans carte bancaire.
* Demander l’accord de Marion avant chaque publication (GitHub, Firebase, artefacts).
* Montrer un graphique des quotas à chaque mise à jour.

## Historique
* Agenda pastel, sommeil en cadran (7 h minimum, coucher idéal 22 h à 23 h), objectifs en liste ou en série, carnets de la semaine et du mois, boîte à idées, raccourcis clavier, mode hors ligne.
* Passage en vraie app indépendante avec connexion Google ou lien par mail.
* 7 décembre 2026
  * Palette de couleurs rangée par teintes en dégradé, pois et rayures lisibles sur toutes les couleurs.
  * Palette fermée par défaut, elle s'ouvre en touchant le rond.
  * Vue Jour, Semaine, Mois et Année dans le calendrier.
  * Rond d'humeur en haut qui colore toute l'app, neutre par défaut en clair et en sombre.
  * Bug corrigé, le choix de couleur d'un moment était écrasé en petit rond « Trava ».
  * Vue Année avec les 12 mois, chaque jour occupé coloré par son moment, touche un mois pour la vue Mois ou un jour pour la vue Jour.
  * Zoom en 3 niveaux (Standard, Grand, Très grand) avec la loupe en haut, Ctrl ou ⌘ + Alt + plus ou moins, ou Paramètres puis Apparence. Toute l’interface passe en unités rem pour grandir d’un bloc.
  * Bug de sauvegarde corrigé. Quand l’appareil n’avait pas de copie locale (artefact Claude, nouvel appareil), le guide de bienvenue se relançait avant l’arrivée des données en ligne et pouvait les écraser. Maintenant l’app attend les données en ligne, ne pousse rien avant, et ferme le guide si le compte est déjà prêt.
  * Les moments courts restent dans leur case horaire, texte ajusté sans déborder. Emoji d’humeur centré dans le rond.
  * Sélecteur d’heure maison dans la DA (colonnes Heure et Minutes), à la place de celui du système.
  * Listes de choix (Rappel, réglages) dans la DA de l’app.
  * Lieu sur une couleur (lieu habituel) et sur chaque moment, bouton Itinéraire qui ouvre Plans sur Apple ou Google Maps ailleurs, aussi dans « Et maintenant ».
  * Clic droit sur un moment ouvre ses outils (modifier, dupliquer juste après, copier au lendemain, itinéraire, changer de couleur, supprimer).
  * Barre du calendrier qui reste alignée sans déborder quand la place manque.
  * Le zoom ne touche plus que le calendrier (vues Jour et Semaine) : heures plus hautes et texte des moments plus grand. Loupe placée à côté de Jour, Semaine, Mois, Année.
  * « Vider la semaine » rangé derrière un petit bouton ⋯ dans la gomme, avec une fenêtre de confirmation par dessus l’app.
  * iPhone. Notifications via le service worker (seule voie sur iPhone), demande d’autorisation au bon moment avec l’étape écran d’accueil si besoin, toucher une notification rouvre Plume, rappels rattrapés jusqu’à 30 min au retour dans l’app, son débloqué au premier toucher, pas de zoom automatique sur les champs.
  * Connexion par mot de passe pour celles qui n’ont pas Google (créer un compte, se connecter, mot de passe oublié), à côté du lien par mail.
  * Rappels même app fermée préparés (Worker Cloudflare gratuit + Web Push). Code dans source/push, à mettre en ligne sur le compte Cloudflare de Marion.
  * 8 déc. Écran figé comme une app (pas de zoom ni de glissement de page). Calendrier mobile repensé : bandeau des 7 jours en vue Jour, semaine en liste de cartes, heures plus hautes, outils repliés derrière un bouton, glisser pour changer de jour. Toasts en haut sur mobile, textes des réglages entiers.
  * Nouvel écran de connexion : Google, puis Se connecter ou Créer un compte avec adresse mail et code de vérification à 8 chiffres. Tant que le service de codes n’est pas en ligne, le même écran envoie un lien par mail. Service de codes et mail aux couleurs de Plume prêts dans source/push (Cloudflare + Brevo gratuits).
  * Fichiers versionnés (login.css, boot.js, app.js avec ?v=) et CSS en no-cache, pour que le téléphone prenne toujours la dernière version.
  * Boîte à idées traitée : recadrage carré de la photo de profil (glisser, pincer, curseur), vue Jour mobile qui se place sur l’heure actuelle ou le premier moment, bandeau « Nouvelle version de Plume » pour recharger (version.json).
  * Service Plume en ligne sur Cloudflare (Worker « plume », base D1 « plume », cron chaque minute) : https://plume.marion-massolin.workers.dev. Clés de notification créées par le Worker lui même. Rappels même app fermée branchés. Codes à 8 chiffres activés automatiquement quand SA, BREVO_KEY et SENDER seront ajoutés au Worker.
  * 8 déc. après midi. Défilement mobile réparé (calendrier en pan-y avec la flèche, toucher un moment l’ouvre), plus de défilement automatique, jour affiché gardé si l’iPhone relance l’app, toucher un jour en vue Mois ouvre le jour, sauvegardes automatiques quotidiennes (7 jours, docs bk-0 à bk-6) avec « Revenir ici », recadrage photo (réduire, déplacer, centrer, Recadrer). Compte de Marion passé sur kaymsl22@gmail.com (même UID).
  * 8 déc. soir. Bouton ✨ Ajouter vite sur téléphone (le champ intelligent s’ouvre au toucher et se replie après l’ajout). Vue Jour resserrée sur téléphone : heures vides fines, heures avec un moment grandes, la journée tient presque sur un écran. Haut du calendrier regroupé (flèches autour de la date, vues sur une ligne, Aujourd’hui seulement si on est sur un autre jour), jour actuel entouré, nom entier dans Bonjour. Nouveau compte Google plume.note.app@gmail.com prévu pour envoyer les codes par l’API Gmail.
  * 8 déc. 18h45. Codes de connexion envoyés depuis plume.note.app@gmail.com par l’API Gmail (projet Google « Plume Mail », client « Plume Worker », en production). Le Worker garde l’accès dans D1 (kv gmail-rt), seul GMAIL_SECRET est dans Cloudflare. Brevo reste en secours. Page /gmail/connect pour reconnecter si besoin. Page confidentialite.html ajoutée. Testé, mail bien parti vers kaymsl22@gmail.com.
  * 8 déc. 19h. Mobile : phrase du jour sans saut (écriture et typo), plus de rebond ni de fond visible en dessous, « Auj. » compact à côté de la date, ✨ seul en petit bouton, modes Jour (Journée entière ou Défilement) et Semaine (Vue globale 7 jours sur un écran ou Défilement en cartes), jour du mois ou de l’année ouvert directement avec animation fluide (View Transitions). L’app s’ouvre sur la semaine (sauf reprise dans les 3 h), la vue n’est plus écrasée par la synchro.
  * 8 déc. 19h20. Mon carnet mobile : plus aucun saut. Typo changée sans recharger la zone ni perdre le clavier, champ de note à hauteur fixe (3 lignes, défilement intérieur), couleur pastel par note (8 teintes, bulle par dessus sans décalage, note rangée avec sa couleur).
  * 8 déc. 19h30. Humeurs : Fatiguée = ambiance nocturne bleu nuit (forcée en sombre, lune), Mélancolique = ambiance bleu pâle (forcée en clair). Palettes dédiées (AMB) dans smartTheme.
  * 8 déc. 19h45. Mobile : vue globale de la semaine qui remplit l’écran (hauteur calculée sur l’écran, heures vides fines sans libellé, aucun chiffre superposé). « Mon mur » en bas de Mon espace, mosaïque Pinterest de toutes les phrases (couleur, typo, emoji, photo), apparition en cascade, visionneuse plein écran à feuilleter (glisser gauche droite, glisser bas pour fermer).
  * 8 déc. 19h40. Toasts mobile sur une seule ligne (pilule, texte coupé proprement si trop long). Test de notification : vraie notification système envoyée 5 s après le toucher (le temps de verrouiller ou quitter Plume), son système (silent false, vibration), résultat Apple gardé dans D1 (kv push-last). sw.js v5.
  * 8 déc. 19h55. Vue globale semaine et Journée entière refaites : plage utile seulement (1 h avant le premier moment, 1 h après le dernier, 6 h minimum, 8h à 20h si vide), heures de hauteur égale calculée sur l’écran, chaque heure chiffrée, moments courts 26 px minimum avec césure du nom.
  * 8 déc. 20h. Concentration (Mon espace, façon Forest, dessin original) : durées 15 à 90 min ou pas de 5, plante qui pousse, fane si on quitte Plume plus de 15 s (option), forêt du jour et total semaine, notification de fin (push). 6 sons (Plume ajouté). Son choisi joué quand un rappel arrive app ouverte (message du service worker). 6 icônes d’app (icons/alt, apple-touch-icon et manifest changés, à réinstaller sur iPhone). sw.js v6.
  * 8 déc. 20h10. Crayon mobile : se met en pause après chaque moment dessiné (reste choisi, défilement libre, retoucher pour réarmer), tracé aligné en vue resserrée (Ym). Couleurs sur une ligne défilante. Moment « Éphémère » sans catégorie (c null, eph), petit nom proposé, affichage hachuré.
  * 8 déc. 20h25. Texte intelligent fiabilisé (normQ : tirets longs iPhone, espaces dans les heures, 16h/17h, 16h17h, jusqu’à avec apostrophe typographique, am/pm). Plus aucun saut de page : position gardée à chaque dessin du calendrier et à chaque rendu, plus de recentrage en ouvrant un jour, overflow-anchor none. Aide de la gomme retirée sur mobile. Conflit d’id « focus » corrigé (zone Concentration en focusZ).
  * 8 déc. 23h10. Éphémère devenu un moment modifiable sans catégorie : fiche complète à la création au crayon, couleur propre (e.col, 10 teintes ou hachuré), choix « Éphémère » en tête des catégories dans toute fiche. Toucher un moment quand le crayon est en pause ouvre sa fiche.
  * 8 déc. 23h20. Mobile : appui long (380 ms) sur un moment pour le soulever (vibration, contour), puis glisser pour déplacer, tirer un bord pour étirer ou rétrécir ; relâcher sans bouger ouvre Modifier, Dupliquer, Supprimer. Toucher simple ouvre la fiche, glisser vite fait défiler.
  * 9 déc. 11h. Tâches mobile : Entrée passe à la ligne dans un post-it au lieu de le fermer (insertLineBreak, texte gardé avec ses retours, pre-wrap). Sur ordinateur Entrée ferme toujours, Maj+Entrée passe à la ligne.
  * 9 déc. 13h. Journée entière (vue Jour mobile) : toute la journée de l’heure de réveil à l’heure de coucher sur un écran, chaque heure chiffrée. La vue Semaine garde la plage utile.
