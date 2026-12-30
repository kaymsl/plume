
## 9 décembre 2026, version 7173381d
Liens Google Maps sur les lieux, titres complets dans les créneaux (PC et téléphone), couleur des blocs éphémères appliquée, bouton Valider du mode magique réparé sur iPhone, carte sommeil « Cette nuit » qui revient aux heures habituelles à 4h.
Mode intelligent très élargi (147 phrases testées) avec dates lointaines (20/12/2026, 20 décembre), plusieurs jours d'affilée (du 20 au 23, du lundi au mercredi, pendant 3 jours), fin de répétition (jusqu'au 31 janvier, pendant 2 mois, 10 fois), fautes de frappe (dmain, vendedi, 18.30) et plusieurs moments d'un coup (« et », « puis », « ; »).

## 9 décembre 2026 soir, version {"v": "69e7a84a"}
Mode intelligent qui explique quand il ne comprend pas (ni jour ni heure, heure manquante, date impossible comme 32/13, heure déjà passée, heure hors de la journée, titre long pour un créneau court) avec des idées à toucher, et une deuxième Entrée pour poser quand même.
Section Concentration supprimée. Couleur d'une phrase du carnet appliquée en carte arrondie et sur le fil. Réveil et coucher affichés tous les jours, y compris sur la semaine téléphone (flèche quand l'heure est hors de la vue). Titres des créneaux réduits plutôt que coupés au milieu d'un mot.

## 9 décembre 2026 soir, version {"v": "7cdbe47a"} (grosse mise à jour)
Nouvelle section Mes courses dans Mon espace (visible pour Marion, réglable dans Paramètres) avec panier, quantités, total, total par magasin, groupes par magasin, cocher ce qui est dans le sac, Courses terminées, liste réutilisable Mes produits avec 16 produits DM de base (photo, prix, nom en français), recherche en direct, bouton DM pour chercher sur dm.de, ajout manuel, appui long pour modifier, Annuler partout, aucun saut d'écran.
Extension Chrome « Plume, ajouter à mes courses » (plume-extension.zip) qui lit le produit de la page (DM, Leclerc, Lidl, autres) et l'envoie via le Worker (routes /shop/add et /shop/take, clé personnelle hachée, table shop dans D1).
Tâches qui ne se ferment plus pendant la frappe (le rafraîchissement toutes les 30 s réécrivait la liste), retour à la ligne natif sur téléphone.
Description d'un moment affichée seulement au survol du (i), plus dans le bloc.
Sommeil revenu à la vue heures habituelles avec le bouton Ajuster (image de nuit) pour changer seulement cette nuit, interrupteur agenda visible.

Version {"v": "2fb1d7e4"} : Coucher à gauche, Réveil à droite dans la carte sommeil.

## 9 décembre 2026 nuit, version {"v": "bc136f50"}
Tâches, la touche Entrée passe à la ligne aussi sur PC, la note ne se ferme plus.
Courses, l'extension ajoute dans Mes produits (plus au panier). Photos entières et sans clignotement. Prix à l'unité et total par ligne. Mes listes (ex. Courses du mois) créées par Marion avec produits et quantités, en un geste au panier. Liens magasins DM, Lidl FR, Leclerc FR avec la recherche, Woolworth et Penny vers leur prospekt (pas de recherche en ligne chez eux). Extension 1.1.

Version {"v": "f0aed153"} : Courses visibles d'office sur le compte de Marion. Mise en ligne automatique via GitHub Actions (Workload Identity, sans clé).

Mise en ligne automatique opérationnelle (scripts/deploy.mjs, GitHub Actions, Workload Identity). Chaque push sur main publie l'app, plus besoin de Cloud Shell.

## Version 2.1, 9 déc. 2026, 22h27
Numéro de version visible en bas des Paramètres. Il augmente à chaque mise à jour publiée (source/vnum.json, source/bump.py).

## Version 2.2, 9 déc. 2026, 22h36
Mode magasin plein écran (cocher en touchant, reste à payer, barre, filtre magasin, écran allumé, Courses terminées). Produits du panier visibles dans Mes produits avec pastille, retoucher ajoute un. Ordre des produits stable. Extension expliquée PC et Mac.

## Version 2.3, 9 déc. 2026, 22h46
Toucher un produit le met au panier, retoucher l'enlève. Retirer du panier ne supprime jamais le produit. Suppression définitive seulement par appui long dans Mes produits.

## Version 2.4, 9 déc. 2026, 23h08
Extension Plume proposée dans Paramètres, Agenda (bouton Installer). Boutons des lignes de réglages élargis.

## Version 2.5, 9 déc. 2026, 23h23
Minutes de 5 en 5 dans le choix de l'heure, saisie libre (18h37), l'heure de fin suit le début en gardant la durée.

## Version 2.7, 9 déc. 2026, 23h56
Copier/coller d'un moment (appui long ou clic droit, puis toucher les créneaux, Terminer ou Échap). Plusieurs rappels par moment (rems), rappel sur mesure, une notification par rappel.

## Version 2.10 · 20 déc. 2026, 18h01
- Le Fil : nouvel onglet public en direct (posts texte, photo du jour, GIF par lien GIPHY, vidéo 10 s filmée ou importée), réactions, réponses en fil, masquer une personne, retirer ses posts. Tout s'efface à minuit (heure de Paris). Serveur : routes /wall/* du Worker Cloudflare, jeton Firebase vérifié, tables D1 wall, wall_media, wall_react.
- Mon mur reste privé, bouton « Partager dans le Fil » dans la visionneuse.
- Langues : français, anglais, espagnol, allemand (Paramètres › Apparence › Langue). Traduction à l'écran, les données ne changent pas. Saisie rapide comprise dans les 4 langues.
- Visionneuse du mur : plus de cartes superposées pendant le défilement, la page ne bouge plus derrière.
- Sécurité des données (ex 2.8, jamais publiée) : Mes couleurs ne supprime plus les moments éphémères, doublons exacts seulement, copies de secours automatiques (safe), synchronisation fusionnée à trois sources.
- Tests : 147/147 saisie rapide, t8 à t31 tous bons, Fil testé à deux comptes (30/30).

## Version 2.11 · 20 déc. 2026, 18h17
- Page d'accueil (land.js, login.html, login.css) quand on n'est pas connectée : présentation, fonctions, installation iPhone, notes de mise à jour lues dans updates.json (à compléter à chaque version). Connexion sur fond aurore boréale animé (canvas), bouton Accueil.
- Étirer et déplacer un moment suit le pointeur au pixel près, l'heure s'arrondit au relâchement. L'agrandissement au survol attend 0,55 s et disparaît dès qu'on attrape le moment.
- Image Instagram d'une phrase du mur (story 1080×1920, post 1080×1350), partage natif sur iPhone, sinon téléchargement.
- Guide de Mon espace : il se relançait en boucle (clignotement), corrigé ; il attend aussi la fermeture de la fenêtre des rappels. Carte Mes objectifs plus étirée.
- La mise en ligne se déclenche aussi pour les fichiers .js, .json et .css.

## Version 2.12 · 20 déc. 2026, 18h33
- Fil façon Threads : avatar et fil vertical, heure de publication, « Ferme à 00h00 », cœur animé, réponses et réactions en icônes, moins de texte. Polices Fontshare (Satoshi, Clash Display, Gambetta, Cabinet Grotesk) chargées à l'ouverture du Fil.
- Écran « Nouveau fil » : icônes photo, GIF, vidéo, filmer, dessin au doigt (wDrawSheet), police, couleur en ronds. Post coloré en grand si sans image.
- Recherche de GIF dans l'app via le Worker (/gif/search, clé GIPHY_KEY à ajouter en secret Cloudflare).
- Page d'accueil : téléphone lisible en mode sombre, aurore animée derrière le haut, section Fil animée, gestes animés.
- Le serveur (worker.js) avec /wall/* et /gif/search est dans le dépôt, il reste à le déployer sur Cloudflare.

## Version 2.13 · 21 déc. 2026
- Fil sans sauts : mise à jour post par post (wPostHTML, wHash), la page garde sa place, les médias déjà chargés sont réutilisés, images en 4:5, retour à la même place à la fermeture d'une fenêtre.
- Photos de profil dans le Fil (route /wall/av et /wall/a/<uid> du Worker, envoi automatique de st.avatar en 128 px).
- Réactions : 16 émojis plus une ligne de 12 chats ; le serveur accepte tout émoji.
- Worker déployé à la main par Marion (copier-coller dans l'éditeur Cloudflare) ; clé GIPHY_KEY ajoutée en secret.

## Version 2.14 · 21 déc. 2026
- GIF : la liste défile enfin (conteneur de défilement séparé des colonnes) et charge la suite en bas.

## 2.16 (21 décembre 2026)
- Plume privée : inscription seulement avec le code de parrainage à 6 chiffres d’une personne déjà inscrite (KAY et JENN ont chacune leur code dans Paramètres › Profil). 30 essais ratés par heure au plus.
- Fil : messages vocaux (1 min), archives des 30 derniers jours, photo de profil en grand au toucher, fermeture des fenêtres en douceur sans saut de la page.
- Serveur : lecture par morceaux (Range) pour les vidéos et vocaux sur iPhone, colonne dur, routes /member, /member/join, /wall/days.
- Tutoriel de l’agenda refait : il marche sur téléphone, montre la boîte à outils, les couleurs, puis chaque réglage d’un moment.
- Tests : t42 (16), t43 (8), t44 (24), tutoriel téléphone et ordinateur, t8, t11, t28, t38, t40, t41, qa 147.

## 2.17 (22 décembre 2026)
- Menu d’un moment (appui long) en 4 icônes rondes : modifier, copier, dupliquer, supprimer.
- Sommeil : le bouton réglages ouvre une fenêtre (coucher, réveil, week‑end, affichage dans l’agenda) ; toucher Coucher ou Réveil l’ouvre aussi. L’ancien panneau caché en bas de la carte est retiré.
- Image Instagram : éditeur avec aperçu en direct, styles Grain, Photo, Nuit, Note (grain sur l’image), texte modifiable, date au choix, Story ou Post, bouton Partager.
- Tests : sl (9), t45 (3), lift, t41, qa 147.

## 2.18 (22 décembre 2026)
- Boîte à outils : bouton micro « Dis‑le à Plume ». On écrit ou on dicte (dictée du navigateur si disponible, sinon micro du clavier), Plume montre le ou les moments prévus avec date, heure et conflits, puis on valide.
- Image Instagram : 6 fonds en ronds (Auto aux couleurs de la photo, Photo, Aurore, Sable, Nuit, Note), 8 typographies (Classique, Moderne, Élégante, Éditorial, Forte, Machine, Manuscrite, Néon).
- Archives du Fil : chaque jour en carte (date, Hier ou jour de la semaine, nombre de posts).
- Accueil et connexion : fond soyeux WebGL (Soie en clair, Soie nuit sur la connexion), qui suit le doigt ; l’ancien dessin reste en secours.
- Tests : ls (5), t45 (4), t46, t35, qa 147.

## 2.19 (22 décembre 2026)
- Matière « Verre liquide » par défaut : fond pastel fixe (teinté par la couleur de l’app), cartes, onglets, segments, fenêtres et boutons translucides avec flou, reflets et liseré clair ; version sombre. Réglage Paramètres › Apparence › Matière (Verre liquide ou Classique).
- Tests : glass (clair, sombre), sl, qa 147.

## 2.20 (23 décembre 2026)
- Agenda : la colonne des heures s’élargit avec la taille du texte (32, 37, 42 px sur téléphone), libellés sans retour à la ligne ; plus d’heures coupées (« l1h »).
- Choix de l’heure : toucher une heure ne redessine plus la fenêtre, la colonne glisse en douceur ; ouverture centrée sans animation.
- 62 textes d’aide raccourcis dans toute l’app (style plus direct).
- Accueil du site : démo à toucher « Écris ta semaine, Plume la range » (analyse jour et heure, pose le moment dans une semaine miniature).
- Tests : hl2 (6 cas), tp, t46, tut3, ls, t31, sl, qa 147.

## 2.21 (23 décembre 2026)
- Journal des connexions (admin seulement, Paramètres › Profil) : ouverture de l’app (une fois par personne et par jour), code envoyé, mauvais code, adresse inconnue, refus sans parrainage, inscription, trop d’essais. Table auth_log, gardée 30 jours, route /admin/log réservée à l’admin.
- Page confidentialité : paragraphe « Connexions ».
- Tests : t47 (8), t48 (3), t42 (16), qa 147.

## 2.22 (29 décembre 2026)
- Vue globale de la semaine (téléphone) : plage du réveil le plus tôt au coucher le plus tard de la semaine (wakeOf, bedOf), élargie aux moments qui dépassent ; auparavant 6 h autour de l’heure actuelle quand la semaine était vide.
- Lueur d’aube (pêche) la première heure après le réveil et lueur du soir (lilas) la dernière heure avant le coucher, dans toutes les vues horaires.
- Tests : vg, hl2, tut3, qa 147.

## 2.23 (29 décembre 2026)
- Fiche d’un moment : Groupe (avec les couleurs d’Éphémère), Rappel et Répéter deviennent des menus repliés avec résumé du choix et coche ✓ ; le guide pointe ces menus.
- Choix de l’heure : minutes de 00 à 59, champ « Taper » avec clavier complet.
- Brouillon : la fiche ouverte est gardée (localStorage plume-edraft) et rouverte si l’iPhone recharge Plume, effacée à la fermeture.
- Lieu : un lien Google Maps (ou Apple Maps, Waze) est accepté, l’itinéraire et « Voir sur Maps » l’utilisent, le nom du lieu s’affiche à la place du lien.
- Tests : ed (16), tut3, qa 147.

## 2.24 (29 décembre 2026)
- Début de l’agenda dynamique (adjStart) : une heure avant le réveil le plus tôt des jours affichés, ou au premier moment plus matinal ; jamais plus tard que l’heure de début réglée. Vue globale de la semaine alignée.
- Tests : wk (6 cas), ed, hl2, qa 147.

## 2.25 (29 décembre 2026)
- Plage horaire : de 1 h avant le réveil le plus tôt à 1 h après le coucher le plus tard des jours affichés (plafond minuit), élargie aux moments qui dépassent ; plus de limite par l’heure de début réglée. Vue globale de la semaine identique.
- Fiche : l’enregistrement ne coupe plus un moment aux heures affichées (0 h à 24 h).
- Tests : wk (8 cas), ed, tut3, qa 147.

## 2.26 (30 déc. 2026)
- Règle des 30 min : réveil à 6h45 → l’agenda démarre à 6h ; coucher à 22h30 → finit à 23h.
- Suppression des lueurs lever/coucher (trop chargé).
- Fond Verre liquide plus calme.

## 2.27 (30 déc. 2026)
- Plus aucun dégradé : style Classique par défaut (migration unique sk26), écran de chargement uni.
- Site : animations de fond retirées, fonds pastel unis, carte de connexion blanche.

## 2.28 (30 déc. 2026)
- Courses : photo par glisser‑déposer (fiche, tuile, ligne) et par collage (Ctrl+V, bouton Coller iPhone).
- « Prix à inscrire » cliquable, ouvre la fiche sur le prix.
- Extension 1.2.0 : prix rempli seulement si sûr (JSON‑LD unique en EUR, méta, DM) ; sinon case vide + suggestion à valider.
