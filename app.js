/* langues : français, anglais, espagnol, allemand. Le texte de l'app est traduit à l'écran, les données restent telles quelles */
const LANGS=[['fr','Français'],['en','English'],['es','Español'],['de','Deutsch']];
let LANG=(()=>{try{const v=localStorage.getItem('plume-lang');return ['en','es','de'].includes(v)?v:'fr'}catch(e){return'fr'}})();
const I18={"k":["+ Article","+ Nouvelle couleur","+ Nouvelle liste","+ Objectif",", chaque étape une fois, comme les modules d’une formation.",", à cocher chaque fois que tu le fais, comme 2 séances de sport par semaine. Touche un exemple pour l’essayer.","Abandonner","Active","Active tes rappels","Adresse","Afficher le week‑end","Afficher mon réveil et mon coucher dans l’agenda","Affirmée","Agenda","Agenda remis","Agenda remis comme le","Agrandir les heures","Ajoute un produit d’un site en un clic.","Ajoute une étape puis Entrée","Ajouter","Ajouter 30 min de trajet avant et après","Ajouter depuis Chrome","Ajouter des photos","Ajouter ma photo","Ajouter un emoji","Ajouter une capture","Ajouter une photo","Ajouter une tâche","Ajouter une étape","Ajouter vite","Ajouter vite, ex. Musée jeudi 10h 18h","Ajouter à ma cagnotte","Ajouter, ex. Sport jeudi 18h","Ajouté à ta cagnotte","Ajuster","Ajuster à l’écran","Alertes sur l’écran","Aller à une date","Amoureuse","Animations","Annuler","Année","Apaisée","App sur ton Mac","Apparence","Arrondie","Arrêter","Au panier","Aucun","Aucune couleur pour l’instant.","Aucune idée pour l’instant.","Aujourd’hui","Autorise la caméra pour filmer une réaction.","Autoriser","Autre couleur","Avancer","Avancer (Ctrl ou ⌘ + Maj + Z)","Avec un son doux, tant que l’app est ouverte.","Bien dormir, ce que dit la science","Bienvenue","Bienvenue dans Plume","Bonjour","Boutique","Boutique · chaque semaine","Boutique, à 14h","Bravo, une de moins","Bulle","Calendrier Apple","Calendrier en zoom","Carillon","Carnet plus ancien","Carnet plus récent","Ce créneau est déjà pris","Ce créneau est déjà pris, rien n’a bougé","Ce fichier n’est pas une sauvegarde","Ce moment se répète","Ce que je retiens","Ce que je veux atteindre","Ce que tu aimerais, ce qui te gêne, ce qui manque…","Ce que tu veux retenir","Certains jours","Cette couleur sert déjà dans ton agenda","Cette nuit","Cette nuit, autre chose ?","Cette sauvegarde est illisible","Cette tâche","Changer la couleur de cette couleur","Changer la photo","Changer ma photo","Une couleur pour chaque partie de ta vie.","Chaque petit revenu compte.","Chargement…","Charger l’extension non empaquetée","Chercher un produit","Choisir le livre","Choisis au moins un produit","L’app prend la couleur de ton humeur.","Ciel","Clair","Classique","Clé copiée","Coche à chaque fois que c’est fait","Cocher","Colle le lien d’un GIF GIPHY","Collé","Combien de fois","Comme d’habitude","Comme mon appareil","Concentrée","Continuer","Copie posée","Copier","Copier au lendemain","Copié, colle‑le dans un fichier .ics","Copié. Touche un créneau pour coller","Coucher","Coucher plus tard, réveil plus tôt ou plus tard, seulement pour cette nuit. Ton agenda suit tout seul, et à 4h du matin tes heures habituelles reviennent.","Couleur","Couleur changée","Couleur de la note","Couleur de l’app","Couleurs assorties","Cours","Courses du mois","Courses terminées","Courses terminées ✓","Courses terminées, bravo","Crayon","Cristal","Crème","Créer","C’est parti","Dans GIPHY, touche Partager puis Copier le lien.","Dans le Fil du jour","Dans le sac","Dans l’agenda","Date","Dates clés de l’année","Description","Deux façons de cocher.","Données","Doublons","Douce","Dupliquer","Dupliquer juste après","Dupliquer, ou Alt + glisser","Dupliqué juste après","Dupliqué à","Durée","Durée d’un nouveau moment","Début","Début de journée","Décocher","Déjà pris par","Déplacé pour ce jour seulement","Désélectionner","Effacer","Effacé","Effacé. Tu as la gomme en main","Garde‑la pour toi.","En magasin","En savoir plus","En savoir plus sur le sommeil","Encre","Enregistrer","Envoyer","Envoyer mes dispos","Espace en ligne plein, retire des photos","Et maintenant","Ex. Appeler maman, pause, RDV…","Ex. Faire du sport","Ex. Lancer ma boutique","Export impossible ici","Exporter","Extension Plume pour Chrome","Extraire tout","Faire 2 séances de sport par semaine","Glisse la lune et le soleil.","Fait, bravo","Famille","Fatiguée","Fermer","Fermer le mode magasin","Fil","Fin","Fin de journée","Finaliser 2 modules de formation","Un objectif, des petites étapes.","Fière","Flèche","Flèche, pour sélectionner et naviguer (V)","Framboise","Fusionne les moments identiques posés deux fois.","GIF par lien","Garder","Glisse dans l’agenda","Glisse dans l’agenda, de l’heure de début jusqu’à l’heure de fin. Un simple toucher pose une heure.","Glisse pour placer, pince pour zoomer.","Glisse pour copier, touche pour doubler.","Gomme","Gomme les moments, ou trace un cadre pour en effacer plusieurs.","Goutte","Grand","Harpe","Heure","Heure de départ sur les trajets","Heures différentes le week‑end","Icône de l’app","Idéal entre 22h et 23h","Idées et aide","Image illisible","Installer","Je coche chaque fois que je le fais","Je coche chaque étape une fois","Jeudi, 10h à 18h","Jour","Jour de l’an","Journée entière","Journée entière à l’écran","Jours fériés","Joyeuse","Jusqu’au","Un moment à part, sans groupe.","J’ai compris","J’allège la vidéo…","La caméra n’est pas disponible ici. Choisis une vidéo de ta galerie.","La dernière","La flèche sert à toucher, déplacer et sélectionner. Le crayon sert à dessiner un moment. Prends le crayon.","La semaine commence le","Le Fil du jour","Le finir","Agrandit les heures en vue Jour et Semaine.","Les petits mouvements doux de l’app.","Les sauvegardes en ligne arrivent dès que tu es connectée","Lien du produit","Liens et vidéos","Lieu","Lieu habituel, facultatif (ex. 12 rue des Lilas, Strasbourg)","Lilas","Lire 1 livre ce mois‑ci","Lire la moitié","Liste supprimée","L’app Mac doit autoriser l’overlay","Ma cagnotte","Ma couleur à moi","Ma phrase du jour…","Ma semaine en heures","Machine","Magasin","Manuscrite","Marche avec Chrome, Brave et Edge, sur Mac comme sur PC. Safari n’est pas pris en charge.","Marquer acheté","Masquer","Me le rappeler à","Mes couleurs","Mes courses","Mes heures habituelles","Mes idées envoyées","Mes liens et vidéos","Mes listes","Mes objectifs","Mes produits","Mes sauvegardes","Mes tâches","Mes étapes","Mini fenêtre flottante","Minuit","Minutes","Mode développeur","Mode magasin, je coche en direct","Modifier","Modifier l’objectif","Module 1","Module 2","Moins","Mois","Mois précédent","Mois suivant","Moment supprimé","Moment éphémère posé","Mon carnet","Mon compte","Mon espace","Mon humeur","Mon humeur, change la couleur de l’app","Mon objectif","Mon objectif · 3h sur 4h","Mon panier","Mon profil","Mon sommeil","Mon énergie","Montant","Mélancolique","Mémoire pleine, retire une photo","Même heure chaque jour","Nettoyer","Neutre","Nom","Nom, ex. Sport","Note ta première tâche","Ton énergie, chaque soir.","Notification dans 5 secondes 🔔","Nouvel objectif","Nouvelle clé","Nouvelle clé, recolle‑la dans l’extension","Nouvelle liste","Nouvelle version de Plume","Noël","Nuit","Numéro de la semaine","Objectif atteint, bravo","Objectif supprimé","On démarre","Options","Ou en minutes","Ou choisis une humeur, en haut.","Outils","Ouvre Chrome, Brave ou Edge et tape","Ouvre le fichier, puis « Tout ajouter » dans Calendrier","Ouvrir","Ouvrir l’agenda","PC Windows","Page blanche","Panier vide. Touche un produit plus bas pour l’ajouter.","Panier vidé","Paramètres","Partage quelque chose avec tout le monde…","Pas assez de place ici","Pas de place juste après","Pas de place juste à côté pour la copie","Pas de trajet","Pas encore de réponse. Sois la première.","Première copie dès ton prochain changement.","Passer en défilement","Passer le guide","Pause","Perso","Personne n’a encore posté aujourd’hui. Lance le Fil du jour avec une phrase, une photo ou une vidéo.","Photo","Photo du jour","Phrase de la semaine","Phrase du jour","Phrase supprimée","Pleine d’énergie","Une copie par jour, gardée 7 jours.","Une notification douce avant chaque moment.","Ton prénom, ta photo.","Plus","Plus d’options","Plus tard","Pointillés","Police","Pose ton premier moment","Poser","Pour quand","Pour quoi","Pour tous mes trajets","Pourquoi ce lien","Prendre mon panier actuel","Privé","Produit","Profil","Proposer une idée, tutoriel","Prospekt, pas de recherche en ligne","Précision du glisser","Précédent","Précédente","Prénom","Prénom, photo, compte","Public","Publier","Pêche","Quoi de neuf aujourd’hui ?","Raccourcis clavier","Rappel par défaut","Rappels","Rappels et sons","Rayures","Recadre ta photo","Recadrer","Remettre","Remettre dans le panier","Rendez‑vous","Renommer, changer, ajouter, supprimer.","Repos","Reste","Retirer","Retirer du panier","Retirer la photo","Retirer ma photo","Retiré de ta cagnotte","Retour","Retour au neutre","Retour aux paramètres","Retour en arrière","Retour à tes heures habituelles","Revenir en arrière","Revenir en arrière (Ctrl ou ⌘ + Z)","Revenir ici","Revenir à mes heures habituelles","Revoir","Revoir comment tout marche, pas à pas.","Revoir toutes les personnes masquées","Rien de posé sur cette période.","Rien de prévu","Rien de tel dans tes produits. Cherche‑le sur un site ci‑dessus, ou","Rien à annuler","Rien à refaire","Rien à vider ici","Rose","Réaction vidéo","Réglages","Réglages du sommeil","Réinitialiser","Réinitialiser l’app","Répondre","Réponse retirée","Réponses","Répéter","Rétabli","Réveil","Réveil à","Réveillon du Nouvel An","Réveillée à l’heure","Rêveuse","Dans le Dock, avec de vraies notifications.","Saisie rapide","Sans nom","Sauge","Sauvegarde copiée","Sauvegarde dans un fichier","Trop de photos pour sauvegarder. Retires‑en une ou deux.","Sauvegarde impossible ici","Sauvegarde prête","Sauvegarde, export, installation","Sauvegarder","Sauvegardes automatiques","Sauvegardé sur cet appareil","Se déconnecter","Selon l’écran","Semaine","Semaines","Sereine","Set de press‑on, tirage photo…","Si je quitte Plume, ma plante fane","Si tu dors mal depuis longtemps, parles‑en à ton médecin.","Silence","Sinon, des heures plus hautes et un défilement.","Sinon, le nom du site","Sinon, seulement la durée. L’heure reste visible en touchant le trajet.","Sites","Sombre","Son","Son de tes rappels","Son, volume, alertes","Sport","Sport jeudi 18h","Suivant","Suivante","Supprimer","Supprimer cette phrase","Supprimer de mes produits","Supprimé de Mes produits","Sur iPhone, ajoute d’abord Plume à l’écran d’accueil.","Sur iPhone, l’icône change quand tu ajoutes à nouveau Plume à l’écran d’accueil.","Ta boîte à outils","Ta clé Plume","Ta photo est facultative.","Ta phrase, ton humeur, ta photo du jour…","Taper une heure","Taper, ex. 18h37","Temps de trajet autour du travail","Tendre","Terminer","Terminé","Tes cases se vident toutes seules chaque lundi.","Tes couleurs","Tes moments à venir, dans Calendrier.","Tes objectifs","Tes phrases viendront se poser ici, comme un tableau d’inspiration.","Thème","Thème, couleur, texte, animations","Titre","Trois étapes, et c’est prêt.","Ton compte, une boutique, une expo, une vidéo qui t’inspire.","Ton humeur du moment","On la lit pour la prochaine mise à jour.","Ton prénom","Ton rythme","Touche le crayon","Touche pour ajouter. Appui long pour modifier.","Touche pour recharger","Touche pour cocher. L’écran reste allumé.","Touche un rond pour choisir sa teinte et son motif. Ajoute un lieu pour ouvrir l’itinéraire en un geste. La petite voiture ajoute 30 min de trajet avant et après.","Touche une idée, ou Entrée pour poser quand même.","Tout effacer et repartir comme au premier jour.","Tout est acheté","Tout est gardé sur cet appareil. Connecte‑toi à ton compte Claude pour retrouver ton agenda partout.","Tout est prêt, à toi de jouer","Tout le monde sur Plume le verra, jusqu’à minuit.","Tout ton agenda, dans un fichier.","L’app prend une teinte de ta couleur.","Trajet","Trajet 30 min","Travail","Trop lourde, refais-la plus courte.","Très grand","Tu ne verras plus ses posts sur cet appareil","Tu voulais dire","Tutoriel","Tâche supprimée","Tâches","Télécharge l’extension. Dans Téléchargements, fais un clic droit sur le fichier .zip puis","Télécharger","Un de moins","Un de plus","Un petit nom ?","Ton moment en cours, toujours visible.","Une autre, ex. Musée, Boutique…","Une copie chaque jour, gardée 7 jours en ligne.","Une idée pour améliorer Plume ?","Une liste","Ton panier et son total, dans Mon espace.","Une série","Une étape avant les rappels","Uni","Valider","Vendre mes 3 premières créations","Vider","Vider cette semaine…","Vider le panier","Voir","Voir toute la boîte à idées","Voir toute la journée","Voir ↗","Volume","Vue globale","Vue à l’ouverture","Vue, journée, trajets, fériés, couleurs, courses","Week‑end","Zoom du calendrier","Zoom du calendrier standard, touche pour changer (Ctrl ou ⌘ + Alt + plus ou moins)","ajoute‑le","ajustée","au moins 7 heures","au total","aux mêmes heures","ce mois‑ci, sur 300 €","cette semaine","coche tes matins","courte sieste","de sommeil","décalage horaire social","en haut à droite, clique sur","entre 22h et 23h","et choisis le dossier","ex. Courses du mois","facultatif","freinait la mélatonine","férié","jours","libres aujourd’hui","marche mieux qu’un réveil tardif, car ton heure de lever ne bouge pas. Dans une étude,","min","mélatonine","par mois","par semaine","ton temps, en douceur","touche pour en choisir plusieurs","touche un jour","Ça se stabilise","Écris quelque chose ou ajoute une image","Écris ta première phrase, elle viendra se ranger ici.","Élégante","Éphémère","Éphémère, sans couleur ni catégorie","Étape","Étape retirée","↺ Caméra","⌘ ou Ctrl + Z revenir · ⌘ ou Ctrl + Maj + Z avancer · Ctrl + Y avancer · ⌘ ou Ctrl + Alt + plus ou moins zoomer · ⌘ ou Ctrl + K ajouter vite · ⌘ ou Ctrl + , paramètres · V flèche · P crayon · D dupliquer · E gomme · Suppr effacer · Échap fermer · ← → semaine","● Filmer","✓ Conseillé","🎞️ Vidéo","🎥 Filmer","📷 Photo ou GIF","Langue","La langue de l’app sur cet appareil.","Français","English","Español","Deutsch","Le Fil","Partager dans le Fil","Le Fil est sur plume-note.web.app.","Le Fil est sur plume-note.web.app","Le Fil ne répond pas.","Hors ligne. Le Fil se met à jour dès que le réseau revient.","Chargement du Fil…","Retirer du Fil","Retiré du Fil","C’est dans le Fil","Ce post a disparu du Fil","Ce fichier est trop lourd pour le Fil.","Réponse envoyée","Envoi…","Ton post","Sûre ? Touche encore pour retirer","Sûre ?","Une réponse, une photo, un GIF ou une vidéo.","Ta réponse…","à l’instant","Réagir","Vidéo illisible","Ce GIF est trop lourd (1,4 Mo au plus).","Vidéo encore trop lourde. Garde 10 secondes au plus.","Impossible d’alléger cette vidéo. Filme-la directement dans Plume.","Filme‑la plutôt dans Plume.","Utiliser","Refaire","■ Stop","Envoi impossible pour le moment","Reconnecte‑toi pour voir le Fil.","Tu peux seulement retirer tes propres posts.","Tu as beaucoup posté aujourd’hui. Le Fil repart à zéro à minuit.","Ce lien de GIF n’est pas reconnu.","Ce fichier n’est pas pris en charge.","Bonsoir","Mon mur"],"en":["+ Item","+ New color","+ New list","+ Goal",", each step once, like the modules of a course.",", to tick every time you do it, like 2 workouts a week. Tap an example to try it.","Give up","Active","Turn on your reminders","Address","Show the weekend","Show my wake-up and bedtime in the calendar","Bold","Calendar","Calendar restored","Calendar restored as of","Enlarge the hours","Add a product seen on DM, Lidl, Leclerc or any other site in one click. For PC and Mac.","Add a step then press Enter","Add","Add 30 min of travel before and after","Add from Chrome","Add photos","Add my photo","Add an emoji","Add a screenshot","Add a photo","Add a task","Add a step","Quick add","Quick add, e.g. Museum Thursday 10am 6pm","Add to my savings","Add, e.g. Sport Thursday 6pm","Added to your savings","Adjust","Fit to screen","On-screen alerts","Go to a date","In love","Animations","Cancel","Year","Calm","Mac app","Appearance","Rounded","Stop","In the cart","None","No colors yet.","No ideas yet.","Today","Allow the camera to film a reaction.","Allow","Other color","Redo","Redo (Ctrl or ⌘ + Shift + Z)","With a soft sound, while the app is open.","Sleeping well, what science says","Welcome","Welcome to Plume","Hello","Shop","Shop · every week","Shop, at 2pm","Well done, one less","Bubble","Apple Calendar","Zoomed calendar","Chime","Older notebook","Newer notebook","This slot is already taken","This slot is already taken, nothing moved","This file is not a backup","This moment repeats","What I keep in mind","What I want to achieve","What you would like, what bothers you, what is missing…","What you want to remember","Some days","This color is already used in your calendar","Tonight","Tonight, something different?","This backup can't be read","This task","Change the color of this color","Change the photo","Change my photo","Each color is a part of your life. Tap the ones that speak to you or create your own. You can change everything later.","Every sale, every little income of your own. Watch your savings grow toward your goal.","Loading…","Load unpacked extension","Search for a product","Choose the book","Pick at least one product","Choose a mood and the whole app takes on its color. Neutral keeps a soft tone that follows light or dark mode.","Sky","Light","Classic","Key copied","Tick every time it's done","Tick","Paste the link of a GIPHY GIF","Pasted","How many times","As usual","Like my device","Focused","Continue","Copy placed","Copy","Copy to the next day","Copied, paste it into an .ics file","Copied. Tap a slot to paste","Bedtime","Go to bed later, wake up earlier or later, just for tonight. Your calendar follows on its own, and at 4am your usual hours come back.","Color","Color changed","Note color","App color","Matching colors","Class","Monthly groceries","Shopping done","Shopping done ✓","Shopping done, well done","Pencil","Crystal","Cream","Create","Let's go","In GIPHY, tap Share then Copy link.","In today's Feed","In the bag","In the calendar","Date","Key dates of the year","Description","Two ways to tick.","Data","Duplicates","Soft","Duplicate","Duplicate right after","Duplicate, or Alt + drag","Duplicated right after","Duplicated at","Duration","Length of a new moment","Start","Start of the day","Untick","Already taken by","Moved for this day only","Deselect","Erase","Erased","Erased. You're holding the eraser","It's only used to drop items into your shopping. Keep it to yourself.","In store","Learn more","Learn more about sleep","Ink","Save","Send","Send my availability","Online space full, remove some photos","And now","E.g. Call mom, break, appointment…","E.g. Exercise","E.g. Launch my shop","Export not possible here","Export","Plume extension for Chrome","Extract all","Work out twice a week","Drag the moon for your bedtime and the sun for your wake-up. Your calendar will show your real free time.","Done, well done","Family","Tired","Close","Close store mode","Feed","End","End of the day","Finish 2 course modules","Set yourself a goal, break it into small steps and tick them off one by one.","Proud","Arrow","Arrow, to select and navigate (V)","Raspberry","Merges identical moments placed twice.","GIF from a link","Keep","Drag in the calendar","Drag in the calendar, from the start time to the end time. A single tap sets one hour.","Drag to place and center, pinch or use the slider to zoom in or out.","Drag a moment to copy it elsewhere, or tap it to duplicate it right after.","Eraser","Erase moments, or draw a frame to erase several.","Drop","Large","Harp","Time","Departure time on trips","Different hours on weekends","App icon","Ideal between 10pm and 11pm","Ideas and help","Unreadable image","Install","I tick every time I do it","I tick each step once","Thursday, 10am to 6pm","Day","New Year's Day","Whole day","Whole day on screen","Public holidays","Joyful","Until","Just this moment, with no group or category. Give it a name, a color and details if you like.","Got it","Making the video lighter…","The camera isn't available here. Choose a video from your gallery.","The last one","The arrow is for tapping, moving and selecting. The pencil is for drawing a moment. Take the pencil.","The week starts on","Today's Feed","Finish it","Hours and moments get bigger in Day and Week view. Quick shortcut with the magnifier next to Day, Week, Month, or Ctrl or ⌘ + Alt + plus or minus.","The app's small, gentle movements.","Online backups arrive as soon as you're signed in","Product link","Links and videos","Place","Usual place, optional (e.g. 12 Lilac Street, Strasbourg)","Lilac","Read 1 book this month","Read half of it","List deleted","The Mac app must allow the overlay","My savings","My own color","My sentence of the day…","My week in hours","Washing machine","Store","Handwritten","Works with Chrome, Brave and Edge, on Mac and PC. Safari isn't supported.","Mark as bought","Hide","Remind me at","My colors","My shopping","My usual hours","My ideas sent","My links and videos","My lists","My goals","My products","My backups","My tasks","My steps","Floating mini window","Midnight","Minutes","Developer mode","Store mode, I tick as I go","Edit","Edit the goal","Module 1","Module 2","Less","Month","Previous month","Next month","Moment deleted","One-off moment added","My notebook","My account","My space","My mood","My mood, changes the app's color","My goal","My goal · 3h of 4h","My cart","My profile","My sleep","My energy","Amount","Melancholy","Memory full, remove a photo","Same time every day","Clean up","Neutral","Name","Name, e.g. Sport","Write down your first task","Rate your energy every evening, you'll see what drains you and what recharges you.","Notification in 5 seconds 🔔","New goal","New key","New key, paste it again in the extension","New list","New version of Plume","Christmas","Night","Week number","Goal reached, well done","Goal deleted","Let's start","Options","Or in minutes","Or tap the mood circle at the top to color the app with your mood.","Tools","Open Chrome, Brave or Edge and type","Open the file, then « Add all » in Calendar","Open","Open the calendar","Windows PC","Blank page","Empty cart. Tap a product below to add it.","Cart emptied","Settings","Share something with everyone…","Not enough room here","No room right after","No room right next to it for the copy","No travel","No reply yet. Be the first.","No backup yet. The first one happens today, with your next change.","Switch to scrolling","Skip the guide","Break","Personal","Nobody has posted today yet. Start today's Feed with a sentence, a photo or a video.","Photo","Photo of the day","Sentence of the week","Sentence of the day","Sentence deleted","Full of energy","Plume keeps a copy of your calendar every day, for 7 days. You can go back to any of them at any time.","Plume can remind you before each moment, with a notification and a soft sound. You choose the delay for each moment, and you can turn everything off in Reminders and sounds.","Plume is your very own calendar. Choose your first name and your photo, you can change everything by tapping your photo at the top.","More","More options","Later","Dotted","Font","Add your first moment","Place","When","For what","For all my trips","Why this link","Take my current cart","Private","Product","Profile","Suggest an idea, tutorial","Leaflet, no online search","Drag precision","Previous","Previous","First name","First name, photo, account","Public","Post","Peach","What's new today?","Keyboard shortcuts","Default reminder","Reminders","Reminders and sounds","Stripes","Crop your photo","Crop","Put back","Put back in the cart","Appointment","Rename, change, add, delete.","Rest","Left","Remove","Remove from cart","Remove the photo","Remove my photo","Removed from your savings","Back","Back to neutral","Back to settings","Go back","Back to your usual hours","Undo","Undo (Ctrl or ⌘ + Z)","Go back to this one","Back to my usual hours","Review","See again how everything works, step by step.","Show everyone I hid again","Nothing planned in this period.","Nothing planned","Nothing like that in your products. Search for it on a site above, or","Nothing to undo","Nothing to redo","Nothing to clear here","Pink","Video reaction","Settings","Sleep settings","Reset","Reset the app","Reply","Reply removed","Replies","Repeat","Restored","Wake-up","Wake-up at","New Year's Eve","Woke up on time","Dreamy","Its own window, its icon in the Dock, your next moment in the menu bar and real notifications.","Quick entry","Untitled","Sage","Backup copied","Backup to a file","Online backup not possible, there are too many photos. Remove one or two.","Backup not possible here","Backup ready","Backup, export, installation","Back up","Automatic backups","Saved on this device","Sign out","Depending on the screen","Week","Weeks","Serene","Press-on set, photo print…","If I leave Plume, my plant wilts","If you've been sleeping badly for a long time, talk to your doctor.","Silent","Otherwise, taller hours and scrolling.","Otherwise, the site name","Otherwise, only the duration. The time stays visible by tapping the trip.","Sites","Dark","Sound","Sound of your reminders","Sound, volume, alerts","Sport","Sport Thursday 6pm","Next","Next","Delete","Delete this sentence","Delete from my products","Deleted from My products","On iPhone, first add Plume to your home screen.","On iPhone, the home screen icon is chosen when you add it. To change it, remove Plume from the home screen then add it again (Share, Add to Home Screen). Your moments stay in your account, you'll just need to sign in again.","Your toolbox","Your Plume key","Your photo is optional.","Your sentence, your mood, your photo of the day…","Type a time","Type, e.g. 6:37pm","Travel time around work","Tender","Finish","Done","Your boxes clear themselves every Monday.","Your colors","Your upcoming moments and their reminders, in a file to open.","Your goals","Your sentences will land here, like an inspiration board.","Theme","Theme, color, text, animations","Title","Your very own calendar, soft and clear. Let's set it up together in three small steps.","Your account, a shop, an exhibition, a video that inspires you.","Your mood right now","Your idea goes into Plume's idea box, with your screenshot, for the next update.","Your first name","Your rhythm","Tap the pencil","Tap to put in the cart, tap again to remove it. Long press to edit.","Tap to reload","Tap a product to tick it, tap again to untick it. The screen stays on.","Tap a circle to choose its shade and pattern. Add a place to open directions in one gesture. The little car adds 30 min of travel before and after.","Tap an idea, finish your sentence, or press Enter again to add it anyway.","Erase everything and start over like on the first day.","Everything is bought","Everything is kept on this device. Sign in to your Claude account to find your calendar everywhere.","All set, over to you","Everyone on Plume will see it, until midnight.","Your whole calendar in a file, to keep it or restore it.","The whole app takes a soft tint of your color, always readable in light and dark.","Trip","Trip 30 min","Work","Too heavy, make it shorter.","Very large","You won't see their posts on this device anymore","Did you mean","Tutorial","Task deleted","Tasks","Download the extension. In Downloads, right-click the .zip file then","Download","One less","One more","A little name?","A small widget with your current moment, your tasks and your free time. On your Mac, it stays above other windows.","Another one, e.g. Museum, Shop…","One copy every day, kept online for 7 days.","An idea to improve Plume?","A list","A Shopping section in My space, with your cart and its total.","A series","One step before reminders","Plain","Confirm","Sell my first 3 creations","Clear","Clear this week…","Empty the cart","See","See the whole idea box","See the whole day","See ↗","Volume","Overview","View on opening","View, day, trips, holidays, colors, shopping","Weekend","Calendar zoom","Standard calendar zoom, tap to change (Ctrl or ⌘ + Alt + plus or minus)","add it","adjusted","at least 7 hours","in total","at the same times","this month, of €300","this week","tick your mornings","short nap","of sleep","social jet lag","at the top right, click","between 10pm and 11pm","and choose the folder","e.g. Monthly groceries","optional","held back melatonin","holiday","days","free today","works better than sleeping in, because your wake-up time doesn't move. In one study,","min","melatonin","per month","per week","your time, gently","tap to choose several","tap a day","It's settling down","Write something or add an image","Write your first sentence, it will land here.","Elegant","One-off","One-off, no color or category","Step","Step removed","↺ Camera","⌘ or Ctrl + Z undo · ⌘ or Ctrl + Shift + Z redo · Ctrl + Y redo · ⌘ or Ctrl + Alt + plus or minus zoom · ⌘ or Ctrl + K quick add · ⌘ or Ctrl + , settings · V arrow · P pencil · D duplicate · E eraser · Del erase · Esc close · ← → week","● Record","✓ Recommended","🎞️ Video","🎥 Record","📷 Photo or GIF","Language","The app's language on this device.","Français","English","Español","Deutsch","The Feed","Share in the Feed","The Feed lives in the Plume app. Open plume-note.web.app to see everyone's posts live.","The Feed is in the Plume app (plume-note.web.app)","The Feed isn't responding.","Offline. The Feed updates as soon as the network is back.","Loading the Feed…","Remove from the Feed","Removed from the Feed","It's in the Feed","This post has left the Feed","This file is too heavy for the Feed.","Reply sent","Sending…","Your post","Sure? Tap again to remove","Sure?","A reply, a photo, a GIF or a video.","Your reply…","just now","React","Unreadable video","This GIF is too heavy (1.4 MB max).","Video still too heavy. Keep it to 10 seconds max.","Can't make this video lighter. Film it directly in Plume.","Your browser can't make this video lighter. Film it directly in Plume.","Use","Redo","■ Stop","Can't send right now","Sign in again to see the Feed.","You can only remove your own posts.","You've posted a lot today. The Feed starts over at midnight.","This GIF link isn't recognized.","This file isn't supported.","Good evening","My wall"],"es":["+ Artículo","+ Nuevo color","+ Nueva lista","+ Objetivo",", cada paso una vez, como los módulos de un curso.",", para marcar cada vez que lo haces, como 2 sesiones de deporte por semana. Toca un ejemplo para probarlo.","Abandonar","Activa","Activa tus recordatorios","Dirección","Mostrar el fin de semana","Mostrar mi hora de despertar y de dormir en la agenda","Decidida","Agenda","Agenda restaurada","Agenda restaurada como el","Agrandar las horas","Añade en un clic un producto visto en DM, Lidl, Leclerc u otra web. Para PC y Mac.","Añade un paso y pulsa Intro","Añadir","Añadir 30 min de trayecto antes y después","Añadir desde Chrome","Añadir fotos","Añadir mi foto","Añadir un emoji","Añadir una captura","Añadir una foto","Añadir una tarea","Añadir un paso","Añadir rápido","Añadir rápido, ej. Museo jueves 10h 18h","Añadir a mi hucha","Añadir, ej. Deporte jueves 18h","Añadido a tu hucha","Ajustar","Ajustar a la pantalla","Alertas en pantalla","Ir a una fecha","Enamorada","Animaciones","Cancelar","Año","Tranquila","App en tu Mac","Apariencia","Redondeada","Parar","En la cesta","Ninguno","Todavía no hay colores.","Todavía no hay ideas.","Hoy","Permite la cámara para grabar una reacción.","Permitir","Otro color","Rehacer","Rehacer (Ctrl o ⌘ + Mayús + Z)","Con un sonido suave, mientras la app está abierta.","Dormir bien, lo que dice la ciencia","Bienvenida","Bienvenida a Plume","Hola","Tienda","Tienda · cada semana","Tienda, a las 14h","Bravo, una menos","Burbuja","Calendario de Apple","Calendario ampliado","Carillón","Cuaderno anterior","Cuaderno más reciente","Este hueco ya está ocupado","Este hueco ya está ocupado, nada se ha movido","Este archivo no es una copia de seguridad","Este momento se repite","Lo que me llevo","Lo que quiero conseguir","Lo que te gustaría, lo que te molesta, lo que falta…","Lo que quieres recordar","Algunos días","Este color ya se usa en tu agenda","Esta noche","Esta noche, ¿algo distinto?","Esta copia no se puede leer","Esta tarea","Cambiar el color de este color","Cambiar la foto","Cambiar mi foto","Cada color es una parte de tu vida. Toca los que te hablen o crea los tuyos. Podrás cambiarlo todo más tarde.","Cada venta, cada pequeño ingreso tuyo. Ves crecer tu hucha hacia tu objetivo.","Cargando…","Cargar extensión sin empaquetar","Buscar un producto","Elegir el libro","Elige al menos un producto","Elige un estado de ánimo y toda la app toma su color. Neutro mantiene un tono suave que sigue el modo claro u oscuro.","Cielo","Claro","Clásica","Clave copiada","Marca cada vez que esté hecho","Marcar","Pega el enlace de un GIF de GIPHY","Pegado","Cuántas veces","Como siempre","Como mi dispositivo","Concentrada","Continuar","Copia colocada","Copiar","Copiar al día siguiente","Copiado, pégalo en un archivo .ics","Copiado. Toca un hueco para pegar","Acostarse","Acostarte más tarde, despertarte antes o después, solo esta noche. Tu agenda se adapta sola, y a las 4h de la mañana vuelven tus horas habituales.","Color","Color cambiado","Color de la nota","Color de la app","Colores a juego","Clase","Compra del mes","Compra terminada","Compra terminada ✓","Compra terminada, bravo","Lápiz","Cristal","Crema","Crear","Vamos allá","En GIPHY, toca Compartir y luego Copiar enlace.","En el Hilo de hoy","En la bolsa","En la agenda","Fecha","Fechas clave del año","Descripción","Dos maneras de marcar.","Datos","Duplicados","Suave","Duplicar","Duplicar justo después","Duplicar, o Alt + arrastrar","Duplicado justo después","Duplicado a las","Duración","Duración de un momento nuevo","Inicio","Inicio del día","Desmarcar","Ya ocupado por","Movido solo para este día","Deseleccionar","Borrar","Borrado","Borrado. Tienes la goma en la mano","Solo sirve para añadir artículos a tu compra. Guárdala para ti.","En la tienda","Saber más","Saber más sobre el sueño","Tinta","Guardar","Enviar","Enviar mi disponibilidad","Espacio en línea lleno, quita algunas fotos","Y ahora","Ej. Llamar a mamá, pausa, cita…","Ej. Hacer deporte","Ej. Lanzar mi tienda","No se puede exportar aquí","Exportar","Extensión Plume para Chrome","Extraer todo","Hacer 2 sesiones de deporte por semana","Desliza la luna para tu hora de dormir y el sol para tu despertar. Tu agenda te mostrará tu tiempo libre real.","Hecho, bravo","Familia","Cansada","Cerrar","Cerrar el modo tienda","Hilo","Fin","Fin del día","Terminar 2 módulos del curso","Ponte un objetivo, divídelo en pasos pequeños y márcalos uno a uno.","Orgullosa","Flecha","Flecha, para seleccionar y navegar (V)","Frambuesa","Fusiona los momentos idénticos puestos dos veces.","GIF por enlace","Conservar","Arrastra en la agenda","Arrastra en la agenda, desde la hora de inicio hasta la hora de fin. Un simple toque pone una hora.","Arrastra para colocar y centrar, pellizca o usa el control para ampliar o reducir.","Arrastra un momento para copiarlo en otro sitio, o tócalo para duplicarlo justo después.","Goma","Borra momentos, o traza un marco para borrar varios.","Gota","Grande","Arpa","Hora","Hora de salida en los trayectos","Horas distintas el fin de semana","Icono de la app","Ideal entre las 22h y las 23h","Ideas y ayuda","Imagen ilegible","Instalar","Marco cada vez que lo hago","Marco cada paso una vez","Jueves, de 10h a 18h","Día","Año Nuevo","Día entero","Día entero en pantalla","Festivos","Alegre","Hasta el","Solo este momento, sin grupo ni categoría. Dale un nombre, un color y detalles si quieres.","Entendido","Aligerando el vídeo…","La cámara no está disponible aquí. Elige un vídeo de tu galería.","La última","La flecha sirve para tocar, mover y seleccionar. El lápiz sirve para dibujar un momento. Coge el lápiz.","La semana empieza el","El Hilo de hoy","Terminarlo","Las horas y los momentos se agrandan en vista Día y Semana. Atajo rápido con la lupa junto a Día, Semana, Mes, o Ctrl o ⌘ + Alt + más o menos.","Los pequeños movimientos suaves de la app.","Las copias en línea llegan en cuanto inicies sesión","Enlace del producto","Enlaces y vídeos","Lugar","Lugar habitual, opcional (ej. Calle de las Lilas 12, Estrasburgo)","Lila","Leer 1 libro este mes","Leer la mitad","Lista eliminada","La app de Mac debe permitir la superposición","Mi hucha","Mi propio color","Mi frase del día…","Mi semana en horas","Lavadora","Tienda","Manuscrita","Funciona con Chrome, Brave y Edge, en Mac y en PC. Safari no es compatible.","Marcar como comprado","Ocultar","Recuérdamelo a las","Mis colores","Mi compra","Mis horas habituales","Mis ideas enviadas","Mis enlaces y vídeos","Mis listas","Mis objetivos","Mis productos","Mis copias de seguridad","Mis tareas","Mis pasos","Miniventana flotante","Medianoche","Minutos","Modo desarrollador","Modo tienda, marco en directo","Editar","Editar el objetivo","Módulo 1","Módulo 2","Menos","Mes","Mes anterior","Mes siguiente","Momento eliminado","Momento puntual añadido","Mi cuaderno","Mi cuenta","Mi espacio","Mi estado de ánimo","Mi estado de ánimo, cambia el color de la app","Mi objetivo","Mi objetivo · 3h de 4h","Mi cesta","Mi perfil","Mi sueño","Mi energía","Importe","Melancólica","Memoria llena, quita una foto","Misma hora cada día","Limpiar","Neutro","Nombre","Nombre, ej. Deporte","Apunta tu primera tarea","Anota tu energía cada noche, verás lo que te agota y lo que te recarga.","Notificación en 5 segundos 🔔","Nuevo objetivo","Nueva clave","Nueva clave, vuelve a pegarla en la extensión","Nueva lista","Nueva versión de Plume","Navidad","Noche","Número de semana","Objetivo cumplido, bravo","Objetivo eliminado","Empezamos","Opciones","O en minutos","O toca el círculo de ánimo arriba para dar a la app el color de tu estado de ánimo.","Herramientas","Abre Chrome, Brave o Edge y escribe","Abre el archivo y luego « Añadir todo » en Calendario","Abrir","Abrir la agenda","PC con Windows","Página en blanco","Cesta vacía. Toca un producto más abajo para añadirlo.","Cesta vaciada","Ajustes","Comparte algo con todo el mundo…","No hay suficiente espacio aquí","No hay espacio justo después","No hay espacio justo al lado para la copia","Sin trayecto","Todavía no hay respuestas. Sé la primera.","Todavía no hay copia. La primera se hace hoy, con tu próximo cambio.","Pasar a desplazamiento","Saltar la guía","Pausa","Personal","Nadie ha publicado todavía hoy. Empieza el Hilo de hoy con una frase, una foto o un vídeo.","Foto","Foto del día","Frase de la semana","Frase del día","Frase eliminada","Llena de energía","Plume guarda una copia de tu agenda cada día, durante 7 días. Puedes volver a cualquiera de ellas en cualquier momento.","Plume puede avisarte antes de cada momento, con una notificación y un sonido suave. Eliges el aviso para cada momento, y puedes apagarlo todo en Recordatorios y sonidos.","Plume es tu propia agenda. Elige tu nombre y tu foto, podrás cambiarlo todo tocando tu foto arriba.","Más","Más opciones","Más tarde","Punteado","Fuente","Pon tu primer momento","Poner","Para cuándo","Para qué","Para todos mis trayectos","Por qué este enlace","Usar mi cesta actual","Privado","Producto","Perfil","Proponer una idea, tutorial","Folleto, sin búsqueda en línea","Precisión al arrastrar","Anterior","Anterior","Nombre","Nombre, foto, cuenta","Público","Publicar","Melocotón","¿Qué hay de nuevo hoy?","Atajos de teclado","Recordatorio por defecto","Recordatorios","Recordatorios y sonidos","Rayas","Recorta tu foto","Recortar","Volver a poner","Volver a la cesta","Cita","Renombrar, cambiar, añadir, eliminar.","Descanso","Queda","Quitar","Quitar de la cesta","Quitar la foto","Quitar mi foto","Quitado de tu hucha","Volver","Volver a neutro","Volver a los ajustes","Volver atrás","Vuelta a tus horas habituales","Deshacer","Deshacer (Ctrl o ⌘ + Z)","Volver a esta","Volver a mis horas habituales","Repasar","Repasar cómo funciona todo, paso a paso.","Volver a ver a todas las personas ocultas","Nada puesto en este periodo.","Nada previsto","Nada parecido en tus productos. Búscalo en una web de arriba, o","Nada que deshacer","Nada que rehacer","Nada que vaciar aquí","Rosa","Reacción en vídeo","Ajustes","Ajustes del sueño","Restablecer","Restablecer la app","Responder","Respuesta quitada","Respuestas","Repetir","Restablecido","Despertar","Despertar a las","Nochevieja","Despierta a tiempo","Soñadora","Su propia ventana, su icono en el Dock, tu próximo momento en la barra de menús y notificaciones de verdad.","Entrada rápida","Sin nombre","Salvia","Copia copiada","Copia en un archivo","No se puede guardar en línea, hay demasiadas fotos. Quita una o dos.","No se puede guardar aquí","Copia lista","Copia, exportación, instalación","Guardar copia","Copias automáticas","Guardado en este dispositivo","Cerrar sesión","Según la pantalla","Semana","Semanas","Serena","Set de uñas postizas, impresión de fotos…","Si dejo Plume, mi planta se marchita","Si duermes mal desde hace tiempo, háblalo con tu médico.","Silencio","Si no, horas más altas y desplazamiento.","Si no, el nombre de la web","Si no, solo la duración. La hora sigue visible al tocar el trayecto.","Webs","Oscuro","Sonido","Sonido de tus recordatorios","Sonido, volumen, alertas","Deporte","Deporte jueves 18h","Siguiente","Siguiente","Eliminar","Eliminar esta frase","Eliminar de mis productos","Eliminado de Mis productos","En iPhone, primero añade Plume a la pantalla de inicio.","En iPhone, el icono de la pantalla de inicio se elige al añadirla. Para cambiarlo, quita Plume de la pantalla de inicio y vuelve a añadirla (Compartir, Añadir a pantalla de inicio). Tus momentos siguen en tu cuenta, solo tendrás que volver a iniciar sesión.","Tu caja de herramientas","Tu clave Plume","Tu foto es opcional.","Tu frase, tu estado de ánimo, tu foto del día…","Escribir una hora","Escribir, ej. 18h37","Tiempo de trayecto alrededor del trabajo","Tierna","Terminar","Terminado","Tus casillas se vacían solas cada lunes.","Tus colores","Tus próximos momentos y sus recordatorios, en un archivo para abrir.","Tus objetivos","Tus frases vendrán a posarse aquí, como un tablero de inspiración.","Tema","Tema, color, texto, animaciones","Título","Tu propia agenda, suave y clara. La configuramos juntas en tres pequeños pasos.","Tu cuenta, una tienda, una expo, un vídeo que te inspira.","Tu estado de ánimo ahora","Tu idea va al buzón de ideas de Plume, con tu captura, para la próxima actualización.","Tu nombre","Tu ritmo","Toca el lápiz","Toca para poner en la cesta, vuelve a tocar para quitarlo. Mantén pulsado para editar.","Toca para recargar","Toca un producto para marcarlo, vuelve a tocar para desmarcarlo. La pantalla sigue encendida.","Toca un círculo para elegir su tono y su motivo. Añade un lugar para abrir la ruta en un gesto. El cochecito añade 30 min de trayecto antes y después.","Toca una idea, completa tu frase, o pulsa Intro otra vez para ponerlo igualmente.","Borrarlo todo y empezar como el primer día.","Todo está comprado","Todo se guarda en este dispositivo. Inicia sesión en tu cuenta de Claude para tener tu agenda en todas partes.","Todo listo, te toca","Todo el mundo en Plume lo verá, hasta medianoche.","Toda tu agenda en un archivo, para guardarla o restaurarla.","Toda la app toma un tono suave de tu color, siempre legible en claro y en oscuro.","Trayecto","Trayecto 30 min","Trabajo","Demasiado pesado, hazlo más corto.","Muy grande","Ya no verás sus publicaciones en este dispositivo","Quizás quisiste decir","Tutorial","Tarea eliminada","Tareas","Descarga la extensión. En Descargas, haz clic derecho en el archivo .zip y luego","Descargar","Uno menos","Uno más","¿Un nombrecito?","Un pequeño widget con tu momento actual, tus tareas y tu tiempo libre. En tu Mac, se queda encima de las demás ventanas.","Otra, ej. Museo, Tienda…","Una copia cada día, guardada 7 días en línea.","¿Una idea para mejorar Plume?","Una lista","Una sección Compra en Mi espacio, con tu cesta y su total.","Una serie","Un paso antes de los recordatorios","Liso","Validar","Vender mis 3 primeras creaciones","Vaciar","Vaciar esta semana…","Vaciar la cesta","Ver","Ver todo el buzón de ideas","Ver todo el día","Ver ↗","Volumen","Vista general","Vista al abrir","Vista, día, trayectos, festivos, colores, compra","Fin de semana","Zoom del calendario","Zoom del calendario estándar, toca para cambiar (Ctrl o ⌘ + Alt + más o menos)","añádelo","ajustada","al menos 7 horas","en total","a las mismas horas","este mes, de 300 €","esta semana","marca tus mañanas","siesta corta","de sueño","jet lag social","arriba a la derecha, haz clic en","entre las 22h y las 23h","y elige la carpeta","ej. Compra del mes","opcional","frenaba la melatonina","festivo","días","libres hoy","funciona mejor que despertarse tarde, porque tu hora de levantarte no cambia. En un estudio,","min","melatonina","al mes","por semana","tu tiempo, con suavidad","toca para elegir varios","toca un día","Se está estabilizando","Escribe algo o añade una imagen","Escribe tu primera frase, vendrá a guardarse aquí.","Elegante","Puntual","Puntual, sin color ni categoría","Paso","Paso quitado","↺ Cámara","⌘ o Ctrl + Z deshacer · ⌘ o Ctrl + Mayús + Z rehacer · Ctrl + Y rehacer · ⌘ o Ctrl + Alt + más o menos zoom · ⌘ o Ctrl + K añadir rápido · ⌘ o Ctrl + , ajustes · V flecha · P lápiz · D duplicar · E goma · Supr borrar · Esc cerrar · ← → semana","● Grabar","✓ Recomendado","🎞️ Vídeo","🎥 Grabar","📷 Foto o GIF","Idioma","El idioma de la app en este dispositivo.","Français","English","Español","Deutsch","El Hilo","Compartir en el Hilo","El Hilo vive en la app Plume. Abre plume-note.web.app para ver las publicaciones de todo el mundo en directo.","El Hilo está en la app Plume (plume-note.web.app)","El Hilo no responde.","Sin conexión. El Hilo se actualiza en cuanto vuelva la red.","Cargando el Hilo…","Quitar del Hilo","Quitado del Hilo","Ya está en el Hilo","Esta publicación ha desaparecido del Hilo","Este archivo pesa demasiado para el Hilo.","Respuesta enviada","Enviando…","Tu publicación","¿Segura? Toca otra vez para quitar","¿Segura?","Una respuesta, una foto, un GIF o un vídeo.","Tu respuesta…","ahora mismo","Reaccionar","Vídeo ilegible","Este GIF pesa demasiado (1,4 MB como máximo).","El vídeo sigue pesando demasiado. Máximo 10 segundos.","No se puede aligerar este vídeo. Grábalo directamente en Plume.","Tu navegador no puede aligerar este vídeo. Grábalo directamente en Plume.","Usar","Rehacer","■ Parar","No se puede enviar por ahora","Vuelve a iniciar sesión para ver el Hilo.","Solo puedes quitar tus propias publicaciones.","Has publicado mucho hoy. El Hilo vuelve a cero a medianoche.","Este enlace de GIF no se reconoce.","Este archivo no es compatible.","Buenas noches","Mi muro"],"de":["+ Artikel","+ Neue Farbe","+ Neue Liste","+ Ziel",", jeden Schritt einmal, wie die Module eines Kurses.",", zum Abhaken jedes Mal, wenn du es machst, wie 2 Mal Sport pro Woche. Tippe auf ein Beispiel, um es auszuprobieren.","Aufgeben","Aktiv","Schalte deine Erinnerungen ein","Adresse","Wochenende anzeigen","Meine Aufwach- und Schlafenszeit im Kalender anzeigen","Selbstbewusst","Kalender","Kalender wiederhergestellt","Kalender wiederhergestellt wie am","Stunden vergrößern","Füge mit einem Klick ein Produkt von DM, Lidl, Leclerc oder einer anderen Seite hinzu. Für PC und Mac.","Schritt eingeben, dann Enter","Hinzufügen","30 Min. Weg davor und danach hinzufügen","Aus Chrome hinzufügen","Fotos hinzufügen","Mein Foto hinzufügen","Emoji hinzufügen","Screenshot hinzufügen","Foto hinzufügen","Aufgabe hinzufügen","Schritt hinzufügen","Schnell hinzufügen","Schnell hinzufügen, z. B. Museum Donnerstag 10 Uhr 18 Uhr","Zu meiner Spardose hinzufügen","Hinzufügen, z. B. Sport Donnerstag 18 Uhr","Zu deiner Spardose hinzugefügt","Anpassen","An Bildschirm anpassen","Hinweise auf dem Bildschirm","Zu einem Datum springen","Verliebt","Animationen","Abbrechen","Jahr","Entspannt","App auf deinem Mac","Darstellung","Abgerundet","Stoppen","Im Warenkorb","Keine","Noch keine Farben.","Noch keine Ideen.","Heute","Erlaube die Kamera, um eine Reaktion zu filmen.","Erlauben","Andere Farbe","Wiederholen","Wiederholen (Strg oder ⌘ + Umschalt + Z)","Mit einem sanften Ton, solange die App geöffnet ist.","Gut schlafen, was die Wissenschaft sagt","Willkommen","Willkommen bei Plume","Hallo","Laden","Laden · jede Woche","Laden, um 14 Uhr","Super, eins weniger","Blase","Apple Kalender","Vergrößerter Kalender","Glockenspiel","Älteres Notizbuch","Neueres Notizbuch","Dieser Zeitraum ist schon belegt","Dieser Zeitraum ist schon belegt, nichts wurde verschoben","Diese Datei ist keine Sicherung","Dieser Moment wiederholt sich","Was ich mitnehme","Was ich erreichen will","Was du dir wünschst, was dich stört, was fehlt…","Was du dir merken willst","Bestimmte Tage","Diese Farbe wird schon in deinem Kalender benutzt","Heute Nacht","Heute Nacht, etwas anderes?","Diese Sicherung ist nicht lesbar","Diese Aufgabe","Die Farbe dieser Farbe ändern","Foto ändern","Mein Foto ändern","Jede Farbe ist ein Teil deines Lebens. Tippe die an, die dich ansprechen, oder erstelle eigene. Du kannst später alles ändern.","Jeder Verkauf, jedes kleine eigene Einkommen. Du siehst deine Spardose zu deinem Ziel wachsen.","Wird geladen…","Entpackte Erweiterung laden","Produkt suchen","Buch auswählen","Wähle mindestens ein Produkt","Wähle eine Stimmung, die ganze App nimmt ihre Farbe an. Neutral behält einen sanften Ton, der dem hellen oder dunklen Modus folgt.","Himmel","Hell","Klassisch","Schlüssel kopiert","Jedes Mal abhaken, wenn es erledigt ist","Abhaken","Füge den Link eines GIPHY GIFs ein","Eingefügt","Wie oft","Wie gewohnt","Wie mein Gerät","Konzentriert","Weiter","Kopie eingefügt","Kopieren","Auf den nächsten Tag kopieren","Kopiert, füge es in eine .ics Datei ein","Kopiert. Tippe auf einen Zeitraum zum Einfügen","Schlafenszeit","Später ins Bett, früher oder später aufstehen, nur für heute Nacht. Dein Kalender passt sich an, und um 4 Uhr morgens gelten wieder deine üblichen Zeiten.","Farbe","Farbe geändert","Farbe der Notiz","Farbe der App","Passende Farben","Kurs","Monatseinkauf","Einkauf erledigt","Einkauf erledigt ✓","Einkauf erledigt, super","Stift","Kristall","Creme","Erstellen","Los geht's","Tippe in GIPHY auf Teilen und dann auf Link kopieren.","Im Feed von heute","In der Tasche","Im Kalender","Datum","Wichtige Tage im Jahr","Beschreibung","Zwei Arten abzuhaken.","Daten","Doppelte","Sanft","Duplizieren","Direkt danach duplizieren","Duplizieren, oder Alt + ziehen","Direkt danach dupliziert","Dupliziert um","Dauer","Dauer eines neuen Moments","Beginn","Tagesbeginn","Abhaken aufheben","Schon belegt durch","Nur für diesen Tag verschoben","Auswahl aufheben","Löschen","Gelöscht","Gelöscht. Du hast den Radierer in der Hand","Er dient nur dazu, Artikel in deinen Einkauf zu legen. Behalte ihn für dich.","Im Laden","Mehr erfahren","Mehr über Schlaf erfahren","Tinte","Speichern","Senden","Meine Verfügbarkeit senden","Online-Speicher voll, entferne ein paar Fotos","Und jetzt","Z. B. Mama anrufen, Pause, Termin…","Z. B. Sport machen","Z. B. Meinen Shop starten","Export hier nicht möglich","Exportieren","Plume Erweiterung für Chrome","Alle extrahieren","2 Mal pro Woche Sport machen","Zieh den Mond für deine Schlafenszeit und die Sonne für dein Aufwachen. Dein Kalender zeigt dir deine echte freie Zeit.","Erledigt, super","Familie","Müde","Schließen","Ladenmodus schließen","Feed","Ende","Tagesende","2 Kursmodule abschließen","Setz dir ein Ziel, teile es in kleine Schritte und hake sie einzeln ab.","Stolz","Pfeil","Pfeil, zum Auswählen und Navigieren (V)","Himbeere","Fügt identische Momente zusammen, die doppelt eingetragen sind.","GIF per Link","Behalten","Im Kalender ziehen","Zieh im Kalender von der Startzeit bis zur Endzeit. Ein einfaches Tippen setzt eine Stunde.","Ziehen zum Platzieren und Zentrieren, zwei Finger oder Regler zum Vergrößern oder Verkleinern.","Zieh einen Moment, um ihn woanders hin zu kopieren, oder tippe ihn an, um ihn direkt danach zu duplizieren.","Radierer","Radiere Momente weg, oder zieh einen Rahmen, um mehrere zu löschen.","Tropfen","Groß","Harfe","Uhrzeit","Abfahrtszeit bei Wegen","Andere Zeiten am Wochenende","App-Symbol","Ideal zwischen 22 und 23 Uhr","Ideen und Hilfe","Bild nicht lesbar","Installieren","Ich hake jedes Mal ab, wenn ich es mache","Ich hake jeden Schritt einmal ab","Donnerstag, 10 bis 18 Uhr","Tag","Neujahr","Ganzer Tag","Ganzer Tag auf dem Bildschirm","Feiertage","Fröhlich","Bis zum","Nur dieser Moment, ohne Gruppe oder Kategorie. Gib ihm einen Namen, eine Farbe und Infos, wenn du willst.","Verstanden","Video wird verkleinert…","Die Kamera ist hier nicht verfügbar. Wähle ein Video aus deiner Galerie.","Die letzte","Der Pfeil dient zum Tippen, Verschieben und Auswählen. Der Stift dient zum Zeichnen eines Moments. Nimm den Stift.","Die Woche beginnt am","Der Feed von heute","Beenden","Stunden und Momente werden in der Tages- und Wochenansicht größer. Schnell mit der Lupe neben Tag, Woche, Monat, oder Strg oder ⌘ + Alt + Plus oder Minus.","Die kleinen sanften Bewegungen der App.","Online-Sicherungen kommen, sobald du angemeldet bist","Produktlink","Links und Videos","Ort","Üblicher Ort, optional (z. B. Fliederstraße 12, Straßburg)","Flieder","1 Buch diesen Monat lesen","Die Hälfte lesen","Liste gelöscht","Die Mac App muss das Overlay erlauben","Meine Spardose","Meine eigene Farbe","Mein Satz des Tages…","Meine Woche in Stunden","Waschmaschine","Laden","Handschrift","Funktioniert mit Chrome, Brave und Edge, auf Mac und PC. Safari wird nicht unterstützt.","Als gekauft markieren","Ausblenden","Erinnere mich um","Meine Farben","Mein Einkauf","Meine üblichen Zeiten","Meine gesendeten Ideen","Meine Links und Videos","Meine Listen","Meine Ziele","Meine Produkte","Meine Sicherungen","Meine Aufgaben","Meine Schritte","Schwebendes Minifenster","Mitternacht","Minuten","Entwicklermodus","Ladenmodus, ich hake direkt ab","Bearbeiten","Ziel bearbeiten","Modul 1","Modul 2","Weniger","Monat","Voriger Monat","Nächster Monat","Moment gelöscht","Einmaliger Moment eingetragen","Mein Notizbuch","Mein Konto","Mein Bereich","Meine Stimmung","Meine Stimmung, ändert die Farbe der App","Mein Ziel","Mein Ziel · 3 Std. von 4 Std.","Mein Warenkorb","Mein Profil","Mein Schlaf","Meine Energie","Betrag","Melancholisch","Speicher voll, entferne ein Foto","Jeden Tag zur gleichen Zeit","Aufräumen","Neutral","Name","Name, z. B. Sport","Notiere deine erste Aufgabe","Notiere jeden Abend deine Energie, du siehst, was dich auslaugt und was dich auflädt.","Benachrichtigung in 5 Sekunden 🔔","Neues Ziel","Neuer Schlüssel","Neuer Schlüssel, füge ihn wieder in die Erweiterung ein","Neue Liste","Neue Version von Plume","Weihnachten","Nacht","Kalenderwoche","Ziel erreicht, super","Ziel gelöscht","Los geht's","Optionen","Oder in Minuten","Oder tippe oben auf den Stimmungskreis, um die App in deiner Stimmung zu färben.","Werkzeuge","Öffne Chrome, Brave oder Edge und gib ein","Öffne die Datei, dann « Alle hinzufügen » in Kalender","Öffnen","Kalender öffnen","Windows PC","Leere Seite","Warenkorb leer. Tippe unten auf ein Produkt, um es hinzuzufügen.","Warenkorb geleert","Einstellungen","Teile etwas mit allen…","Hier ist nicht genug Platz","Direkt danach ist kein Platz","Direkt daneben ist kein Platz für die Kopie","Kein Weg","Noch keine Antwort. Sei die Erste.","Noch keine Sicherung. Die erste entsteht heute, bei deiner nächsten Änderung.","Auf Scrollen umstellen","Anleitung überspringen","Pause","Privat","Heute hat noch niemand gepostet. Starte den Feed von heute mit einem Satz, einem Foto oder einem Video.","Foto","Foto des Tages","Satz der Woche","Satz des Tages","Satz gelöscht","Voller Energie","Plume speichert jeden Tag eine Kopie deines Kalenders, 7 Tage lang. Du kannst jederzeit zu einer davon zurück.","Plume kann dich vor jedem Moment erinnern, mit einer Benachrichtigung und einem sanften Ton. Du wählst den Vorlauf für jeden Moment und kannst alles unter Erinnerungen und Töne ausschalten.","Plume ist dein ganz eigener Kalender. Wähle deinen Vornamen und dein Foto, du kannst alles ändern, indem du oben auf dein Foto tippst.","Mehr","Mehr Optionen","Später","Gepunktet","Schrift","Trag deinen ersten Moment ein","Eintragen","Für wann","Wofür","Für alle meine Wege","Warum dieser Link","Meinen aktuellen Warenkorb nehmen","Privat","Produkt","Profil","Eine Idee vorschlagen, Anleitung","Prospekt, keine Online-Suche","Genauigkeit beim Ziehen","Zurück","Vorherige","Vorname","Vorname, Foto, Konto","Öffentlich","Posten","Pfirsich","Was gibt's Neues heute?","Tastenkürzel","Standarderinnerung","Erinnerungen","Erinnerungen und Töne","Streifen","Schneide dein Foto zu","Zuschneiden","Zurücklegen","Zurück in den Warenkorb","Termin","Umbenennen, ändern, hinzufügen, löschen.","Ruhe","Übrig","Entfernen","Aus dem Warenkorb entfernen","Foto entfernen","Mein Foto entfernen","Aus deiner Spardose entfernt","Zurück","Zurück zu neutral","Zurück zu den Einstellungen","Zurückgehen","Zurück zu deinen üblichen Zeiten","Rückgängig","Rückgängig (Strg oder ⌘ + Z)","Hierher zurück","Zurück zu meinen üblichen Zeiten","Ansehen","Noch einmal sehen, wie alles funktioniert, Schritt für Schritt.","Alle ausgeblendeten Personen wieder anzeigen","In diesem Zeitraum ist nichts eingetragen.","Nichts geplant","Nichts davon in deinen Produkten. Such es auf einer Seite oben, oder","Nichts rückgängig zu machen","Nichts zu wiederholen","Hier gibt es nichts zu leeren","Rosa","Video-Reaktion","Einstellungen","Schlafeinstellungen","Zurücksetzen","App zurücksetzen","Antworten","Antwort entfernt","Antworten","Wiederholen","Wiederhergestellt","Aufwachen","Aufwachen um","Silvester","Pünktlich aufgewacht","Verträumt","Ein eigenes Fenster, ein Symbol im Dock, dein nächster Moment in der Menüleiste und echte Benachrichtigungen.","Schnelleingabe","Ohne Namen","Salbei","Sicherung kopiert","Sicherung in eine Datei","Online-Sicherung nicht möglich, es gibt zu viele Fotos. Entferne ein oder zwei.","Sicherung hier nicht möglich","Sicherung bereit","Sicherung, Export, Installation","Sichern","Automatische Sicherungen","Auf diesem Gerät gespeichert","Abmelden","Je nach Bildschirm","Woche","Wochen","Gelassen","Press-on-Set, Fotodruck…","Wenn ich Plume verlasse, welkt meine Pflanze","Wenn du schon lange schlecht schläfst, sprich mit deiner Ärztin oder deinem Arzt.","Stumm","Sonst höhere Stunden und Scrollen.","Sonst der Name der Seite","Sonst nur die Dauer. Die Uhrzeit siehst du, wenn du auf den Weg tippst.","Seiten","Dunkel","Ton","Ton deiner Erinnerungen","Ton, Lautstärke, Hinweise","Sport","Sport Donnerstag 18 Uhr","Weiter","Nächste","Löschen","Diesen Satz löschen","Aus meinen Produkten löschen","Aus Meine Produkte gelöscht","Füge Plume auf dem iPhone zuerst zum Home-Bildschirm hinzu.","Auf dem iPhone wird das Symbol beim Hinzufügen zum Home-Bildschirm gewählt. Um es zu ändern, entferne Plume vom Home-Bildschirm und füge es wieder hinzu (Teilen, Zum Home-Bildschirm). Deine Momente bleiben in deinem Konto, du musst dich nur neu anmelden.","Deine Werkzeugkiste","Dein Plume Schlüssel","Dein Foto ist optional.","Dein Satz, deine Stimmung, dein Foto des Tages…","Uhrzeit eintippen","Eintippen, z. B. 18:37","Wegzeit rund um die Arbeit","Zärtlich","Fertigstellen","Fertig","Deine Kästchen leeren sich jeden Montag von selbst.","Deine Farben","Deine nächsten Momente und ihre Erinnerungen, in einer Datei zum Öffnen.","Deine Ziele","Deine Sätze landen hier, wie eine Inspirationswand.","Thema","Thema, Farbe, Text, Animationen","Titel","Dein ganz eigener Kalender, sanft und klar. Wir richten ihn zusammen in drei kleinen Schritten ein.","Dein Konto, ein Shop, eine Ausstellung, ein Video, das dich inspiriert.","Deine Stimmung gerade","Deine Idee landet in Plumes Ideenbox, mit deinem Screenshot, für das nächste Update.","Dein Vorname","Dein Rhythmus","Tippe auf den Stift","Tippen zum Hinzufügen, nochmal tippen zum Entfernen. Lange drücken zum Bearbeiten.","Zum Neuladen tippen","Tippe auf ein Produkt zum Abhaken, nochmal zum Aufheben. Der Bildschirm bleibt an.","Tippe auf einen Kreis, um Farbton und Muster zu wählen. Füge einen Ort hinzu, um die Route mit einer Geste zu öffnen. Das kleine Auto fügt 30 Min. Weg davor und danach hinzu.","Tippe auf eine Idee, vervollständige deinen Satz, oder drück nochmal Enter, um es trotzdem einzutragen.","Alles löschen und wie am ersten Tag neu beginnen.","Alles ist gekauft","Alles bleibt auf diesem Gerät. Melde dich bei deinem Claude Konto an, um deinen Kalender überall zu haben.","Alles bereit, jetzt bist du dran","Alle auf Plume sehen es, bis Mitternacht.","Dein ganzer Kalender in einer Datei, zum Aufbewahren oder Wiederherstellen.","Die ganze App bekommt einen sanften Ton deiner Farbe, immer lesbar in hell und dunkel.","Weg","Weg 30 Min.","Arbeit","Zu groß, mach es kürzer.","Sehr groß","Du siehst ihre Posts auf diesem Gerät nicht mehr","Meintest du","Anleitung","Aufgabe gelöscht","Aufgaben","Lade die Erweiterung herunter. Klicke in Downloads mit rechts auf die .zip Datei und dann","Herunterladen","Eins weniger","Eins mehr","Ein kleiner Name?","Ein kleines Widget mit deinem aktuellen Moment, deinen Aufgaben und deiner freien Zeit. Auf deinem Mac bleibt es über den anderen Fenstern.","Eine andere, z. B. Museum, Laden…","Jeden Tag eine Kopie, 7 Tage online gespeichert.","Eine Idee, um Plume besser zu machen?","Eine Liste","Ein Bereich Einkauf in Mein Bereich, mit deinem Warenkorb und seiner Summe.","Eine Serie","Ein Schritt vor den Erinnerungen","Einfarbig","Bestätigen","Meine ersten 3 Kreationen verkaufen","Leeren","Diese Woche leeren…","Warenkorb leeren","Ansehen","Die ganze Ideenbox ansehen","Den ganzen Tag sehen","Ansehen ↗","Lautstärke","Gesamtansicht","Ansicht beim Öffnen","Ansicht, Tag, Wege, Feiertage, Farben, Einkauf","Wochenende","Kalenderzoom","Kalenderzoom Standard, tippen zum Ändern (Strg oder ⌘ + Alt + Plus oder Minus)","füge es hinzu","angepasst","mindestens 7 Stunden","insgesamt","zu den gleichen Zeiten","diesen Monat, von 300 €","diese Woche","hake deine Morgen ab","kurzes Nickerchen","Schlaf","sozialer Jetlag","oben rechts, klicke auf","zwischen 22 und 23 Uhr","und wähle den Ordner","z. B. Monatseinkauf","optional","bremste das Melatonin","Feiertag","Tage","frei heute","funktioniert besser als Ausschlafen, weil sich deine Aufstehzeit nicht verschiebt. In einer Studie,","Min.","Melatonin","pro Monat","pro Woche","deine Zeit, ganz sanft","tippen, um mehrere zu wählen","tippe auf einen Tag","Es pendelt sich ein","Schreib etwas oder füge ein Bild hinzu","Schreib deinen ersten Satz, er landet hier.","Elegant","Einmalig","Einmalig, ohne Farbe oder Kategorie","Schritt","Schritt entfernt","↺ Kamera","⌘ oder Strg + Z rückgängig · ⌘ oder Strg + Umschalt + Z wiederholen · Strg + Y wiederholen · ⌘ oder Strg + Alt + Plus oder Minus zoomen · ⌘ oder Strg + K schnell hinzufügen · ⌘ oder Strg + , Einstellungen · V Pfeil · P Stift · D duplizieren · E Radierer · Entf löschen · Esc schließen · ← → Woche","● Aufnehmen","✓ Empfohlen","🎞️ Video","🎥 Aufnehmen","📷 Foto oder GIF","Sprache","Die Sprache der App auf diesem Gerät.","Français","English","Español","Deutsch","Der Feed","Im Feed teilen","Der Feed ist in der Plume App. Öffne plume-note.web.app, um die Posts aller live zu sehen.","Der Feed ist in der Plume App (plume-note.web.app)","Der Feed antwortet nicht.","Offline. Der Feed aktualisiert sich, sobald das Netz zurück ist.","Feed wird geladen…","Aus dem Feed entfernen","Aus dem Feed entfernt","Es ist im Feed","Dieser Post ist aus dem Feed verschwunden","Diese Datei ist zu groß für den Feed.","Antwort gesendet","Wird gesendet…","Dein Post","Sicher? Nochmal tippen zum Entfernen","Sicher?","Eine Antwort, ein Foto, ein GIF oder ein Video.","Deine Antwort…","gerade eben","Reagieren","Video nicht lesbar","Dieses GIF ist zu groß (höchstens 1,4 MB).","Das Video ist immer noch zu groß. Höchstens 10 Sekunden.","Dieses Video kann nicht verkleinert werden. Film es direkt in Plume.","Dein Browser kann dieses Video nicht verkleinern. Film es direkt in Plume.","Verwenden","Nochmal","■ Stopp","Senden gerade nicht möglich","Melde dich neu an, um den Feed zu sehen.","Du kannst nur deine eigenen Posts entfernen.","Du hast heute viel gepostet. Der Feed beginnt um Mitternacht von vorn.","Dieser GIF-Link wird nicht erkannt.","Diese Datei wird nicht unterstützt.","Guten Abend","Meine Wand"]};
const I18X={"10 secondes au plus.":["10 seconds max.","10 segundos como máximo.","Höchstens 10 Sekunden."],"10 minutes":["10 minutes","10 minutos","10 Minuten"],"12 photos au maximum":["12 photos max","12 fotos como máximo","Höchstens 12 Fotos"],"2 fois":["2 times","2 veces","2 Mal"],"20 à 48 % de risque de décès en moins":["20 to 48% lower risk of death","entre un 20 y un 48 % menos de riesgo de muerte","20 bis 48 % weniger Sterberisiko"],"33 % de risque en plus":["33% higher risk","un 33 % más de riesgo","33 % höheres Risiko"],"5 minutes de moins":["5 minutes less","5 minutos menos","5 Minuten weniger"],"5 minutes de plus":["5 minutes more","5 minutos más","5 Minuten mehr"],"Ma phrase de la semaine…":["My sentence of the week…","Mi frase de la semana…","Mein Satz der Woche…"],"Tes cases se vident toutes seules chaque mois.":["Your boxes clear themselves every month.","Tus casillas se vacían solas cada mes.","Deine Kästchen leeren sich jeden Monat von selbst."],"Tu coches jusqu’à atteindre ton total.":["You tick until you reach your total.","Marcas hasta llegar a tu total.","Du hakst ab, bis du deine Summe erreichst."],"Un clic sur n’importe quel site, et le produit arrive dans Mes produits.":["On your PC, the Plume extension adds the product from the open page in one click, on DM, Leclerc, Lidl or any site. It lands in My products on its own, and you put it in the cart whenever you like.","En tu PC, la extensión Plume añade en un clic el producto de la página abierta, en DM, Leclerc, Lidl o cualquier web. Llega solo a Mis productos, y lo pones en la cesta cuando quieras.","Auf deinem PC fügt die Plume Erweiterung das Produkt der offenen Seite mit einem Klick hinzu, bei DM, Leclerc, Lidl oder jeder anderen Seite. Es landet von selbst in Meine Produkte, und du legst es in den Warenkorb, wann du willst."],"Télécharge l’extension. Le Mac la décompresse tout seul dans Téléchargements (sinon double‑clique sur le fichier .zip).":["Download the extension. Your Mac unzips it on its own in Downloads (otherwise double-click the .zip file).","Descarga la extensión. El Mac la descomprime solo en Descargas (si no, haz doble clic en el archivo .zip).","Lade die Erweiterung herunter. Der Mac entpackt sie von selbst in Downloads (sonst doppelklicke auf die .zip Datei)."],"dans la barre d’adresse (sur Edge,":["in the address bar (on Edge,","en la barra de direcciones (en Edge,","in die Adressleiste ein (bei Edge,"],"Épingle l’icône Plume (la pièce de puzzle en haut à droite), clique dessus et colle ta clé une seule fois.":["Pin the Plume icon (the puzzle piece at the top right), click it and paste your key once.","Fija el icono de Plume (la pieza de puzle arriba a la derecha), haz clic y pega tu clave una sola vez.","Hefte das Plume Symbol an (das Puzzleteil oben rechts), klicke darauf und füge deinen Schlüssel einmal ein."],"Rien de prévu":["Nothing planned","Nada previsto","Nichts geplant"],"Objectif modifié":["Goal updated","Objetivo modificado","Ziel geändert"],"Mon code de parrainage": ["My referral code", "Mi código de invitación", "Mein Einladungscode"], "À donner à une amie pour qu’elle s’inscrive.": ["Plume is private. Give this code to a friend so she can sign up.", "Plume es privada. Da este código a una amiga para que pueda registrarse.", "Plume ist privat. Gib diesen Code einer Freundin, damit sie sich anmelden kann."], "Code copié": ["Code copied", "Código copiado", "Code kopiert"],"Archives": ["Archive", "Archivo", "Archiv"], "Archives du Fil": ["Feed archive", "Archivo del Hilo", "Fil-Archiv"], "Rangé chaque soir à minuit. Gardé 30 jours.": ["Every night at midnight, the day's feed is stored here. We keep it 30 days.", "Cada noche a medianoche, el Hilo del día se guarda aquí. Lo conservamos 30 días.", "Jede Nacht um Mitternacht wird der Fil des Tages hier abgelegt. Wir behalten ihn 30 Tage."], "Rien d’archivé pour l’instant. Reviens demain ✨": ["Nothing archived yet. Come back tomorrow ✨", "Nada archivado por ahora. Vuelve mañana ✨", "Noch nichts archiviert. Komm morgen wieder ✨"], "Ce jour‑là, le Fil était calme.": ["That day, the feed was quiet.", "Ese día, el Hilo estuvo tranquilo.", "An diesem Tag war der Fil ruhig."], "Vocal": ["Voice", "Audio", "Sprachnachricht"], "Touche pour parler · 1 min": ["Tap to talk · 1 min", "Toca para hablar · 1 min", "Tippen zum Sprechen · 1 Min"], "Touche pour arrêter": ["Tap to stop", "Toca para parar", "Tippen zum Stoppen"],"Ferme à 00h00": ["Closes at 12am", "Cierra a las 00h00", "Schließt um 0 Uhr"], "Quoi de neuf ?": ["What's new?", "¿Qué hay de nuevo?", "Was gibt's Neues?"], "Nouveau fil": ["New thread", "Nuevo hilo", "Neuer Thread"], "Sois la première aujourd’hui ✨": ["Be the first today ✨", "Sé la primera hoy ✨", "Sei heute die Erste ✨"], "J’aime": ["Like", "Me gusta", "Gefällt mir"], "Rechercher un GIF": ["Search a GIF", "Buscar un GIF", "GIF suchen"], "Propulsé par GIPHY": ["Powered by GIPHY", "Con la tecnología de GIPHY", "Powered by GIPHY"], "Dessin": ["Drawing", "Dibujo", "Zeichnung"], "Dessiner": ["Draw", "Dibujar", "Zeichnen"], "Police": ["Font", "Fuente", "Schrift"], "Aucun GIF trouvé.": ["No GIF found.", "No se encontró ningún GIF.", "Kein GIF gefunden."], "Nouveau post": ["New post", "Nueva publicación", "Neuer Post"], "Répondre…": ["Reply…", "Responder…", "Antworten…"], "Gomme": ["Eraser", "Goma", "Radierer"],"Partager en image": ["Share as an image", "Compartir como imagen", "Als Bild teilen"], "Une jolie image de ta phrase, prête pour Instagram ou tes messages.": ["A pretty image of your sentence, ready for Instagram or your messages.", "Una imagen bonita de tu frase, lista para Instagram o tus mensajes.", "Ein schönes Bild deines Satzes, bereit für Instagram oder deine Nachrichten."], "Image Instagram": ["Instagram image", "Imagen para Instagram", "Instagram-Bild"], "Story": ["Story", "Historia", "Story"], "Post": ["Post", "Publicación", "Post"], "Image impossible pour le moment": ["Image not possible right now", "No se puede crear la imagen ahora", "Bild gerade nicht möglich"], "Image enregistrée, ajoute‑la dans Instagram": ["Image saved, add it in Instagram", "Imagen guardada, añádela en Instagram", "Bild gespeichert, füge es in Instagram hinzu"]};
const TR=LANG==='fr'?null:(()=>{const m=new Map(),L=I18[LANG],j=['en','es','de'].indexOf(LANG);const nk=k=>k.trim().replace(/[\u00a0\u202f]/g,' ');I18.k.forEach((k,i)=>{if(L[i])m.set(nk(k),L[i])});for(const k in I18X)m.set(nk(k),I18X[k][j]);return m})();
const TOUT=TR?new Set(TR.values()):null;
const LW={en:{days:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],sd:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],mon:['January','February','March','April','May','June','July','August','September','October','November','December'],ms:['Jan.','Feb.','Mar.','Apr.','May','Jun.','Jul.','Aug.','Sep.','Oct.','Nov.','Dec.'],au:' – ',w:'Week of ',ago:['just now','%d min ago','%d h ago']},
 es:{days:['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],sd:['lun','mar','mié','jue','vie','sáb','dom'],mon:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],ms:['ene.','feb.','mar.','abr.','may.','jun.','jul.','ago.','sept.','oct.','nov.','dic.'],au:' – ',w:'Semana del ',ago:['ahora mismo','hace %d min','hace %d h']},
 de:{days:['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],sd:['Mo','Di','Mi','Do','Fr','Sa','So'],mon:['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],ms:['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sept.','Okt.','Nov.','Dez.'],au:' – ',w:'Woche vom ',ago:['gerade eben','vor %d Min.','vor %d Std.']}};
const FRD=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],FRSD=['lun','mar','mer','jeu','ven','sam','dim'],FRM=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],FRMS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const capF=s=>s.charAt(0).toUpperCase()+s.slice(1);
function trWords(s){const W=LW[LANG];let o=s;const rep=(fr,to)=>{fr.forEach((f,i)=>{const re=new RegExp('(^|[^A-Za-zÀ-ÿ])('+f.replace('.','\\.')+')(?![A-Za-zÀ-ÿ])','gi');o=o.replace(re,(m,a,b)=>a+(b.charAt(0)===b.charAt(0).toUpperCase()&&b.charAt(0)!==b.charAt(0).toLowerCase()?capF(to[i]):to[i]))})};
 rep(FRM,W.mon);rep(FRMS.filter(x=>x.endsWith('.')),FRMS.filter(x=>x.endsWith('.')).map(x=>W.ms[FRMS.indexOf(x)]));rep(FRD,W.days);return o}
const TP=[[/^(Bonjour|Bonsoir) (.+)$/,(m,a,b)=>tr1(a)+' '+b],
 [/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (\d+) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)( \d{4})?$/i,(m,d,n,mo,y)=>{const W=LW[LANG],D=W.days[FRD.indexOf(d.toLowerCase())],M=W.mon[FRM.indexOf(mo.toLowerCase())],dd=d[0]===d[0].toUpperCase()?capF(D):D;y=y||'';return LANG==='en'?`${dd} ${n} ${M}${y}`:LANG==='es'?`${dd} ${n} de ${M}${y?' de'+y:''}`:`${dd}, ${n}. ${M}${y}`}],
 [/^(\d+) à faire$/,(m,n)=>n+({en:' to do',es:' por hacer',de:' zu erledigen'})[LANG]],
 [/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche), (coché|pas coché)$/,(m,a,b)=>LW[LANG].days[FRD.indexOf(a)]+', '+({en:b==='coché'?'ticked':'not ticked',es:b==='coché'?'marcado':'sin marcar',de:b==='coché'?'abgehakt':'nicht abgehakt'})[LANG]],
 [/^(\d+) sur (\d+)$/,(m,a,b)=>a+({en:' of ',es:' de ',de:' von '})[LANG]+b],
 [/^(.+) € l’unité$/,(m,a)=>a+({en:' € each',es:' € la unidad',de:' € pro Stück'})[LANG]],
 [/^(\d+) produits? · (.+)$/,(m,n,b)=>n+' '+({en:+n>1?'items':'item',es:+n>1?'productos':'producto',de:+n>1?'Produkte':'Produkt'})[LANG]+' · '+b],
 [/^(\d+) produits? achetés?$/,(m,n)=>n+({en:' bought',es:' comprados',de:' gekauft'})[LANG]],
 [/^(\d+) articles?$/,(m,n)=>n+' '+({en:+n>1?'items':'item',es:+n>1?'artículos':'artículo',de:+n>1?'Artikel':'Artikel'})[LANG]],
 [/^(\d+) (min|h) avant$/,(m,n,u)=>({en:`${n} ${u} before`,es:`${n} ${u} antes`,de:`${n} ${u==='h'?'Std.':'Min.'} vorher`})[LANG]],
 [/^\/14 jours(?: · (\d+) d’affilée)?$/,(m,n)=>({en:'/14 days',es:'/14 días',de:'/14 Tage'})[LANG]+(n?' · '+n+({en:' in a row',es:' seguidos',de:' in Folge'})[LANG]:'')],
 [/^Mettre (.+) au panier$/,(m,a)=>({en:`Add ${a} to the cart`,es:`Poner ${a} en la cesta`,de:`${a} in den Warenkorb`})[LANG]],
 [/^Enlever (.+) du panier$/,(m,a)=>({en:`Remove ${a} from the cart`,es:`Quitar ${a} de la cesta`,de:`${a} aus dem Warenkorb`})[LANG]],
 [/^(.+) au panier$/,(m,a)=>({en:`${a} in the cart`,es:`${a} en la cesta`,de:`${a} im Warenkorb`})[LANG]],
 [/^Changer la couleur de (.+)$/,(m,a)=>({en:'Change the color of ',es:'Cambiar el color de ',de:'Farbe ändern von '})[LANG]+tr1(a)],
 [/^Humeur (.+), touche pour changer$/,(m,a)=>({en:'Mood ',es:'Ánimo ',de:'Stimmung '})[LANG]+tr1(a)+({en:', tap to change',es:', toca para cambiar',de:', tippen zum Ändern'})[LANG]],
 [/^Humeur ([a-zéèêàç’ ]+) (\S+)$/,(m,a,e)=>tr1(capF(a))+' '+e],
 [/^Vrai temps libre (\S+), entre ton réveil et ton coucher\.$/,(m,a)=>({en:`Real free time ${a}, between waking up and bedtime.`,es:`Tiempo libre real ${a}, entre tu despertar y tu hora de dormir.`,de:`Echte freie Zeit ${a}, zwischen Aufwachen und Schlafengehen.`})[LANG]],
 [/^Plume · version (.+)$/,(m,a)=>'Plume · '+({en:'version ',es:'versión ',de:'Version '})[LANG]+trWords(a)],
 [/^En direct · le Fil s’efface à minuit, encore (.+)$/,(m,a)=>({en:`Live · the Feed clears at midnight, ${a} left`,es:`En directo · el Hilo se borra a medianoche, quedan ${a}`,de:`Live · der Feed wird um Mitternacht gelöscht, noch ${a}`})[LANG]],
 [/^Phrase de la semaine du (.+)$/,(m,a)=>({en:'Sentence of the week of ',es:'Frase de la semana del ',de:'Satz der Woche vom '})[LANG]+trWords(a)],
 [/^Semaine du (.+)$/,(m,a)=>LW[LANG].w+trWords(a.replace(' au ',LW[LANG].au))],
 [/^(\d+(?: \S+)?) au (\d+.*)$/,(m,a,b)=>trWords(a+LW[LANG].au+b)],
 [/^Touche encore pour modifier (.+)$/,(m,a)=>({en:'Tap again to edit ',es:'Toca otra vez para editar ',de:'Nochmal tippen zum Bearbeiten: '})[LANG]+a],
 [/^il y a (\d+) min$/,(m,n)=>LW[LANG].ago[1].replace('%d',n)],[/^il y a (\d+) h$/,(m,n)=>LW[LANG].ago[2].replace('%d',n)],
 [/^Répondre à (.+)$/,(m,a)=>({en:'Reply to ',es:'Responder a ',de:'Antworten an '})[LANG]+a],
 [/^Post de (.+)$/,(m,a)=>({en:'Post by ',es:'Publicación de ',de:'Post von '})[LANG]+a],
 [/^Masquer les posts de (.+)$/,(m,a)=>({en:'Hide posts from ',es:'Ocultar las publicaciones de ',de:'Posts ausblenden von '})[LANG]+a],
 [/^Voir les (\d+) réponses$/,(m,n)=>({en:`See the ${n} replies`,es:`Ver las ${n} respuestas`,de:`Alle ${n} Antworten ansehen`})[LANG]],
 [/^Réagir (.+)$/,(m,a)=>tr1('Réagir')+' '+a],
 [/^(\d+) phrases?$/,(m,n)=>n+' '+({en:+n>1?'sentences':'sentence',es:+n>1?'frases':'frase',de:+n>1?'Sätze':'Satz'})[LANG]],
 [/^Couleur (#?\w+)$/,(m,a)=>tr1('Couleur')+' '+a],
 [/^(Réveil|Coucher) (\d.*)$/,(m,a,b)=>tr1(a)+' '+b],
 [/^Ta plante a poussé (.*)$/,(m,a)=>({en:'Your plant has grown ',es:'Tu planta ha crecido ',de:'Deine Pflanze ist gewachsen '})[LANG]+a],
 [/^Tous tes trajets font (.*)$/,(m,a)=>({en:'All your trips take ',es:'Todos tus trayectos duran ',de:'Alle deine Wege dauern '})[LANG]+a],
 [/^Calendrier en zoom (.+)$/,(m,a)=>tr1('Calendrier en zoom')+' '+tr1(a)],
 [/^Mon objectif · (.+) sur (.+)$/,(m,a,b)=>tr1('Mon objectif')+' · '+a+({en:' of ',es:' de ',de:' von '})[LANG]+b]];
const trC=new Map();
function tr1(s){if(!TR||!s)return s;const t=s.trim().replace(/[\u00a0\u202f]/g,' ');if(!t)return s;const wrap=r=>r==null?s:(s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0]);if(trC.has(t))return wrap(trC.get(t));
 let r=TR.get(t);
 if(r==null&&!TOUT.has(t)){for(const[re,f]of TP){const m=t.match(re);if(m){r=f(...m);break}}
  if(r==null&&t.includes(' · ')){const P=t.split(' · '),Q=P.map(x=>tr1(x));if(Q.some((x,i)=>x!==P[i]))r=Q.join(' · ')}
  if(r==null&&(/\d/.test(t)||/^[A-Za-zÀ-ÿ.]+( \d{4})?$/.test(t))){const w=trWords(t);if(w!==t)r=w}
  if(r==null){const i=FRSD.indexOf(t.toLowerCase());if(i>=0)r=t===t.toLowerCase()?LW[LANG].sd[i].toLowerCase():LW[LANG].sd[i]}}
 if(trC.size>5000)trC.clear();trC.set(t,r==null?null:r);return wrap(r)}
const TRSKIP='.ev b,.big,.steps li>span,.swn>span,.wtx,.wvcard p,.wptx,.wkt,.wpost header b,.wkid b,.txt,.gmap,[data-nt],textarea,script,style,[contenteditable]',TRALW=new Set(['Éphémère','Rien de prévu','Sans nom','Éphémère, sans couleur ni catégorie']);
function trNode(n){if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest(TRSKIP)&&!TRALW.has(n.nodeValue.trim()))return;const v=n.nodeValue;if(!v||!/[A-Za-zÀ-ÿ]/.test(v))return;const r=tr1(v);if(r!==v)n.nodeValue=r;return}
 if(n.nodeType!==1)return;
 for(const a of ['placeholder','title','aria-label']){const v=n.getAttribute&&n.getAttribute(a);if(v){const r=tr1(v);if(r!==v)n.setAttribute(a,r)}}
 const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let x;
 while(x=w.nextNode()){if(x.nodeType===3)trNode(x);else for(const a of ['placeholder','title','aria-label']){const v=x.getAttribute(a);if(v){const r=tr1(v);if(r!==v)x.setAttribute(a,r)}}}}
if(TR){document.documentElement.lang=LANG;const go=()=>{trNode(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes')trNode(m.target);else m.addedNodes.forEach(trNode)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']})};
 if(document.body)go();else document.addEventListener('DOMContentLoaded',go)}
function setLang(l){try{localStorage.setItem('plume-lang',l)}catch(e){}location.reload()}
/* saisie rapide : quelques mots courants des autres langues ramenés au français avant l'analyse */
function qLang(x){if(LANG==='fr')return x;let s=' '+x+' ';const W=LW[LANG];
 W.days.forEach((d,i)=>{s=s.replace(new RegExp('([\\s,])'+d+'(?=[\\s,.])','gi'),'$1'+FRD[i])});W.mon.forEach((d,i)=>{s=s.replace(new RegExp('([\\s,])'+d+'(?=[\\s,.])','gi'),'$1'+FRM[i])});
 const R={en:[[/\bday after tomorrow\b/gi,'après-demain'],[/\btomorrow\b/gi,'demain'],[/\btoday\b/gi,'aujourd\'hui'],[/\btonight\b/gi,'ce soir'],[/\bnext (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/gi,'$1 prochain'],[/\bevery day\b/gi,'tous les jours'],[/\bevery (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/gi,'tous les $1'],[/\bevery week\b/gi,'chaque semaine'],[/\bnoon\b/gi,'midi'],[/\bmidnight\b/gi,'minuit'],[/\b(\d{1,2})(?::(\d{2}))?\s*pm\b/gi,(m,h,mm)=>((+h%12)+12)+'h'+(mm||'')],[/\b(\d{1,2})(?::(\d{2}))?\s*am\b/gi,(m,h,mm)=>(+h%12)+'h'+(mm||'')],[/\bat (\d{1,2})(?![\d:h]| ?[ap]m)/gi,'à $1h'],[/\bat (?=\d)/gi,'à '],[/\bfrom (\d{1,2}h\d{0,2}) to (\d{1,2}h\d{0,2})/gi,'de $1 à $2']],
  es:[[/pasado mañana/gi,'après-demain'],[/\bmañana\b/gi,'demain'],[/\bhoy\b/gi,'aujourd\'hui'],[/\besta noche\b/gi,'ce soir'],[/\bcada día\b|\btodos los días\b/gi,'tous les jours'],[/\bcada semana\b/gi,'chaque semaine'],[/\bmediodía\b/gi,'midi'],[/\bmedianoche\b/gi,'minuit'],[/\ba las (\d{1,2})(?![\d:h])/gi,'à $1h'],[/\ba las (?=\d)/gi,'à '],[/\bde (\d{1,2}(?:[:h]\d{2})?) a (\d{1,2}(?:[:h]\d{2})?)\b/gi,'de $1h à $2h'],[/\bpróximo (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b|\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) que viene\b/gi,(m,a,b)=>(a||b)+' prochain']],
  de:[[/(^|\s)übermorgen\b/gi,'$1après-demain'],[/\bmorgen\b/gi,'demain'],[/\bheute abend\b/gi,'ce soir'],[/\bheute\b/gi,'aujourd\'hui'],[/\bjeden tag\b|\btäglich\b/gi,'tous les jours'],[/\bjede woche\b|\bwöchentlich\b/gi,'chaque semaine'],[/\bmittag\b/gi,'midi'],[/\bmitternacht\b/gi,'minuit'],[/\bnächsten? (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/gi,'$1 prochain'],[/\bum (\d{1,2})(?![\d:h]| ?uhr)/gi,'à $1h'],[/\bum (?=\d)/gi,'à '],[/\bvon (\d{1,2}(?::\d{2})?)(?: uhr)? bis (\d{1,2}(?::\d{2})?)(?: uhr)?/gi,'de $1h à $2h'],[/\b(\d{1,2})(?::(\d{2}))?\s*uhr\b/gi,(m,h,mm)=>h+'h'+(mm||'')]]}[LANG]||[];
 for(const[a,b]of R)s=s.replace(a,b);s=s.replace(/\b(\d{1,2}):(\d{2})\b/g,'$1h$2').replace(/(\d{1,2}h\d{0,2})h\b/g,'$1');return s.trim()}

{
const CONFIG={"id": "__UID__", "name": "", "cats": [], "template": [], "posts": [], "mine": [], "goal": "", "gainGoal": 300};CONFIG.id=window.PLUME_UID||"local";
let START=7,END=24,SNAP=15;
const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x};
const wd=d=>(d.getDay()+6)%7;
const mon=d=>addD(d,-wd(d));
const fm=m=>(m>=1440?'0':Math.floor(m/60))+'h'+(m%60?pad(m%60):'');
const fd=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?pad(m%60):'');
const toT=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60);
const fromT=v=>{const[a,b]=(v||'0:0').split(':').map(Number);return a*60+(b||0)};
const cap=s=>s.replace(/^./,c=>c.toUpperCase());
const MS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const DN=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const MN=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const KEY='agenda-'+CONFIG.id+'-v3';
const POSTC=['#fff3a8','#ffd6e3','#d8f1e0','#dfe3ff','#ffe2c6'];
const okUrl=u=>/^https:\/\/[^\s]+$/i.test(u||'');
const isVid=u=>/youtu\.?be|vimeo|tiktok|instagram\.com\/(reel|p)|dailymotion|\.mp4/i.test(u||'');
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};

/* état */
function fresh(){return{name:'',avatar:'',travel:30,sound:'goutte',vol:.6,defRem:30,cats:[],ev:[],posts:[],goals:[],links:[],photos:[],cur:null,view:innerWidth<700?'day':'week',
 sleep:{wk:480,we:480,bed:1380,weOn:false},ui:{sleepCal:false},onboarded:false,tut:false,tutSpace:false}}
let st;const BOOT_EMPTY=(()=>{try{return !localStorage.getItem(KEY)}catch(e){return true}})();try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
let readyRes;const READY=new Promise(r=>readyRes=r);setTimeout(()=>readyRes(),6000);
if(!st||!Array.isArray(st.cats))st=fresh();
if(!st.ui)st.ui={};st.ui={start:7,end:24,snap:15,dur:60,ws:1,we:true,wn:true,fs:1,font:'rounded',motion:true,defView:'last',...st.ui};
function applyUI(){if(!st.sl)st.sl={};if(!st.ui.slOn2){st.ui.slOn2=1;st.ui.sleepCal=true}if(!st.hab)st.hab={};(st.cats||[]).forEach(c=>{if(/pay[ée]|double/i.test(c.name)&&/mus[ée]e/i.test(c.name))c.name='Musée X2'});st.ui=Object.assign(st.ui||{},{start:7,end:24,snap:15,dur:60,ws:1,we:true,wn:true,fs:1,font:'rounded',motion:true,defView:'last',skin:'plein'},{...(st.ui||{})});if(!st.ui.sk26){st.ui.skin='plein';st.ui.sk26=1}if(!st.sleep)st.sleep={wk:480,we:570,bed:1410};if(!st.hol)st.hol={on:true,am:CONFIG.am!==false,key:true};const u=st.ui,r=document.documentElement;u.fs=ZOOMS.reduce((a,z)=>Math.abs(z[0]-(+u.fs||1))<Math.abs(a-(+u.fs||1))?z[0]:a,1);zoomBtn();START=u.start;END=u.end;SNAP=u.snap;r.style.setProperty('--fs',u.fs);r.style.setProperty('--font',{rounded:'ui-rounded,"SF Pro Rounded",-apple-system,BlinkMacSystemFont,Nunito,system-ui,sans-serif',classic:'-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Nunito,system-ui,sans-serif',serif:'ui-serif,"New York",Georgia,serif'}[u.font]||'');document.body.classList.toggle('calm',!u.motion);r.dataset.skin=u.skin==='plein'?'plein':'verre'}
if(st.ui.defView!=='last')st.view=st.ui.defView==='auto'?(innerWidth<700?'day':'week'):st.ui.defView;
if(!st.sleep)st.sleep={wk:480,we:570,bed:1410};if(!st.sl)st.sl={};
if(!st.hol)st.hol={on:true,am:CONFIG.am!==false,key:true};
function norm0(){}
function norm(){try{safeN=(st.ev||[]).length;safeJ=JSON.stringify(st)}catch(e){}(st.ev||[]).forEach(e=>{if(e.rep==='w')e.rep={f:'w',i:1,days:[wd(pd(e.date))]};else if(!e.rep||!e.rep.f)e.rep=null})}norm();
const hasPat=e=>!!(e&&e.rep&&e.rep.f);
const isRec=e=>!!(e&&(hasPat(e)||(e.more&&e.more.length)));
const DAY=86400000,dd=(a,b)=>Math.round((b-a)/DAY);
function hits(e,d){const r=e.rep,s=pd(e.date);if(d<s)return false;
 if(r.f==='d')return dd(s,d)%(r.i||1)===0;
 if(r.f==='wd')return wd(d)<5;
 if(r.f==='w')return (r.days&&r.days.length?r.days:[wd(s)]).includes(wd(d))&&(dd(mon(s),mon(d))/7)%(r.i||1)===0;
 if(r.f==='m'){const md=(d.getFullYear()-s.getFullYear())*12+d.getMonth()-s.getMonth();return d.getDate()===s.getDate()&&md%(r.i||1)===0}
 if(r.f==='y')return d.getDate()===s.getDate()&&d.getMonth()===s.getMonth()&&(d.getFullYear()-s.getFullYear())%(r.i||1)===0;
 return false}
function occurs(e,k){if((e.ex||[]).includes(k))return false;if(e.date===k||(e.more||[]).includes(k))return true;if(!hasPat(e))return false;const d=pd(k),r=e.rep;
 if((r.until&&k>r.until)||!hits(e,d))return false;
 if(r.count){let n=0;for(let x=pd(e.date);x<=d&&n<=r.count;x=addD(x,1))if(hits(e,x))n++;if(n>r.count)return false}
 return true}
const DL=['L','M','M','J','V','S','D'];
/* jours fériés et dates clés */
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
const lastSun=(y,m)=>{let d=new Date(y,m+1,0);while(d.getDay())d=addD(d,-1);return d};
const nthSun=(y,m,n)=>{let d=new Date(y,m,1);while(d.getDay())d=addD(d,1);return addD(d,7*(n-1))};
const HCACHE={};
function yearDays(y){if(HCACHE[y])return HCACHE[y];const H={},K={},p=easter(y),fx=(m,d)=>dkey(new Date(y,m,d)),put=(o,k,t)=>{o[k]=o[k]?o[k]+' · '+t:t};
 [[fx(0,1),'Jour de l’an'],[dkey(addD(p,1)),'Lundi de Pâques'],[fx(4,1),'Fête du Travail'],[fx(4,8),'Victoire 1945'],[dkey(addD(p,39)),'Ascension'],[dkey(addD(p,50)),'Lundi de Pentecôte'],[fx(6,14),'Fête nationale'],[fx(7,15),'Assomption'],[fx(10,1),'Toussaint'],[fx(10,11),'Armistice'],[fx(11,25),'Noël']].forEach(([k,t])=>put(H,k,t));
 const AM={};AM[dkey(addD(p,-2))]='Vendredi saint';AM[fx(11,26)]='Saint‑Étienne';
 let mere=lastSun(y,4);if(dkey(mere)===dkey(addD(p,49)))mere=nthSun(y,5,1);
 [[fx(1,14),'Saint‑Valentin'],[dkey(lastSun(y,2)),'Heure d’été (+1 h)'],[dkey(p),'Pâques'],[dkey(mere),'Fête des mères'],[dkey(nthSun(y,5,3)),'Fête des pères'],[fx(5,21),'Fête de la musique'],[dkey(lastSun(y,9)),'Heure d’hiver (−1 h)'],[fx(9,31),'Halloween'],[fx(11,24),'Réveillon de Noël'],[fx(11,31),'Réveillon du Nouvel An']].forEach(([k,t])=>put(K,k,t));
 return HCACHE[y]={H,AM,K}}
function dayInfo(k){const h=st.hol||{on:true,am:true,key:true},Y=yearDays(+k.slice(0,4));
 const fer=h.on?(Y.H[k]||(h.am?Y.AM[k]:'')||''):'';const key=h.key?(Y.K[k]||''):'';return{fer,key}}
function nextHoliday(){const t=new Date();for(let i=0;i<400;i++){const d=addD(t,i),inf=dayInfo(dkey(d));if(inf.fer)return{d,t:inf.fer,i}}return null}
function repText(r,date,more){const extra=(more||[]).length;if(!r||!r.f)return extra?'Le '+pd(date).getDate()+' et '+extra+' autre'+(extra>1?'s':'')+' date'+(extra>1?'s':''):'Une seule fois';const s=pd(date);let t;
 if(r.f==='d')t=r.i>1?`Tous les ${r.i} jours`:'Tous les jours';
 else if(r.f==='wd')t='Du lundi au vendredi';
 else if(r.f==='w'){const ds=(r.days&&r.days.length?r.days:[wd(s)]).slice().sort();const names=ds.map(i=>'le '+DN[i]);const l=names.length>1?names.slice(0,-1).join(', ')+' et '+names.at(-1):names[0];t=(r.i>1?`Toutes les ${r.i} semaines, `:'Chaque semaine, ')+(ds.length===7?'tous les jours':l)}
 else if(r.f==='m')t=(r.i>1?`Tous les ${r.i} mois`:'Chaque mois')+', le '+s.getDate();
 else t='Chaque année, le '+s.getDate()+' '+MN[s.getMonth()];
 if(r.until){const u=pd(r.until);t+=`, jusqu’au ${u.getDate()} ${MN[u.getMonth()]}`}else if(r.count)t+=`, ${r.count} fois`;if(extra)t+=`, et ${extra} date${extra>1?'s':''} en plus`;return t}
try{setTimeout(()=>applyIcon(st&&st.ui&&st.ui.icon),0)}catch(e){}
let BOOTV='week';let anchor=(()=>{try{const o=JSON.parse(localStorage.getItem('plume-anchor')||'null');if(o&&Date.now()-o.at<3*3600000){if(o.v)BOOTV=o.v;return new Date(o.d)}}catch(e){}return new Date()})(),tool='sel',dir=0,SEL=[];
try{if(st&&['day','week','month','year'].includes(BOOTV))st.view=BOOTV}catch(e){}
addEventListener('pagehide',()=>{try{localStorage.setItem('plume-anchor',JSON.stringify({d:anchor.getTime(),v:st.view,at:Date.now()}))}catch(e){}});document.addEventListener('visibilitychange',()=>{if(document.hidden)try{localStorage.setItem('plume-anchor',JSON.stringify({d:anchor.getTime(),v:st.view,at:Date.now()}))}catch(e){}});
const icPin='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
const placeOf=e=>((e&&e.loc)||(cat(e&&e.c)||{}).place||'').trim();
const isMapLink=a=>/^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.|maps\.apple\.com|waze\.com)/i.test(String(a||'').trim());
const mapName=a=>{a=String(a||'').trim();if(!isMapLink(a))return a;try{const u=new URL(a),m=u.pathname.match(/\/place\/([^/]+)/);if(m)return decodeURIComponent(m[1].replace(/\+/g,' '));const q=u.searchParams.get('q')||u.searchParams.get('query')||u.searchParams.get('daddr')||u.searchParams.get('destination');if(q)return q}catch(e){}return 'Lieu Google Maps'};
const gmapUrl=a=>isMapLink(a)?String(a).trim():'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a);
const mapUrl=a=>{if(isMapLink(a)){const n=mapName(a);return n&&n!=='Lieu Google Maps'?'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(n):String(a).trim()}const q=encodeURIComponent(a);return /Mac|iPhone|iPad|iPod/.test(navigator.userAgent)?'https://maps.apple.com/?daddr='+q:'https://www.google.com/maps/dir/?api=1&destination='+q};
const ZOOMS=[[1,'Standard'],[1.15,'Grand'],[1.3,'Très grand']];
function zoomBtn(){const b=$('zoomB');if(!b)return;const i=ZOOMS.findIndex(z=>z[0]===st.ui.fs);b.dataset.z=i;b.hidden=st.view==='month'||st.view==='year';b.title='Zoom du calendrier '+(ZOOMS[i]||ZOOMS[0])[1].toLowerCase()+', touche pour changer (Ctrl ou ⌘ + Alt + plus ou moins)'}
function setZoom(d,abs){const i=Math.max(0,ZOOMS.findIndex(z=>z[0]===st.ui.fs));const j=abs!=null?abs:Math.max(0,Math.min(ZOOMS.length-1,i+d));st.ui.fs=ZOOMS[j][0];save();render();toast('Calendrier en zoom '+ZOOMS[j][1].toLowerCase())}
const MOODS=[['','Neutre','🤍',''],['calme','Sereine','🌿','#5f9e86'],['joie','Joyeuse','☀️','#e0a43a'],['tendre','Tendre','🌸','#e07a9c'],['energie','Pleine d’énergie','⚡','#ee7b4f'],['reve','Rêveuse','🌙','#8a7ad8'],['focus','Concentrée','🎯','#4a86d0'],['fatigue','Fatiguée','🌙','#2f4275'],['melancolie','Mélancolique','🌧️','#9fb6d8'],['fiere','Fière','✨','#b05fb0'],['amour','Amoureuse','💗','#d9506e'],['zen','Apaisée','🍵','#8aa05a']];
const moodOf=()=>MOODS.find(m=>m[0]===st.mood&&m[0]);
const baseAcc=()=>{const m=moodOf();return m?m[3]:(st.accent||'')};
const ICONS=[['rose','Rose','#ffc2d4','#c9bfff','#fff'],['nuit','Nuit','#1c2a66','#3b2d6e','#e9e4ff'],['sauge','Sauge','#cfe9d6','#9fcfb5','#fff'],['peche','Pêche','#ffd9b8','#ffb3a7','#fff'],['creme','Crème','#fbf4ea','#efe3d3','#c98aa7'],['encre','Encre','#2b2232','#4a3b55','#ffc2d4']];
const icoSvg=(a,b,f)=>`<svg viewBox="0 0 64 64" width="52" height="52"><defs><linearGradient id="ig${a.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#ig${a.slice(1)})"/><path d="M44 14c-12 2-22 12-24 28l-3 8 4-2c3-9 9-16 17-21-6 6-10 12-12 19 10-2 17-11 18-32z" fill="${f}"/></svg>`;
function applyIcon(k){k=k||'rose';try{localStorage.setItem('plume-icon',k)}catch(e){}if(!window.PLUME_APPV)return;const q=s=>document.querySelector(s);const t=q('link[rel=apple-touch-icon]'),i=q('link[rel=icon]');
 if(t)t.href=k==='rose'?'icons/apple-touch-icon.png':'icons/alt/'+k+'-180.png';if(i)i.href=k==='rose'?'icons/icon-192.png':'icons/alt/'+k+'-192.png';
 fetch('manifest.webmanifest').then(r=>r.json()).then(m=>{if(k!=='rose')m.icons=[{src:location.origin+'/icons/alt/'+k+'-192.png',sizes:'192x192',type:'image/png'},{src:location.origin+'/icons/alt/'+k+'-512.png',sizes:'512x512',type:'image/png'}];m.start_url=location.origin+'/';const l=q('link[rel=manifest]');if(l)l.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:'application/manifest+json'}))}).catch(()=>{})}
const ACCS=[['#e2557a','Framboise'],['#ff7eb6','Rose'],['#7b6cf6','Lilas'],['#4fae8b','Sauge'],['#f08a4b','Pêche'],['#4a9be8','Ciel'],['#2b2232','Encre']];
const mq=matchMedia('(prefers-color-scheme: dark)');

/* couleurs intelligentes : l'interface s'accorde à la couleur choisie et reste lisible */
function hexRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
function rgbHsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s*100,l*100]}
function hsl(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return'#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
const lum=hex=>{const c=hexRgb(hex).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const AMB={fatigue:{'--acc':'#a9bcff','--onacc':'#0e1530','--bg':'#0e1530','--card':'#16204a','--soft':'#1d2958','--line':'#25336a','--hov':'#2a3a76','--seg':'#1d2958','--segon':'#2f4080','--sheet':'#16204a','--top':'#0e1530cc','--today':'#1a2554','--dash':'#33448a','--nextbg':'linear-gradient(135deg,#1c2a66,#2a2560)','--nextink':'#cdd7ff','--ink':'#eef1ff','--mut':'#97a3d1','--glass':'#ffffff12'},
 melancolie:{'--acc':'#5f7ba6','--onacc':'#ffffff','--bg':'#edf2f9','--card':'#fafcff','--soft':'#e3eaf4','--line':'#d4deec','--hov':'#dbe4f1','--seg':'#e0e8f3','--segon':'#ffffff','--sheet':'#fafcff','--top':'#edf2f9cc','--today':'#f3f7fc','--dash':'#c2d0e4','--nextbg':'linear-gradient(135deg,#dde7f5,#e5e5f4)','--nextink':'#4a5d7e','--ink':'#2c3546','--mut':'#7684a0','--glass':'#ffffff80'}};
function smartTheme(dark){const r=document.documentElement,base=baseAcc();
 ['--ink','--mut'].forEach(k=>r.style.removeProperty(k));
 if(AMB[st.mood]){const A=AMB[st.mood];for(const k in A)r.style.setProperty(k,A[k]);moodBtn();return}
 if(!base){/* neutre : doux, chaud, calé sur clair ou sombre */
  const N=dark?{'--acc':'#ddd5cf','--onacc':'#1a181c','--bg':'#141316','--card':'#1c1b1e','--soft':'#252327','--line':'#2c2a2e','--hov':'#302e33','--seg':'#252327','--segon':'#37343a','--sheet':'#1c1b1e','--top':'#141316cc','--today':'#232126','--dash':'#3a373d','--nextbg':'linear-gradient(135deg,#2b282b,#25252c)','--nextink':'#cdc6cb'}
   :{'--acc':'#5b5361','--onacc':'#ffffff','--bg':'#f7f5f3','--card':'#ffffff','--soft':'#f1eeeb','--line':'#e9e4df','--hov':'#ebe6e2','--seg':'#eeeae6','--segon':'#ffffff','--sheet':'#ffffff','--top':'#f7f5f3cc','--today':'#fbfaf8','--dash':'#ddd6d0','--nextbg':'linear-gradient(135deg,#f0ece8,#eae8ee)','--nextink':'#5c5560'};
  for(const k in N)r.style.setProperty(k,N[k]);moodBtn();return}
 let[h,sa,l]=rgbHsl(hexRgb(base));
 /* accent lisible sur le fond : on éclaircit en sombre, on fonce en clair */
 const card=dark?'#1e1922':'#ffffff';let acc=base,g=0;while(contrast(acc,card)<3&&g++<40){l+=dark?2:-2;acc=hsl(h,sa,Math.max(5,Math.min(92,l)))}
 r.style.setProperty('--acc',acc);
 /* texte posé sur l'accent : blanc ou encre, le plus lisible */
 r.style.setProperty('--onacc',contrast(acc,'#ffffff')>=2.6?'#ffffff':'#2b2232');
 const P=['--bg','--card','--soft','--line','--hov','--seg','--segon','--sheet','--top','--today','--dash','--nextbg','--nextink','--glass'];
 if(st.ui.smartCol===false||sa<8){P.forEach(k=>r.style.removeProperty(k));moodBtn();return}
 const S=Math.min(sa,60);
 const V=dark?{'--bg':hsl(h,S*.22,7.5),'--card':hsl(h,S*.2,11.5),'--soft':hsl(h,S*.2,16),'--line':hsl(h,S*.18,19),'--hov':hsl(h,S*.2,21),'--seg':hsl(h,S*.2,16),'--segon':hsl(h,S*.2,24),'--sheet':hsl(h,S*.2,11.5),'--top':hsl(h,S*.22,7.5)+'cc','--today':hsl(h,S*.3,14),'--dash':hsl(h,S*.18,24),'--nextbg':`linear-gradient(135deg,${hsl(h,S*.45,20)},${hsl((h+40)%360,S*.4,18)})`,'--nextink':hsl(h,S*.25,80)}
 :{'--bg':hsl(h,S*.5,97.6),'--card':'#ffffff','--soft':hsl(h,S*.45,95),'--line':hsl(h,S*.4,91),'--hov':hsl(h,S*.45,91.5),'--seg':hsl(h,S*.45,93),'--segon':'#ffffff','--sheet':'#ffffff','--top':hsl(h,S*.5,97.6)+'cc','--today':hsl(h,S*.8,98.5),'--dash':hsl(h,S*.35,85),'--nextbg':`linear-gradient(135deg,${hsl(h,S*1.2,93)},${hsl((h+40)%360,S*1.1,93)})`,'--nextink':hsl(h,S*.35,35)};
 for(const k in V)r.style.setProperty(k,V[k]);moodBtn()}
function moodBtn(){const b=$('moodB');if(!b)return;const m=moodOf();b.innerHTML=`<i style="background:${m?m[3]:'conic-gradient(from 200deg,#e9e4df,#cfc6cc,#e9e4df)'}"></i><span>${m?m[2]:'🤍'}</span>`;b.title=m?'Humeur '+m[1]+', touche pour changer':'Mon humeur, change la couleur de l’app'}
function moodDlg(){
 sheet(`<h2>Ton humeur du moment</h2><p class="hint">L’app prend la couleur de ton humeur.</p>
 <div class="moods" id="mdL">${MOODS.map(([id,n,e,c])=>`<button data-m="${id}" class="${(moodOf()?st.mood:'')===id&&(id||!st.accent)?'on':''}"><i style="background:${c||'conic-gradient(from 200deg,#ece7e2,#cdc4ca,#ece7e2)'}">${e}</i><span>${n}</span></button>`).join('')}</div>
 <div class="acts"><button class="btn pri" id="mdOk">Terminé</button></div>`,sh=>{
  sh.querySelector('#mdL').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.mood=b.dataset.m;if(!st.mood)st.accent='';save();const m=moodOf();toast(m?'Humeur '+m[1].toLowerCase()+' '+m[2]:'Retour au neutre');sh.querySelectorAll('#mdL button').forEach(y=>y.classList.toggle('on',y===b));applyTheme()};
  sh.querySelector('#mdOk').onclick=()=>{render();close()}})}
function applyTheme(){const r=document.documentElement,t=st.theme||'auto',vt=r.getAttribute('data-theme');
 let dark=t==='dark'||(t==='auto'&&(vt?vt==='dark':mq.matches));if(st.mood==='fatigue')dark=true;else if(st.mood==='melancolie')dark=false;r.dataset.mode=dark?'dark':'light';
 smartTheme(dark);$('cs').content=dark?'dark':'light'}
$('moodB').onclick=()=>moodDlg();
$('qaB').onclick=()=>{const o=document.body.classList.toggle('qa-open');$('qaB').setAttribute('aria-expanded',o);if(o)setTimeout(()=>$('qa').focus(),30);else $('qa').blur()};
$('toolsB').onclick=()=>{const o=document.body.classList.toggle('tools-open');$('toolsB').setAttribute('aria-expanded',o)};
/* glisser à gauche ou à droite pour changer de jour, de semaine ou de mois */
(()=>{let x0=null,y0=0,t0=0;const c=$('cal');c.addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('.ev,.night .hd'))return x0=null;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});c.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Date.now()-t0<600&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6&&tool==='sel')go(dx<0?1:-1)},{passive:true})})();
$('zoomB').onclick=()=>{const i=Math.max(0,ZOOMS.findIndex(z=>z[0]===st.ui.fs));setZoom(0,(i+1)%ZOOMS.length)};
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||!e.altKey)return;if(['=','+','Equal','NumpadAdd'].includes(e.key)||e.code==='Equal'||e.code==='NumpadAdd'){e.preventDefault();setZoom(1)}else if(e.key==='-'||e.code==='Minus'||e.code==='NumpadSubtract'){e.preventDefault();setZoom(-1)}else if(e.code==='Digit0'||e.code==='Numpad0'){e.preventDefault();setZoom(0,0)}});
mq.addEventListener&&mq.addEventListener('change',()=>{applyTheme()});
new MutationObserver(()=>{if((st.theme||'auto')==='auto')applyTheme()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const cat=id=>st.cats.find(c=>c.id===id)||(id==null||id==='_free'?{name:'Éphémère',col:'#efe8f6',eph:1}:{name:'Sans couleur',col:'#eeeeee'});
/* motif lisible sur chaque teinte : même famille de couleur, assez foncé pour se voir, jamais criard */
const deep=c=>{try{const[h,sa,l]=rgbHsl(hexRgb(c));const S=sa<12?sa:Math.min(72,sa*.8+18);let L=Math.max(28,l-30),d=hsl(h,S,L),g=0;while(contrast(d,c)<1.9&&g++<20){L=Math.max(18,L-3);d=hsl(h,S,L)}while(contrast(d,c)>3.2&&g++<40){L=Math.min(l-8,L+3);d=hsl(h,S,L)}return d}catch(e){return '#00000055'}};
const patOf=c=>c.pat||(c.dot?'dots':'');
const bg=c=>{const p=patOf(c);let d=p&&c.pat?deep(c.col):(c.dot||deep(c.col));if(!/^#[0-9a-f]{6}$/i.test(d||''))d='#8a7f8c';if(!/^#[0-9a-f]{3,8}$/i.test(c.col||''))return '#eee';return p==='dots'?`radial-gradient(circle,${d}b0 1.6px,transparent 2.1px) 0 0/10px 10px,${c.col}`:p==='stripes'?`repeating-linear-gradient(135deg,${d}${(()=>{try{const l=rgbHsl(hexRgb(c.col))[2];return l>88?'90':l>78?'6a':'4a'}catch(e){return '6a'}})()} 0 2.5px,transparent 2.5px 9px),${c.col}`:c.col};
const PAL_H=[[345,'Rose'],[12,'Corail'],[32,'Pêche'],[50,'Miel'],[85,'Anis'],[140,'Vert'],[168,'Menthe'],[198,'Ciel'],[222,'Bleu'],[262,'Lavande'],[300,'Mauve']];
const PAL_T=[[96,80],[91,78],[86,72],[80,62],[73,50]];
const PASTELS=(()=>{const o=[];PAL_T.forEach(([l,sa])=>PAL_H.forEach(([h])=>o.push(hsl(h,sa,l))));['#faf6f0','#f1e9df','#e6dccf','#e9e8ec','#dcdde3'].forEach(x=>o.push(x));return o})();

/* sauvegarde + compte */
let SYNC='local';function syncDot(s){SYNC=s;const d=$('sdot');if(!d)return;d.className='sdot '+s;const T={ok:'Tout est sauvegardé',saving:'Sauvegarde en cours',warn:navigator.onLine?'Souci de sauvegarde en ligne, tes données restent sur cet appareil':'Hors ligne, tout est gardé sur cet appareil et sera envoyé au retour du réseau',local:'Sauvegardé sur cet appareil'};$('clock').title=T[s]||'';$('clock').setAttribute('aria-label',T[s]||'')}
addEventListener('offline',()=>syncDot('warn'));addEventListener('online',()=>{if(ref){syncDot('saving');push()}else syncDot('local')});
let ref=null,pushT=null,lastRemote='',writing=false,again=false,localAt=+(localStorage.getItem(KEY+'-at')||0);
/* fusion à trois : base = dernière version commune, rien n'est jamais écrasé en bloc */
let BASE=null;try{const b0=localStorage.getItem(KEY+'-base');BASE=b0?JSON.parse(b0):null}catch(e){BASE=null}
function setBase(json){try{BASE=JSON.parse(json);localStorage.setItem(KEY+'-base',json)}catch(e){}}
const J=x=>JSON.stringify(x===undefined?null:x),EQ=(a,b)=>J(a)===J(b);
const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const idArr=a=>Array.isArray(a)&&a.length>0&&a.every(x=>isObj(x)&&x.id!=null);
function mergeArr(b,l,r){b=Array.isArray(b)?b:[];l=Array.isArray(l)?l:[];r=Array.isArray(r)?r:[];
 if(!(idArr(l)||idArr(r)||idArr(b))){if(l.every(x=>typeof x!=='object')&&r.every(x=>typeof x!=='object')){const bs=new Set(b.map(J));const out=[...r.filter(x=>!(bs.has(J(x))&&!l.some(y=>EQ(x,y))))];l.forEach(x=>{if(!bs.has(J(x))&&!out.some(y=>EQ(x,y)))out.push(x)});return out}return l}
 const M=a=>new Map(a.filter(x=>isObj(x)&&x.id!=null).map(x=>[String(x.id),x])),B=M(b),L=M(l),Rm=M(r),order=[];
 r.forEach(x=>isObj(x)&&x.id!=null&&order.push(String(x.id)));l.forEach(x=>{if(isObj(x)&&x.id!=null&&!order.includes(String(x.id))){const i=l.indexOf(x);let at=order.length;for(let k=i-1;k>=0;k--){const p=l[k];if(p&&p.id!=null&&order.includes(String(p.id))){at=order.indexOf(String(p.id))+1;break}}order.splice(at,0,String(x.id))}});
 const out=[];for(const id of order){const bi=B.get(id),li=L.get(id),ri=Rm.get(id);
  if(li&&ri)out.push(merge3(bi,li,ri));
  else if(li&&!ri){if(!bi||!EQ(li,bi))out.push(li)}
  else if(ri&&!li){if(!bi||!EQ(ri,bi))out.push(ri)}}
 return out}
function mergeUnion(l,r){return merge3(undefined,l,r)}
function merge3(b,l,r){if(EQ(l,r))return l;if(b!==undefined&&EQ(l,b))return r;if(b!==undefined&&EQ(r,b))return l;
 if(Array.isArray(l)||Array.isArray(r))return mergeArr(b,l,r);
 if(isObj(l)&&isObj(r)){const o={},bb=isObj(b)?b:{};new Set([...Object.keys(r),...Object.keys(l)]).forEach(k=>{const v=merge3(k in bb?bb[k]:undefined,l[k],r[k]);if(v!==undefined)o[k]=v});return o}
 return l===undefined?r:l}
var safeN,safeJ;
function safeKeep(json,why){try{const L=JSON.parse(localStorage.getItem('plume-safe')||'[]');L.unshift({at:Date.now(),json,why});localStorage.setItem('plume-safe',JSON.stringify(L.slice(0,5)))}catch(e){try{localStorage.setItem('plume-safe',JSON.stringify([{at:Date.now(),json,why}]))}catch(_){}}
 try{if(BK){const k=Date.now()%3;BK('safe-'+k).set({json,at:Date.now(),why})}}catch(e){}}
function save(){try{const n=(st.ev||[]).length;if(safeN!=null&&safeJ&&safeN-n>=3)safeKeep(safeJ,'Avant la disparition de '+(safeN-n)+' moments');safeN=n;safeJ=JSON.stringify(st)}catch(e){}
 typeof badge==='function'&&badge();typeof pushSoon==='function'&&pushSoon();typeof tray==='function'&&setTimeout(tray,50);localAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st));localStorage.setItem(KEY+'-at',localAt)}catch(e){toast('Mémoire pleine, retire une photo')}if(ref){syncDot(navigator.onLine?'saving':'warn');clearTimeout(pushT);pushT=setTimeout(push,700)}histUI()}
let gotRemote=false,held=false;
/* sauvegardes automatiques : une par jour, les 7 derniers jours gardés en ligne */
let BK=null;async function autoBk(json){if(!BK)return;const day=dkey(new Date());try{if(localStorage.getItem('plume-bk')===day)return;const L=JSON.parse(json);if(!L.onboarded&&!(L.ev||[]).length)return;await BK(new Date().getDay()).set({json,at:Date.now(),day});localStorage.setItem('plume-bk',day)}catch(e){}}
async function bkDlg(){if(!BK){const L=JSON.parse(localStorage.getItem('plume-safe')||'[]');if(!L.length){toast('Les sauvegardes en ligne arrivent dès que tu es connectée');return}}const BKr=BK||(k=>({get:async()=>({exists:false})}));
 sheet(`<h2>Mes sauvegardes</h2><p class="hint">Une copie par jour, gardée 7 jours.</p><div class="bkl" id="bkL"><p class="hint">Chargement…</p></div><div class="acts"><button class="btn pri" id="bkOk">Fermer</button></div>`,async sh=>{sh.querySelector('#bkOk').onclick=close;
  const out=[];for(const i of [0,1,2,3,4,5,6,'safe-0','safe-1','safe-2']){try{const x=await BKr(i).get();if(x.exists){const v=x.data();if(v&&v.json)out.push(v)}}catch(e){}}
  try{JSON.parse(localStorage.getItem('plume-safe')||'[]').forEach(v=>{if(v&&v.json&&!out.some(o=>o.at===v.at))out.push(v)})}catch(e){}
  out.sort((a,b)=>b.at-a.at);const L=sh.querySelector('#bkL');if(!L)return;
  L.innerHTML=out.length?out.map((v,i)=>{let n=0;try{n=(JSON.parse(v.json).ev||[]).length}catch(e){}const d=new Date(v.at);return `<div class="row"><span><b>${cap(DN[wd(d)])} ${d.getDate()} ${MN[d.getMonth()]}</b><br><span class="hint">à ${fm(d.getHours()*60+d.getMinutes())} · ${n} moment${n>1?'s':''}${v.why?' · '+esc(v.why):''}</span></span><button class="btn" data-i="${i}">Revenir ici</button></div>`}).join(''):'<p class="hint">Première copie dès ton prochain changement.</p>';
  L.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const v=out[+b.dataset.i];if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Confirmer';b.classList.add('danger');return}
   try{snap();const o=JSON.parse(v.json);Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,o);save();close();render();toast('Agenda remis comme le '+new Date(v.at).getDate()+' '+MN[new Date(v.at).getMonth()],'',true)}catch(x){toast('Cette sauvegarde est illisible')}}})}
async function push(){if(!ref)return;if(!gotRemote){held=true;return}if(writing){again=true;return}writing=true;
 try{if(!navigator.onLine)throw{code:'offline'};const json=JSON.stringify(st);lastRemote=json;await ref.set({json,at:Date.now()});setBase(json);syncDot('ok');autoBk(json)}catch(e){syncDot('warn');if(e&&e.code==='quota_exceeded')toast('Espace en ligne plein, retire des photos');else if(e&&e.code==='invalid_argument'){ref=null;$('cloud').classList.remove('on');toast('Trop de photos pour sauvegarder. Retires‑en une ou deux.')}}
 writing=false;if(again){again=false;push()}}
(async()=>{try{const C=window.claude;if(!C||!C.use)return readyRes();
 const [d,u]=await Promise.all([C.use('db'),C.use('user')]);if(!d||!u)return readyRes();const id=await u.id();if(!id)return readyRes();
 ref=d.doc('data/users/'+id+'/agenda3');BK=k=>d.doc('data/users/'+id+'/bk-'+k);let first=true;
 let OTHER=false;try{const u0=localStorage.getItem(KEY+'-uid');if(u0&&u0!==String(id)){OTHER=true;safeKeep(JSON.stringify(st),'Copie de cet appareil avant changement de compte');BASE=null;localStorage.removeItem(KEY+'-base')}localStorage.setItem(KEY+'-uid',String(id))}catch(e){}
 ref.onSnapshot(s=>{
  const cache=!!(s.metadata&&s.metadata.fromCache),pend=!!(s.metadata&&s.metadata.hasPendingWrites);
  if(cache&&!gotRemote){if(s.exists&&BOOT_EMPTY){const b=s.data();try{const r=JSON.parse(b.json);if(r&&r.cats){const v0=st.view;st=r;if(v0)st.view=v0;render()}}catch(e){}}return}
  const fresh0=BOOT_EMPTY&&!gotRemote;
  if(s.exists&&!pend){const b=s.data();if(b&&typeof b.json==='string'&&b.json!==lastRemote){try{const r=JSON.parse(b.json);if(r&&r.cats){
    const v0=st.view;let next,needPush=false;
    if(fresh0||OTHER||!st||!st.cats){next=r;OTHER=false}
    else{const cur=JSON.parse(JSON.stringify(st));next=merge3(BASE===null?undefined:BASE,cur,r);if(BASE===null){next=mergeUnion(cur,r)}needPush=!EQ(next,r)}
    if(v0)next.view=v0;
    const before=(st.ev||[]).length,after=(next.ev||[]).length;if(before-after>=3)safeKeep(JSON.stringify(st),'Avant une synchro qui retirait '+(before-after)+' moments');
    st=next;lastRemote=b.json;setBase(b.json);localAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st));localStorage.setItem(KEY+'-at',localAt)}catch(e){}
    safeN=(st.ev||[]).length;safeJ=JSON.stringify(st);
    if(st.onboarded&&window.onbRedraw){window.onbRedraw=null;close()}
    if(!(drag||$('dlg').classList.contains('open')&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#dlg')))render();
    gotRemote=true;readyRes();if(needPush||held){held=false;clearTimeout(pushT);pushT=setTimeout(push,300)}}}catch(e){console.error('plume-sync',e)}}}
  if(!gotRemote){if(!s.exists){gotRemote=true;readyRes();held=false;push()}else{readyRes();syncDot('warn')}}
  if(!s.exists&&gotRemote&&!window._plInit){window._plInit=1;push()}
  if(ref){$('cloud').classList.add('on');if(!pushT&&!writing&&SYNC!=='warn')syncDot('ok')}first=false},()=>{gotRemote=true;readyRes();ref=null;$('cloud').classList.remove('on');syncDot('warn')});
}catch(e){}})();

/* occurrences */
function occ(k){const d=pd(k),out=[];
 for(const e of st.ev)if(occurs(e,k))out.push({...e,od:k});
 return out.sort((a,b)=>a.s-b.s)}
const wakeReg=d=>st.sleep.weOn&&wd(d)>=5?st.sleep.we:st.sleep.wk;
const wakeOf=d=>{const o=(st.sl||{})[dkey(d)];return o&&o.w!=null?o.w:wakeReg(d)};
const bedOf=d=>{const o=(st.sl||{})[dkey(d)];return o&&o.b!=null?o.b:st.sleep.bed};
function freeMin(k,fromMin){const d=pd(k),w=Math.max(wakeOf(d),fromMin||0),b=bedOf(d);if(b<=w)return 0;
 const l=occ(k),iv=[...l.map(e=>[e.s,e.e]),...trips(l).map(t=>[t.s,t.e])].map(([a,c])=>[Math.max(a,w),Math.min(c,b)]).filter(([a,c])=>c>a).sort((x,y)=>x[0]-y[0]);
 let busy=0,cs=-1,ce=-1;iv.forEach(([a,c])=>{if(a>ce){if(ce>cs)busy+=ce-cs;cs=a;ce=c}else ce=Math.max(ce,c)});if(ce>cs)busy+=ce-cs;return b-w-busy}
function trips(list){const out=[];
 list.forEach(e=>{if(!cat(e.c).trip)return;const A=e.ta??(+st.travel||0),R=e.tr??(+st.travel||0);
  if(A>0){const b=Math.max(START*60,e.s-A);if(e.s>START*60&&!list.some(o=>o.id!==e.id&&o.e>b&&o.s<e.s))out.push({s:b,e:e.s,ev:e,k:'a'})}
  if(R>0){const a=Math.min(END*60,e.e+R);if(e.e<END*60&&!list.some(o=>o.id!==e.id&&o.s<a&&o.e>e.e))out.push({s:e.e,e:a,ev:e,k:'r'})}});return out}

/* rendu */
const hp=()=>{const v=getComputedStyle(document.documentElement).getPropertyValue('--hp').trim();const n=parseFloat(v);return n?(v.endsWith('rem')?n*parseFloat(getComputedStyle(document.documentElement).fontSize):n):52};
const wkStart=d=>st.ui.ws===0?addD(d,-d.getDay()):mon(d);
const days=()=>(st.view==='month'||st.view==='year')?(()=>{const a=new Date(anchor.getFullYear(),anchor.getMonth(),1),n=new Date(a.getFullYear(),a.getMonth()+1,0).getDate();return Array.from({length:n},(_,i)=>addD(a,i))})():st.view==='day'?[addD(anchor,0)]:[0,1,2,3,4,5,6].map(i=>addD(wkStart(anchor),i)).filter(d=>st.ui.we||wd(d)<5);
const isoW=d=>{const t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+3-wd(d)),f=new Date(t.getFullYear(),0,4);return 1+Math.round(((t-f)/864e5-3+wd(f))/7)};
const FIT_IN='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',FIT_OUT='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
function fitH(){const r=document.documentElement;const fit=st.fit!==false;if(!MOB()){$('fit').innerHTML=fit?FIT_OUT:FIT_IN;$('fit').title=fit?'Agrandir les heures':'Voir toute la journée'}else{try{mobBar()}catch(e){}}
 const zf=+st.ui.fs||1;if(!fit){if(zf>1)r.style.setProperty('--hp',Math.round(52*zf)+'px');else r.style.removeProperty('--hp');return}
 const top=$('cal').getBoundingClientRect().top+scrollY,avail=innerHeight-Math.min(top,innerHeight*.55)-(innerWidth<700?20:40)-(innerWidth<700&&st.view==='day'?8:58);
 const base=Math.max(innerWidth<=560?46:innerHeight<620?22:16,Math.min(64,Math.floor(avail/(END-START+.6))));r.style.setProperty('--hp',Math.round(zf>1?Math.max(base*zf,zf>1.2?60:44):base)+'px')}
let rzT;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{fitH();cal()},120)});
function render(){if(typeof MOB==='function'){document.body.classList.toggle('mob',MOB())}if(st.cats.length&&st.cur!=='_free'&&!st.cats.some(c=>c.id===st.cur))st.cur=st.cats[0].id;if(!st.cats.length)st.cur=null;const y0=scrollY;applyUI();applyTheme();header();pal();fitH();cal();side();space();if(Math.abs(scrollY-y0)>1)scrollTo(0,y0);requestAnimationFrame(()=>{if(Math.abs(scrollY-y0)>1)scrollTo(0,y0)})}
function mobBar(){const m=MOB(),q=document.querySelector('.qrow'),f=$('fit'),z=$('zoomB'),vc=document.querySelector('.vctl');if(!q||!f||!z||!vc)return;
 if(m&&f.parentNode!==q){let sp=q.querySelector('.qsp');if(!sp){sp=document.createElement('span');sp.className='qsp'}q.prepend(f,z,sp)}else if(!m&&f.parentNode===q){vc.append(z,f)}
 if(m){const d=st.view==='day',w=st.view==='week',t=d?st.ui.tight!==false:st.ui.wkList!==true;f.classList.add('modeb');f.innerHTML=t?(d?'<span>⤒</span>Journée entière':'<span>▦</span>Vue globale'):'<span>↕</span>Défilement';f.title=t?'Passer en défilement':'Tout voir sur un écran';f.style.display=d||w?'':'none';z.style.display=d?'':'none'}else{f.classList.remove('modeb');f.style.display='';z.style.display=''}}
/* passage fluide vers un jour (mois, année) */
function goDay(k){const f=()=>{anchor=pd(k);st.view='day';save();render()};
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(document.startViewTransition&&!rm){document.documentElement.classList.add('vt-zoom');const t=document.startViewTransition(f);t.finished.finally(()=>document.documentElement.classList.remove('vt-zoom'))}else{f();const g=document.querySelector('#cal>*');if(g&&!rm){g.classList.add('zin')}}}
function header(){zoomBtn();try{mobBar()}catch(e){}try{const tk=dkey(new Date());$('todayB').classList.toggle('isnow',days().some(d=>dkey(d)===tk))}catch(e){}const n=new Date(),h=n.getHours();
 $('hi').textContent=(h<5||h>=18?'Bonsoir ':'Bonjour ')+(st.name||'');
 $('today').textContent=cap(DN[wd(n)])+' '+n.getDate()+' '+MN[n.getMonth()];
 $('av').innerHTML=st.avatar?`<img alt="" src="${st.avatar}">`:esc((st.name||'?')[0].toUpperCase());
 const ds=days(),a=ds[0],b=ds[ds.length-1];
 $('wk').textContent=st.view==='day'?cap(DN[wd(a)])+' '+a.getDate()+' '+MN[a.getMonth()]+(()=>{const i=dayInfo(dkey(a));return i.fer||i.key?' · '+(i.fer||i.key):''})():a.getMonth()===b.getMonth()?`${a.getDate()} au ${b.getDate()} ${MN[b.getMonth()]}`:`${a.getDate()} ${MN[a.getMonth()]} au ${b.getDate()} ${MN[b.getMonth()]}`;
 if(st.view==='month')$('wk').textContent=cap(MN[anchor.getMonth()])+' '+anchor.getFullYear();
 if(st.view==='year')$('wk').textContent=String(anchor.getFullYear());
 if(st.ui.wn&&st.view!=='month'&&st.view!=='year')$('wk').insertAdjacentHTML('beforeend',`<small class="wn">S${isoW(ds[Math.floor(ds.length/2)])}</small>`);$('jump').value=dkey(anchor);[...$('view').children].forEach(x=>x.classList.toggle('on',x.dataset.v===st.view));document.body.classList.toggle('erase',tool==='erase');document.body.classList.toggle('dupmode',tool==='dup');document.body.classList.toggle('selmode',tool==='sel')}
let penArmed=true;
function penSync(){const live=tool!=='sel'&&!(tool==='pen'&&MOB()&&!penArmed);document.body.classList.toggle('drawing',live);document.body.classList.toggle('pen-idle',tool==='pen'&&MOB()&&!penArmed);const b=document.querySelector('#pal [data-t="pen"]');if(b)b.classList.toggle('idle',tool==='pen'&&MOB()&&!penArmed)}
function pal(){setTimeout(penSync,0);
 const icPen='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z"/><path d="m14 7 3 3"/></svg>';
 const icDup='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
 const icGum='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20h12M5.5 15.5l8-8a2 2 0 0 1 3 0l2.5 2.5a2 2 0 0 1 0 3L13 19H8.5z"/><path d="m9 12 5 5"/></svg>';
 const icSel='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3.5v15l4.2-3.9 2.8 6.3 2.7-1.2-2.7-6.2h5.8z"/></svg>';
 const hint={sel:'',pen:'',dup:'Glisse pour copier, touche pour doubler.',erase:'Gomme les moments, ou trace un cadre pour en effacer plusieurs.'}[tool];
 $('pal').innerHTML=`<button class="tb${tool==='sel'?' on':''}" data-t="sel" title="Flèche, pour sélectionner et naviguer (V)" aria-label="Flèche">${icSel}</button><button class="tb${tool==='pen'?' on':''}" data-t="pen" title="Crayon" aria-label="Crayon">${icPen}</button><button class="tb${tool==='dup'?' on':''}" data-t="dup" title="Dupliquer, ou Alt + glisser" aria-label="Dupliquer">${icDup}</button><button class="tb${tool==='erase'?' on':''}" data-t="erase" title="Gomme" aria-label="Gomme">${icGum}</button><button class="tb tbv" data-t="voice" title="Dis‑le, Plume prépare le moment" aria-label="Dis‑le à Plume"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>`
 +`<div class="cols-w${tool==='pen'?'':' hide'}"><span class="sep"></span><button class="swn free${st.cur==='_free'?' on':''}" data-c="_free" title="Éphémère, sans couleur ni catégorie"><i></i><span>Éphémère</span></button>`+st.cats.map(x=>`<button class="swn${st.cur===x.id?' on':''}" data-c="${x.id}" title="${st.cur===x.id?'Touche encore pour modifier '+esc(x.name):esc(x.name)}"><i style="background:${bg(x)}"></i><span>${esc(x.name)}</span></button>`).join('')
 +`<button class="tb" data-t="cats" title="Mes couleurs" aria-label="Mes couleurs"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>`
 +(hint?`<span class="thint">${hint}</span>`:'')+(tool==='erase'?`<button class="tb more" data-t="more" title="Plus d’options" aria-label="Plus d’options"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></svg></button>`:'')}
function monthCal(){const a=new Date(anchor.getFullYear(),anchor.getMonth(),1),ws=st.ui.ws??1,off=((a.getDay()-ws)+7)%7,start=addD(a,-off),tk=dkey(new Date());
 const end=new Date(a.getFullYear(),a.getMonth()+1,0),cells=Math.ceil((off+end.getDate())/7)*7;const names=[0,1,2,3,4,5,6].map(i=>DN[wd(addD(start,i))].slice(0,3));
 const g=document.createElement('div');g.className='mv'+(dir>0?' in-l':dir<0?' in-r':'');dir=0;
 let h=names.map(n=>`<div class="mvh">${cap(n)}</div>`).join('');
 for(let i=0;i<cells;i++){const d=addD(start,i),k=dkey(d),inM=d.getMonth()===a.getMonth(),L=occ(k),inf=dayInfo(k),max=3;
  h+=`<div class="mvd${inM?'':' out'}${k===tk?' today':''}" data-k="${k}"><div class="mvn"><b>${d.getDate()}</b>${inf.fer?`<em title="${esc(inf.fer)}">férié</em>`:''}</div>${L.slice(0,max).map(e=>{const c=cat(e.c);return `<button class="mve" data-id="${e.id}" data-od="${e.od||''}" data-k="${k}" style="background:${bg(c)}" title="${esc((e.t||c.name)+' · '+fm(e.s)+' à '+fm(e.e))}"><i>${fm(e.s)}</i> ${esc(e.t||c.name)}</button>`}).join('')}${L.length>max?`<span class="mvm">+${L.length-max}</span>`:''}</div>`}
 g.innerHTML=h;$('cal').replaceChildren(g)}
function yearCal(){const Y=anchor.getFullYear(),ws=st.ui.ws??1,tk=dkey(new Date());
 const g=document.createElement('div');g.className='yrv'+(dir>0?' in-l':dir<0?' in-r':'');dir=0;let h='';
 for(let m=0;m<12;m++){const a=new Date(Y,m,1),off=((a.getDay()-ws)+7)%7,n=new Date(Y,m+1,0).getDate();let cnt=0,c='';
  const ini=[0,1,2,3,4,5,6].map(i=>DN[(((ws+6)%7)+i)%7][0].toUpperCase());
  for(let i=0;i<off;i++)c+='<span></span>';
  for(let d=1;d<=n;d++){const k=dkey(new Date(Y,m,d)),L=occ(k);cnt+=L.length;const col=L.length?bg(cat(L[0].c)):'';
   c+=`<button class="yrd${k===tk?' yr-td':''}${L.length?' yr-has':''}" data-k="${k}" title="${d} ${MN[m]}${L.length?' · '+L.length+' moment'+(L.length>1?'s':''):''}"${L.length?` style="--yc:${col.includes('gradient')?cat(L[0].c).col:col}"`:''}>${d}</button>`}
  h+=`<section class="yrm${Y===new Date().getFullYear()&&m===new Date().getMonth()?' yr-now':''}"><button class="yrh" data-m="${m}"><b>${cap(MN[m])}</b>${cnt?`<small>${cnt}</small>`:''}</button><div class="yrw">${ini.map(x=>`<i>${x}</i>`).join('')}</div><div class="yrg">${c}</div></section>`}
 g.innerHTML=h;$('cal').replaceChildren(g)}
const MOB=()=>innerWidth<=560;let touchSel=false;addEventListener('pointerdown',e=>{touchSel=(e.pointerType==='touch'&&tool==='sel')||(tool==='pen'&&MOB()&&!penArmed)},true);
function dayStrip(){const ws=wkStart(anchor),tk=dkey(new Date()),ak=dkey(anchor);return '<div class="dstrip">'+[0,1,2,3,4,5,6].map(i=>{const d=addD(ws,i),k=dkey(d),n=occ(k);return `<button class="ds${k===ak&&st.view==='day'?' on':''}${k===tk?' td':''}" data-k="${k}"><small>${DN[wd(d)].slice(0,3)}</small><b>${d.getDate()}</b><span>${n.slice(0,3).map(e=>`<i style="background:${cat(e.c).col}"></i>`).join('')}</span></button>`}).join('')+'</div>'}
function weekList(){const ws=wkStart(anchor),tk=dkey(new Date()),g=document.createElement('div');g.className='wl'+(dir>0?' in-l':dir<0?' in-r':'');dir=0;let h='';
 for(let i=0;i<7;i++){const d=addD(ws,i),k=dkey(d),L=occ(k).sort((a,b)=>a.s-b.s),inf=dayInfo(k);if(!st.ui.we&&wd(d)>4&&!L.length)continue;
  h+=`<section class="wd${k===tk?' td':''}"><button class="wdh" data-k="${k}"><b>${cap(DN[wd(d)])} ${d.getDate()}</b>${inf.fer?`<em>${esc(inf.fer)}</em>`:''}<span>${L.length?L.length+' moment'+(L.length>1?'s':''):''}</span></button>
  ${L.length?L.map(e=>{const c=cat(e.c),pl=placeOf(e);return `<button class="wev" data-id="${e.id}" data-k="${k}"><i style="background:${bg(c)}"></i><span><b>${esc(e.t||c.name)}</b><small>${fm(e.s)} à ${fm(e.e)}${pl?' · '+esc(mapName(pl)):''}</small></span></button>`}).join(''):'<p class="wnone">Rien de prévu</p>'}</section>`}
 g.innerHTML=h;$('cal').replaceChildren(g)}
/* journée resserrée sur téléphone : heures vides fines, heures occupées grandes */
let YMAP=null;const Ym=(m,H)=>YMAP?YMAP.y(m):(m-START*60)/60*H;
function tightMap(k,H){const ks=Array.isArray(k)?k:[k],L=ks.flatMap(x=>occ(x)),tk=dkey(new Date()),wkg=ks.length>1;
 let a0=1e9,b0=-1;const mark=(a,b)=>{a0=Math.min(a0,a);b0=Math.max(b0,b)};
 L.forEach(e=>mark(e.s,e.e));try{trips(L).forEach(t=>mark(t.s,t.e))}catch(x){}
 if(ks.includes(tk)){const d=new Date(),m=d.getHours()*60+d.getMinutes();if(m>=START*60&&m<=END*60)mark(m,m+1)}
 let a,b;if(b0<0){a=Math.max(START,8)*60;b=Math.min(END,20)*60}else{a=Math.max(START*60,Math.floor(a0/60)*60-60);b=Math.min(END*60,Math.ceil(b0/60)*60+60)}
 if(!wkg){a=START*60;b=END*60}
 else{a=START*60;b=END*60}
 const MIN=6*60;while(b-a<MIN&&(a>START*60||b<END*60)){if(a>START*60)a-=60;if(b-a<MIN&&b<END*60)b+=60}
 const hrs=(b-a)/60,T=Math.max(360,innerHeight-(wkg?150:190)),ph=Math.max(wkg?32:26,Math.min(96,Math.floor(T/hrs)));
 const y=m=>(Math.max(a,Math.min(b,m))-a)/60*ph;const inv=py=>a+Math.max(0,Math.min(b-a,py/ph*60));
 let lines='';for(let m=a+60;m<b;m+=60)lines+=`<i class="tl" style="top:${y(m)}px"></i>`;
 return {y,inv,lines,a,b,small:h=>h*60<a||h*60>b}}
(()=>{let tip=null;const show=el=>{if(!tip){tip=document.createElement('div');tip.id='evtip';document.body.appendChild(tip)}tip.textContent=el.dataset.tip;const r=el.getBoundingClientRect();tip.classList.add('on');const w=tip.offsetWidth,h=tip.offsetHeight;let x=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2)),y=r.bottom+6;if(y+h>innerHeight-8)y=r.top-h-6;tip.style.left=x+'px';tip.style.top=y+'px'};
 addEventListener('mouseover',e=>{const i=e.target.closest&&e.target.closest('.ninfo');if(i)show(i);else if(tip)tip.classList.remove('on')});addEventListener('scroll',()=>tip&&tip.classList.remove('on'),true)})();
function fitEvs(){document.querySelectorAll('#cal .cg .ev:not(.ghost)').forEach(el=>{el.classList.add('wrap');let k=1;el.style.setProperty('--k',k);const xs=el.classList.contains('xs');
 if(xs){const sp=el.querySelector('span');if(sp)sp.style.display='inline'}
 const bb=el.querySelector('b');if(bb&&!xs)el.classList.add('nobrk');const over=()=>el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1||(bb&&bb.scrollWidth>bb.clientWidth+1);
 let g=0;while(over()&&k>0.5&&g++<14){k=+(k-0.05).toFixed(2);el.style.setProperty('--k',k)}
 if(over()&&el.classList.contains('nobrk')){el.classList.remove('nobrk');k=1;el.style.setProperty('--k',k);g=0;while((el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)&&k>0.6&&g++<10){k=+(k-0.06).toFixed(2);el.style.setProperty('--k',k)}}
 if(xs&&(el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)){const sp=el.querySelector('span');if(sp)sp.style.display='none'}
 el.title=(el.querySelector('b')||{}).textContent+' · '+((el.querySelector('span')||{}).textContent||'')})}
function cal(){const y0=scrollY,r=calDraw();try{fitEvs()}catch(e){}if(Math.abs(scrollY-y0)>1)scrollTo(0,y0);requestAnimationFrame(()=>{if(Math.abs(scrollY-y0)>1)scrollTo(0,y0)});return r}
/* l’agenda commence une heure avant le réveil le plus tôt des jours affichés (et avant un moment plus matinal) */
function adjStart(ds){let s0=1e9,e0=-1;const sl=st.ui.sleepCal!==false;
 try{ds.forEach(d=>{if(sl){const w=wakeOf(d),b0=bedOf(d);if(w!=null){s0=Math.min(s0,Math.floor((w-30)/60));let b=b0==null?1380:b0;if(b<=w)b+=1440;e0=Math.max(e0,Math.ceil((b+30)/60))}}
  occ(dkey(d)).forEach(e=>{if(e.s!=null){s0=Math.min(s0,Math.floor(e.s/60));e0=Math.max(e0,Math.ceil((e.e||e.s+60)/60))}})})}catch(e){}
 if(s0>=1e9)s0=+st.ui.start||7;if(e0<0)e0=+st.ui.end||24;if(!sl){s0=Math.min(s0,+st.ui.start||7);e0=Math.max(e0,+st.ui.end||24)}
 START=Math.max(0,Math.min(23,s0));END=Math.max(START+1,Math.min(24,e0))}
function calDraw(){if(st.view==='month')return monthCal();if(st.view==='year')return yearCal();if(MOB()&&st.view==='week'&&st.ui.wkList===true)return weekList();const ds=days();adjStart(ds);const H=hp(),tk=dkey(new Date());YMAP=(MOB()&&st.view==='day'&&st.ui.tight!==false)?tightMap(dkey(ds[0]),H):(MOB()&&st.view==='week')?tightMap(ds.map(dkey),H):null;
 const g=document.createElement('div');g.className='cg'+(st.view==='day'?' day':MOB()?' wkg':'')+(YMAP?' tight':'')+(dir>0?' in-l':dir<0?' in-r':'');dir=0;
 g.style.gridTemplateColumns=`${Math.round((MOB()&&ds.length>1?32:46)*Math.max(1,+(st.ui&&st.ui.fs)||1))}px repeat(${ds.length},minmax(0,1fr))`;
 let h='<div></div>'+ds.map(d=>{const k=dkey(d),pins=st.posts.filter(p=>p.due===k&&!p.done).length;const inf=dayInfo(k);return `<button class="dh${k===tk?' today':''}${inf.fer?' fer':''}" data-k="${k}" title="${esc([inf.fer,inf.key].filter(Boolean).join(' · '))}"><small>${DN[wd(d)].slice(0,3)}</small><b>${d.getDate()}</b>${inf.fer||inf.key?`<em class="hl ${inf.fer?'f':'k'}">${esc(inf.fer||inf.key)}</em>`:'<em class="hl" style="visibility:hidden">.</em>'}<span class="pin">${'<i></i>'.repeat(Math.min(pins,3))}</span></button>`}).join('');
 h+='<div class="hours">'+Array.from({length:END-START+1},(_,i)=>`<div style="top:${Ym((START+i)*60,H)}px"${YMAP&&YMAP.small(START+i)?' class="sm"':''}>${(START+i)%24}h</div>`).join('')+'</div>';
 h+=ds.map(d=>`<div class="col${dkey(d)===tk?' today':''}${dayInfo(dkey(d)).fer?' fer':''}" data-k="${dkey(d)}" style="height:${Ym(END*60,H)}px">${YMAP?YMAP.lines:''}</div>`).join('');
 g.innerHTML=h;$('cal').replaceChildren(g);if(MOB()&&st.view==='day'){$('cal').insertAdjacentHTML('afterbegin',dayStrip());}
 ds.forEach(d=>{const k=dkey(d),col=g.querySelector(`.col[data-k="${k}"]`),list=occ(k);
  if(st.ui.sleepCal!==false){const k=dkey(d),w=wakeOf(d),b=bedOf(d),o=(st.sl||{})[k]||{};{const z=document.createElement('div'),hh=Ym(Math.max(w,START*60),H);z.className='night'+(o.w!=null?' moved':'')+(hh<14?' edge':'');z.style.top='0';z.style.height=hh+'px';z.innerHTML='<span data-sl="'+dkey(addD(d,-1))+'"><em>Réveil </em>'+fm(w)+(YMAP&&w<YMAP.a?' ↑':'')+'</span><i class="hd" data-sk="'+k+'" data-sw="w"></i>';col.appendChild(z)}
   {const bb=b<w?b+1440:b,yb=Ym(Math.min(bb,END*60),H),hb=Ym(END*60,H)-yb;const z=document.createElement('div');z.className='night bot'+(o.b!=null?' moved':'')+(hb<14?' edge':'');z.style.top=yb+'px';z.style.height=hb+'px';z.innerHTML='<i class="hd" data-sk="'+k+'" data-sw="b"></i><span data-sl="'+k+'"><em>Coucher </em>'+fm(b)+(YMAP&&bb>YMAP.b?' ↓':'')+'</span>';col.appendChild(z)
}}
  trips(list).forEach(t=>{const el=document.createElement('div');el.className='trip';el.dataset.id=t.ev.id;el.dataset.k=t.k;el.dataset.od=k;el.style.top=Ym(t.s,H)+1+'px';el.style.height=Math.max(10,Ym(t.e,H)-Ym(t.s,H)-2)+'px';el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${t.k==='a'?'<path d="M5 12h14M13 6l6 6-6 6"/>':'<path d="M19 12H5M11 6l-6 6 6 6"/>'}</svg><span>${fd(t.e-t.s)}</span>${st.ui.tripTime?`<em>·${t.k==='a'?fm(t.s):fm(t.e)}</em>`:''}`;el.title=(t.k==='a'?'Départ à '+fm(t.s):'Rentrée vers '+fm(t.e))+', '+fd(t.e-t.s)+'. Touche pour régler.';col.appendChild(el)});
  lanes(list).forEach(([e,i,n])=>col.appendChild(evEl(e,i,n)));
  if(k===tk){const n=new Date(),m=n.getHours()*60+n.getMinutes();if(m>=START*60&&(!YMAP||(m>=YMAP.a&&m<=YMAP.b))){const nl=document.createElement('div');nl.className='now';nl.style.top=Ym(m,H)+'px';col.appendChild(nl)}}})}
function ephName(id,k,s0,e0){sheet(`<h3>Un petit nom ?</h3><p class="hint" style="margin:-4px 0 12px">Moment éphémère, ${fm(s0)} à ${fm(e0)}. Sans couleur ni catégorie, juste pour cette fois.</p><div class="f"><input type="text" id="ephT" maxlength="60" placeholder="Ex. Appeler maman, pause, RDV…" autocomplete="off"></div><div class="acts"><button class="btn" id="ephX">Sans nom</button><button class="btn pr" id="ephOk">Poser</button></div>`,sh=>{const t=sh.querySelector('#ephT');setTimeout(()=>t.focus(),60);
 const ok=()=>{const e=st.ev.find(x=>x.id===id);if(e){e.t=t.value.trim();save();cal();side()}close();toast(e&&e.t?'« '+e.t+' » posé':'Moment éphémère posé','',true)};sh.querySelector('#ephOk').onclick=ok;sh.querySelector('#ephX').onclick=()=>{close();toast('Moment éphémère posé','',true)};t.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ok()}})})}
function lanes(list){const out=[];let grp=[],end=-1;
 const flush=()=>{const cols=[];grp.forEach(e=>{let i=cols.findIndex(x=>x<=e.s);if(i<0){i=cols.length;cols.push(0)}cols[i]=e.e;e._l=i});grp.forEach(e=>out.push([e,e._l,cols.length]));grp=[]};
 list.forEach(e=>{if(e.s>=end&&grp.length)flush();grp.push(e);end=Math.max(end,e.e)});if(grp.length)flush();return out}
const I={bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/></svg>',rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="m5 12 5 5 9-10"/></svg>'};
function evEl(e,i=0,n=1){const c=cat(e.c),H=hp(),el=document.createElement('div');el.className='ev'+(SEL.some(x=>x.id===e.id&&x.od===e.od)?' picked':'')+(c.eph?' eph':'');el.dataset.id=e.id;el.dataset.od=e.od;
 el.style.top=Ym(e.s,H)+1+'px';const hh=Math.max(YMAP?26:10,Ym(e.e,H)-Ym(e.s,H)-2);el.style.height=hh+'px';el.style.setProperty('--h',hh+'px');el.style.left=`calc(${i/n*100}% + 3px)`;el.style.width=`calc(${100/n}% - 6px)`;el.style.background=c.eph&&e.col?e.col:bg(c);if(c.eph&&e.col){el.classList.add('ephc');el.style.setProperty('--ec',e.col)}
 const hgt=Ym(e.e,H)-Ym(e.s,H);if(hgt<34)el.classList.add('xs');
 el.innerHTML=`<div class="rz t"></div><div class="flags">${e.n?`<i class="ninfo" data-tip="${esc(e.n)}" aria-label="Description">i</i>`:''}${(e.links||[]).length?I.link:''}${remsOf(e).length?I.bell+(remsOf(e).length>1?'<small class="rmn">'+remsOf(e).length+'</small>':''):''}${isRec(e)?I.rep:''}</div><b>${esc(e.t||c.name)}</b><span>${fm(e.s)} à ${fm(e.e)}</span><div class="rz b"></div>`;return el}
let postsPending=false;
function side(){const now=new Date(),nm=now.getHours()*60+now.getMinutes();let nx=null;
 for(let i=0;i<14&&!nx;i++){const d=addD(now,i),l=occ(dkey(d)).filter(e=>i>0||e.e>nm);if(l.length)nx={e:l[0],d,i}}
 let h='<h2>Et maintenant</h2>';
 if(nx){const e=nx.e,c=cat(e.c),now0=nx.i===0&&e.s<=nm;let w;
  if(now0)w='Jusqu’à '+fm(e.e);else if(nx.i===0){const m=e.s-nm;w=m<=180?'Dans '+fd(m):'À '+fm(e.s)}else w=(nx.i===1?'Demain':cap(DN[wd(nx.d)]))+' à '+fm(e.s);
  const A=e.ta??(+st.travel||0);if(c.trip&&A&&nx.i===0&&!now0)w+=' · pars à '+fm(Math.max(0,e.s-A));
  const pl=placeOf(e);h+=`<div class="big"><span class="dot" style="width:18px;height:18px;background:${bg(c)}"></span>${esc(e.t||c.name)}</div><p class="when">${w}</p>${pl?`<a class="btn igo nxgo" href="${esc(mapUrl(pl))}" target="_blank" rel="noopener" title="${esc(mapName(pl))}">${icPin}Itinéraire</a><a class="gmap" href="${esc(gmapUrl(pl))}" target="_blank" rel="noopener">🗺️ ${esc(mapName(pl))} sur Google Maps</a>`:''}`}
 else h+='<div class="big">Rien de prévu</div>';
 const tl=occ(dkey(now)).filter(e=>e.e>nm);if(tl.length>1)h+='<div class="agenda">'+tl.slice(nx&&nx.i===0?1:0).map(e=>`<div><time>${fm(e.s)}</time><span class="dot" style="background:${bg(cat(e.c))}"></span>${esc(e.t||cat(e.c).name)}</div>`).join('')+'</div>';
 if(nm<bedOf(now)){const f=freeMin(dkey(now),nm);if(f>0)h+=`<p class="hint" style="margin-top:10px;color:var(--nextink)"><b>${fd(f)}</b> libres aujourd’hui</p>`}
 const nh=nextHoliday();if(nh&&nh.i<=7)h+=`<p class="hint" style="margin-top:4px">${esc(nh.t)} ${nh.i===0?'aujourd’hui':nh.i===1?'demain':DN[wd(nh.d)]}, férié</p>`;
 $('nextC').innerHTML=h;
 const left=st.posts.filter(p=>!p.done).length;$('pcount').textContent=st.posts.length?(left?left+' à faire':'tout est fait'):'';
 const _ae=document.activeElement;if(_ae&&_ae.closest&&_ae.closest('#posts .txt')&&st.posts.some(x=>x.id===_ae.closest('.post').dataset.p)){postsPending=true;return}postsPending=false;
 $('posts').innerHTML=st.posts.map(p=>`<div class="post${p.done?' done':''}" data-p="${p.id}" style="background:${p.col}"><span class="txt" contenteditable="true" spellcheck="false" data-ph="Écris ta tâche">${esc(p.txt)}</span><div class="pf"><button class="ck" data-a="done" aria-label="Cocher">${I.check}</button>${p.due?`<span>${pd(p.due).getDate()} ${MS[pd(p.due).getMonth()]}${p.time?' '+fm(fromT(p.time)):''}</span>`:''}<button class="more" data-a="more" aria-label="Options">···</button></div></div>`).join('')+(st.posts.length?'':'<button class="add-empty" id="addP0">Note ta première tâche</button>')}
$('addP').onclick=()=>{st.posts.unshift({id:uid(),txt:'',col:POSTC[st.posts.length%POSTC.length],done:false,due:'',time:''});save();side();const t=$('posts').querySelector('.txt');t&&t.focus()};
const LV=['Vidée','Fatiguée','Ça va','Bien','Pleine d’énergie'],LVC=['#c9bfd0','#f4b6c8','#f9d98f','#a9dcc0','#7fd1a6'];
const eur=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:n%1?2:0});
let enPick=null;
function goalsInit(){if(st.goals)st.goals.forEach(g=>{if(!g.steps){g.steps=[];g.type='steps'}});if(!st.goals)st.goals=[];if(false){st.goals=[{id:uid(),txt:(st.goal&&st.goal.txt)||CONFIG.goal||'Gagner mes premiers euros avec ce que je crée',type:'time',cats:(st.goal&&st.goal.cats)||CONFIG.mine||[],target:(st.goal&&st.goal.hours)||4,per:'w',col:'',type:'steps',steps:[]}]}}
function perRange(per){if(per==='m'){const a=new Date(anchor.getFullYear(),anchor.getMonth(),1);return[a,new Date(anchor.getFullYear(),anchor.getMonth()+1,0)]}if(per==='t')return[new Date(2000,0,1),new Date(2100,0,1)];const a=mon(anchor);return[a,addD(a,6)]}
const perKey=per=>per==='m'?dkey(anchor).slice(0,7):per==='t'?'total':dkey(mon(anchor));
const perTxt={w:'cette semaine',m:'ce mois‑ci',t:'au total'};
function goalVal(g){const[a,b]=perRange(g.per||'w');
 if(g.type==='time'){let m=0;if(g.per!=='t')for(let d=a;d<=b;d=addD(d,1))occ(dkey(d)).forEach(e=>{if(g.cats.includes(e.c))m+=e.e-e.s});return{val:m,tgt:g.target*60,lab:fd(m),sub:'sur '+g.target+' h'}}
 if(g.type==='tasks'){const n=st.posts.filter(p=>p.done&&p.doneAt&&(g.per==='t'||(p.doneAt>=dkey(a)&&p.doneAt<=dkey(b)))).length;return{val:n,tgt:g.target,lab:String(n),sub:'sur '+g.target+' tâche'+(g.target>1?'s':'')}}
 const n=(g.counts||{})[perKey(g.per||'w')]||0;return{val:n,tgt:g.target,lab:String(n),sub:'sur '+g.target+(g.unit?' '+g.unit:'')}}
function goalHint(g){const p=perTxt[g.per||'w'];if(g.type==='time')return 'Temps '+p+' en '+(st.cats.filter(c=>g.cats.includes(c.id)).map(c=>c.name).join(' et ')||'aucune couleur choisie');if(g.type==='tasks')return 'Tâches cochées '+p;return (g.unit?cap(g.unit):'Compteur')+' '+p+', touche +1 à chaque fois'}
/* concentration : une plante pousse pendant que tu restes concentrée */
const FDUR=[15,25,45,60,90];let fTick=null,fHidAt=0;
function fPlant(p,dead,sz=150){const a=dead?'#b8a99a':'color-mix(in srgb,var(--acc) 30%,#6fbf8a)',l=dead?'#c9bba9':'color-mix(in srgb,var(--acc) 70%,#7fc89a)',h=Math.round(8+70*Math.min(1,p*1.25));
 const lf=(x,y,r,o)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="5.5" fill="${l}" transform="rotate(${r} ${x} ${y})" opacity="${o}"/>`;
 const top=118-h,crown=p>.55?Math.min(1,(p-.55)/.45):0;
 return `<svg class="fplant${dead?' dead':''}" viewBox="0 0 120 160" width="${sz}" height="${sz*4/3}" aria-hidden="true"><ellipse cx="60" cy="150" rx="34" ry="5" fill="#0000000f"/>
 <path d="M34 118h52l-6 30H40z" fill="color-mix(in srgb,var(--acc) 22%,#f3e7dc)"/><rect x="31" y="112" width="58" height="9" rx="4.5" fill="color-mix(in srgb,var(--acc) 32%,#eadbcc)"/>
 ${p>0||dead?`<path d="M60 116 C60 ${116-h*.5} ${dead?70:58} ${top+10} ${dead?76:60} ${top}" stroke="${dead?'#a8957f':'#6aa77f'}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`:'<circle cx="60" cy="112" r="4" fill="#a9876a"/>'}
 ${p>.15||dead?lf(dead?66:52,116-h*.35,dead?40:-30,1)+lf(dead?70:68,116-h*.45,dead?60:30,1):''}
 ${p>.38&&!dead?lf(51,116-h*.62,-35,1)+lf(69,116-h*.7,35,1):''}
 ${crown&&!dead?`<g transform="translate(60 ${top}) scale(${.35+.65*crown})"><circle r="22" fill="${a}" opacity=".9"/><circle cx="-14" cy="6" r="13" fill="${a}" opacity=".75"/><circle cx="14" cy="5" r="13" fill="${a}" opacity=".75"/><circle cx="-6" cy="-9" r="5" fill="#fff" opacity=".35"/></g>`:''}
 ${dead?`<path d="M${76-8} ${top+2}q8 6 14 2" stroke="#a8957f" stroke-width="3" fill="none" stroke-linecap="round"/>`:''}</svg>`}
function fmMs(ms){const t=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(t/60),x=t%60;return m+':'+String(x).padStart(2,'0')}
function fEnd(ok,why){const f=st.focus;if(!f)return;st.flog=st.flog||[];st.flog.push({at:f.s,d:f.d,ok,t:f.t||''});st.focus=null;save();clearInterval(fTick);fTick=null;
 if(ok){try{chime()}catch(e){}toast('Ta plante a poussé 🌳 '+f.d+' min de concentration')}else if(why)toast(why);focusUI();try{pushSoon()}catch(e){}}
function focusUI(){const el=$('focusZ');if(!el){if(st.focus){st.focus=null;try{save()}catch(e){}}return}const f=st.focus,now=Date.now(),L=st.flog||[],tk=dkey(new Date()),mw=mon(new Date()).getTime();
 const today=L.filter(x=>dkey(new Date(x.at))===tk),okMin=a=>a.filter(x=>x.ok).reduce((s,x)=>s+x.d,0),wk=L.filter(x=>x.at>=mw);
 const hm=m=>m>=60?Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):''):m+' min';
 $('fTot').textContent=okMin(wk)?'Semaine '+hm(okMin(wk)):'';
 const forest=today.length?`<div class="fforest"><small>Aujourd’hui · ${hm(okMin(today))}</small><div>${today.map(x=>`<span title="${esc((x.t?x.t+' · ':'')+x.d+' min')}">${fPlant(x.ok?1:.6,!x.ok,30)}</span>`).join('')}</div></div>`:'';
 if(f){const end=f.s+f.d*60000;if(now>=end){fEnd(true);return}
  const p=(now-f.s)/(f.d*60000);
  el.innerHTML=`<div class="frun"><div class="fpot">${fPlant(p,false)}</div><div class="ftime" id="fTime">${fmMs(end-now)}</div>${f.t?`<div class="flab">${esc(f.t)}</div>`:''}<div class="fhint">${f.strict?'Reste dans Plume, ta plante pousse. Si tu pars plus de 15 s, elle fane.':'Ta plante pousse, une notification te prévient à la fin.'}</div><button class="btn fstop" id="fStop">Abandonner</button></div>${forest}`;
  el.querySelector('#fStop').onclick=e=>{const b=e.currentTarget;if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='Vraiment ? Ta plante va faner';setTimeout(()=>{if(b.isConnected){b.classList.remove('sure');b.textContent='Abandonner'}},2600);return}fEnd(false,'Plante abandonnée, ce n’est pas grave 🍂')};
  clearInterval(fTick);let lastStage=-1;fTick=setInterval(()=>{const f2=st.focus;if(!f2){clearInterval(fTick);return}const n=Date.now(),e2=f2.s+f2.d*60000;if(n>=e2){fEnd(true);return}const t=$('fTime');if(t)t.textContent=fmMs(e2-n);const pp=(n-f2.s)/(f2.d*60000),stg=Math.floor(pp*40);if(stg!==lastStage){lastStage=stg;const pot=el.querySelector('.fpot');if(pot)pot.innerHTML=fPlant(pp,false)}},1000);return}
 const d=st.ui.fDur||25,strict=st.ui.fStrict!==false;
 el.innerHTML=`<div class="fidle"><div class="fpot">${fPlant(0,false)}</div>
  <div class="fdur" id="fDur">${FDUR.map(m=>`<button data-m="${m}" class="${m===d?'on':''}">${m}<small>min</small></button>`).join('')}</div>
  <div class="fstep"><button class="ib" data-s="-5" aria-label="5 minutes de moins">−</button><b id="fD">${d} min</b><button class="ib" data-s="5" aria-label="5 minutes de plus">+</button></div>
  <input type="text" id="fLab" maxlength="40" placeholder="Sur quoi je me concentre ? (facultatif)" value="${esc(st.ui.fLab||'')}">
  <label class="fstrict"><input type="checkbox" id="fStr" ${strict?'checked':''}><span>Si je quitte Plume, ma plante fane</span></label>
  <button class="btn acc fgo" id="fGo">🌱 Planter et commencer</button></div>${forest}`;
 const setD=m=>{m=Math.max(5,Math.min(180,m));st.ui.fDur=m;save();el.querySelector('#fD').textContent=m+' min';el.querySelectorAll('#fDur button').forEach(b=>b.classList.toggle('on',+b.dataset.m===m))};
 el.querySelector('#fDur').onclick=e=>{const b=e.target.closest('[data-m]');if(b)setD(+b.dataset.m)};
 el.querySelectorAll('.fstep [data-s]').forEach(b=>b.onclick=()=>setD((st.ui.fDur||25)+ +b.dataset.s));
 el.querySelector('#fStr').onchange=e=>{st.ui.fStrict=e.target.checked;save()};
 el.querySelector('#fGo').onclick=()=>{const t=el.querySelector('#fLab').value.trim();st.ui.fLab=t;st.focus={s:Date.now(),d:st.ui.fDur||25,t,strict:st.ui.fStrict!==false};save();try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}focusUI();try{pushSoon()}catch(e){}}}
document.addEventListener('visibilitychange',()=>{const f=st.focus;if(!f)return;if(document.hidden){fHidAt=Date.now();return}
 const end=f.s+f.d*60000;if(Date.now()>=end&&(!f.strict||!fHidAt||fHidAt>=end-15000||Date.now()-fHidAt<=15000)){fEnd(true);fHidAt=0;return}
 if(f.strict&&fHidAt&&Date.now()-fHidAt>15000){fHidAt=0;fEnd(false,'Ta plante a fané, tu as quitté Plume trop longtemps 🍂');return}fHidAt=0;focusUI()});
function space(){try{focusUI()}catch(e){}try{shopUI()}catch(e){console.error(e)}const ds=days(),n={};let used=0;sleepCard();
 /* objectif + temps pour moi */
 goalsInit();
 const wk=[0,1,2,3,4,5,6].map(i=>addD(mon(anchor),i));
 const C=2*Math.PI*48;
 const perT={w:'cette semaine',m:'ce mois‑ci',t:'au total'};
 $('goal').innerHTML=st.goals.length?st.goals.map(g=>{if(g.mode==='serie'){const n=Math.max(1,g.n||1),k=perKey(g.per||'w'),c=Math.min(n,(g.ticks||{})[k]||0),pct=c/n;
  return `<div class="gwrap" data-g="${g.id}"><div class="ring"><svg viewBox="0 0 110 110"><circle class="bgc" cx="55" cy="55" r="48"/><circle class="fg" cx="55" cy="55" r="48" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct)}" style="stroke:${g.col||'var(--acc)'}"/></svg><b><span>${c}/${n}<small>${perT[g.per||'w']}</small></span></b></div>
  <div class="gbody"><div class="ghead"><div class="gtxt">${esc(g.txt)}</div><button class="ib" data-a="edit" aria-label="Modifier l’objectif" title="Modifier"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></div>
  ${pct>=1?`<p class="gdone">Fait ${perT[g.per||'w']}, bravo</p>`:`<p class="hint" style="margin-top:4px;color:var(--nextink)">Coche à chaque fois que c’est fait</p>`}
  <div class="serie">${Array.from({length:n},(_,j)=>`<button class="sck${j<c?' on':''}" data-a="ser" data-j="${j}" aria-label="${j<c?'Décocher':'Cocher'} ${j+1}">${j<c?'<svg viewBox="0 0 24 24" width="14" height="14"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>':j+1}</button>`).join('')}</div></div></div>`}
  const S=g.steps||[],dn=S.filter(x=>x.done).length,tot=S.length,pct=tot?dn/tot:0;
  return `<div class="gwrap" data-g="${g.id}"><div class="ring"><svg viewBox="0 0 110 110"><circle class="bgc" cx="55" cy="55" r="48"/><circle class="fg" cx="55" cy="55" r="48" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct)}" style="stroke:${g.col||'var(--acc)'}"/></svg><b><span>${tot?Math.round(pct*100)+'%':'0%'}<small>${tot?dn+' sur '+tot:'à lancer'}</small></span></b></div>
  <div class="gbody"><div class="ghead"><div class="gtxt">${esc(g.txt)}</div><button class="ib" data-a="edit" aria-label="Modifier l’objectif" title="Modifier"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></div>
  ${pct>=1&&tot?'<p class="gdone">Objectif atteint, bravo</p>':''}
  <ul class="steps">${S.map(x=>`<li class="${x.done?'on':''}" data-s="${x.id}"><button class="sck" data-a="tick" aria-label="${x.done?'Décocher':'Cocher'}">${x.done?'<svg viewBox="0 0 24 24" width="13" height="13"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button><span>${esc(x.t)}</span><button class="sx" data-a="rm" aria-label="Retirer">✕</button></li>`).join('')}
  <li class="sadd"><span class="sck"></span><input type="text" maxlength="80" placeholder="${tot?'Ajouter une étape':'Première étape, ex. Faire 5 photos'}" data-a="add"></li></ul></div></div>`}).join('<div class="gsep"></div>'):'<p class="hint">Un objectif, des petites étapes.</p>';
 /* énergie */
 const tk=dkey(new Date());st.energy=st.energy||{};
 $('energy').innerHTML=`<div class="en">${wk.map(d=>{const k=dkey(d),v=st.energy[k];return `<button data-k="${k}" class="${k===tk?'td':''}" aria-label="${DN[wd(d)]}${v?', '+LV[v-1]:''}"><span class="bar2" style="height:${v?18+v*16:10}%;background:${v?LVC[v-1]:'var(--soft)'}"></span><small>${DL[wd(d)]}</small></button>`}).join('')}</div>`
  +(enPick?`<div class="lv">${LV.map((l,i)=>`<button data-v="${i+1}" style="background:${LVC[i]};color:#2b2232">${l}</button>`).join('')}</div>`:`<p class="hint" style="margin-top:8px">${(()=>{const v=wk.map(d=>st.energy[dkey(d)]).filter(Boolean);if(!v.length)return'Ton énergie, chaque soir.';const m=v.reduce((a,b)=>a+b,0)/v.length;return 'Cette semaine, en moyenne '+LV[Math.round(m)-1].toLowerCase()+'.'})()}</p>`);
 /* cagnotte */
 st.gains=st.gains||[];const ym=dkey(new Date()).slice(0,7),month=st.gains.filter(g=>g.date.slice(0,7)===ym),tot=month.reduce((a,g)=>a+g.amt,0),gg=st.gainGoal??CONFIG.gainGoal??600;
 $('gains').innerHTML=`<div class="gsum"><b>${eur(tot)}</b><span class="hint">ce mois‑ci, sur ${eur(gg)}</span></div><div class="gbar"><i style="width:${Math.min(100,tot/gg*100)}%"></i></div>`
  +(st.gains.length?`<div class="glist">${st.gains.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(g=>`<div><time>${pd(g.date).getDate()} ${MS[pd(g.date).getMonth()]}</time><span>${eur(g.amt)}</span><span class="hint" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(g.note)}</span><button class="x" data-g="${g.id}" aria-label="Retirer">✕</button></div>`).join('')}</div>`:'<p class="hint">Chaque petit revenu compte.</p>');
 /* carnet */
 carnet();
 ds.forEach(d=>{const l=occ(dkey(d));l.forEach(e=>{n[e.c]=(n[e.c]||0)+e.e-e.s;used+=e.e-e.s});trips(l).forEach(t=>{n._t=(n._t||0)+t.e-t.s;used+=t.e-t.s})});
 const max=Math.max(60,...Object.values(n)),rows=st.cats.filter(c=>n[c.id]).map(c=>[c.name,bg(c),n[c.id]]);if(n._t)rows.push(['Trajets','repeating-linear-gradient(135deg,#e6dccf 0 4px,#f4eee7 4px 8px)',n._t]);
 $('tot').innerHTML=(rows.length?rows.map(([a,b,m])=>`<div class="tr"><span class="dot" style="background:${b}"></span><div><div style="display:flex;justify-content:space-between;gap:8px"><span>${esc(a)}</span><time>${fd(m)}</time></div><div class="b"><i style="width:${m/max*100}%;background:${b}"></i></div></div></div>`).join(''):'<p class="hint">Rien de posé sur cette période.</p>')+`<p class="hint">Vrai temps libre ${fd(ds.reduce((a,d)=>a+Math.max(0,freeMin(dkey(d))),0))}, entre ton réveil et ton coucher.</p>`;
 $('photos').innerHTML=st.photos.map(p=>`<figure data-ph="${p.id}"><img alt="" src="${p.src}"></figure>`).join('')+'<button class="addp" id="addPh" aria-label="Ajouter des photos">+</button>';
 $('links').innerHTML=st.links.length?st.links.map(l=>lkHtml(l,true)).join(''):'<p class="hint">Ton compte, une boutique, une expo, une vidéo qui t’inspire.</p>'}
function lkHtml(l,del){const ok=okUrl(l.u),v=isVid(l.u);return `<a class="lk" ${ok?`href="${esc(l.u)}" target="_blank" rel="noopener"`:''}><span class="k">${v?'▶':'↗'}</span><span style="min-width:0;flex:1"><b>${esc(l.t||host(l.u))}</b>${l.d?`<span class="u" style="white-space:normal">${esc(l.d)}</span>`:''}<span class="u">${esc(host(l.u))}</span></span>${del?`<button class="x" data-l="${l.id}" aria-label="Retirer">✕</button>`:''}</a>`}

/* feuilles */

/* mini calendrier maison, remplace le sélecteur de date du système */
let DP=null;
const dFmt=k=>{const d=pd(k);return cap(DN[wd(d)].slice(0,3))+'. '+d.getDate()+' '+MS[d.getMonth()]+(d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():'')};
const icCal='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>';
function dpClose(){if(!DP)return;DP.el.remove();DP.btn&&DP.btn.classList.remove('act');DP=null}
function dpOpen(inp,anchor,btn){dpClose();const opt=inp.dataset.opt==='1';let v=inp.value,mv=v?pd(v):new Date();mv=new Date(mv.getFullYear(),mv.getMonth(),1);
 const el=document.createElement('div');el.className='dp';el.setAttribute('role','dialog');document.body.appendChild(el);DP={el,inp,btn};btn&&btn.classList.add('act');
 const pick=k=>{inp.value=k;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));dpSync(inp);dpClose()};
 const draw=()=>{const t=dkey(new Date()),y=mv.getFullYear(),m=mv.getMonth(),f=new Date(y,m,1-wd(mv));let g='';
  for(let i=0;i<42;i++){const d=new Date(f.getFullYear(),f.getMonth(),f.getDate()+i),k=dkey(d);if(i===35&&d.getMonth()!==m)break;g+=`<button class="md${d.getMonth()!==m?' out':''}${k===t?' td':''}${k===inp.value?' st':''}" data-k="${k}">${d.getDate()}</button>`}
  el.innerHTML=`<div class="mh"><button class="tb" data-n="-1" aria-label="Mois précédent">‹</button><b>${cap(MN[m])} ${y}</b><button class="tb" data-n="1" aria-label="Mois suivant">›</button></div><div class="mg">${['L','M','M','J','V','S','D'].map(x=>`<i>${x}</i>`).join('')}${g}</div><div class="ft">${opt&&inp.value?'<button data-x>Effacer</button>':''}<button class="go" data-t>Aujourd’hui</button></div>`};
 el.onclick=e=>{const n=e.target.closest('[data-n]'),k=e.target.closest('[data-k]');
  if(n){mv=new Date(mv.getFullYear(),mv.getMonth()+ +n.dataset.n,1);draw();place()}
  else if(k)pick(k.dataset.k);else if(e.target.closest('[data-t]'))pick(dkey(new Date()));
  else if(e.target.closest('[data-x]')){inp.value='';inp.dispatchEvent(new Event('change',{bubbles:true}));dpSync(inp);dpClose()}};
 el.addEventListener('wheel',e=>{e.preventDefault();mv=new Date(mv.getFullYear(),mv.getMonth()+(e.deltaY>0?1:-1),1);draw()},{passive:false});
 const place=()=>{const r=anchor.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-w-8),y=r.bottom+8;el.classList.remove('up');if(y+h>innerHeight-8&&r.top-h-8>8){y=r.top-h-8;el.classList.add('up')}el.style.left=x+'px';el.style.top=Math.max(8,y)+'px'};
 DP.place=place;draw();place()}
function dpSync(inp){const b=inp._dpb;if(!b)return;b.classList.toggle('empty',!inp.value);b.querySelector('span').textContent=inp.value?dFmt(inp.value):(inp.dataset.ph||'Choisir')}
function dpEnh(root){(root||document).querySelectorAll('input[type=date]').forEach(inp=>{
 const opt=['eU','pD'].includes(inp.id);inp.dataset.opt=opt?'1':'';inp.dataset.ph=inp.id==='eU'?'Sans fin':inp.id==='pD'?'Sans date':'Choisir';inp.type='hidden';
 if(inp.id==='jump'){const l=inp.closest('label');l.addEventListener('click',e=>{e.preventDefault();DP&&DP.inp===inp?dpClose():dpOpen(inp,l)});return}
 const b=document.createElement('button');b.type='button';b.className='dbtn';b.innerHTML=icCal+'<span></span>';if(inp.id)b.id=inp.id+'_b';inp.after(b);inp._dpb=b;
 const lb=inp.id&&document.querySelector(`label[for="${inp.id}"]`);if(lb)lb.htmlFor=b.id;
 b.onclick=()=>DP&&DP.inp===inp?dpClose():dpOpen(inp,b,b);dpSync(inp)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches?.('input[type=date]')||n.querySelector?.('input[type=date]')))dpEnh(n.parentNode||document)}).observe(document.body,{childList:true,subtree:true});
dpEnh();
if(matchMedia('(max-width:560px)').matches)document.querySelectorAll('[data-phs]').forEach(i=>i.placeholder=i.dataset.phs);
/* une app, pas un site : pas de zoom à deux doigts ni de double toucher */
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
/* sélecteur d'heure maison, dans la DA */
const icClk='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
const tFmt=v=>{if(!v)return '';const[h,m]=v.split(':').map(Number);return h+'h'+(m?String(m).padStart(2,'0'):'')};
function tpSync(inp){const b=inp._dpb;if(!b)return;b.classList.toggle('empty',!inp.value);b.querySelector('span').textContent=inp.value?tFmt(inp.value):(inp.dataset.ph||'Choisir')}
const tpMid=(c,b)=>{const r=b.getBoundingClientRect(),cr=c.getBoundingClientRect();return c.scrollTop+(r.top-cr.top)-c.clientHeight/2+r.height/2};
function tpOpen(inp,btn){dpClose();const opt=inp.dataset.opt==='1',stp=5;
 let [h,m]=(inp.value||'').split(':').map(Number);const had=!!inp.value;if(!had){const n=new Date();h=n.getHours();m=0}
 const el=document.createElement('div');el.className='dp tp';el.setAttribute('role','dialog');document.body.appendChild(el);DP={el,inp,btn};btn.classList.add('act');
 const put=close=>{inp.value=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));tpSync(inp);if(close)dpClose()};
 const mins=[];for(let x=0;x<60;x++)mins.push(x);if(!(m>=0&&m<60))m=0;if(!mins.includes(m)){mins.push(m);mins.sort((a,b)=>a-b)}
 const draw=()=>{el.innerHTML=`<div class="mh tph"><b>${had||inp.value?tFmt(String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')):'Choisis l’heure'}</b><input class="tpin" type="text" inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Taper, ex. 18h37" aria-label="Taper une heure" autocomplete="off"></div><div class="tcols"><div class="tcol" data-c="h"><i>Heure</i>${Array.from({length:24},(_,x)=>`<button class="md${x===h?' st':''}" data-h="${x}">${x}h</button>`).join('')}</div><div class="tcol" data-c="m"><i>Minutes</i>${mins.map(x=>`<button class="md${x===m?' st':''}" data-m="${x}">${String(x).padStart(2,'0')}</button>`).join('')}</div></div><div class="ft">${opt&&inp.value?'<button data-x>Effacer</button>':''}<button class="go" data-ok>OK</button></div>`;
  el.querySelectorAll('.tcol').forEach(c=>{const on=c.querySelector('.st');if(on){c.style.scrollBehavior='auto';c.scrollTop=tpMid(c,on);c.style.scrollBehavior=''}});
  const ti=el.querySelector('.tpin'),apply=()=>{const v=ti.value.trim().toLowerCase().replace(/\s+/g,'');if(!v)return false;const mm=v.match(/^(\d{1,2})(?:[h:.,]?(\d{1,2}))?h?$/)||v.match(/^(\d{1,2})(\d{2})$/);if(!mm){ti.classList.add('bad');return false}const H=+mm[1],M=+(mm[2]||0);if(H>23||M>59){ti.classList.add('bad');return false}h=H;m=M;if(!mins.includes(m)){mins.push(m);mins.sort((a,b)=>a-b)}put(true);return true};el._apply=apply;
  ti.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apply()}});ti.addEventListener('input',()=>ti.classList.remove('bad'));ti.addEventListener('blur',()=>setTimeout(()=>{if(el.isConnected&&ti.isConnected&&ti.value.trim()&&DP&&DP.el===el)apply()},0))};
 el.onclick=e=>{const a=e.target.closest('[data-h]'),b=e.target.closest('[data-m]');
  if(a){h=+a.dataset.h;put(false);el.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('st',x===a));const hb=el.querySelector('.tph b');if(hb)hb.textContent=tFmt(String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'));
   const c=a.parentElement;c.scrollTo({top:tpMid(c,a),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
  else if(b){m=+b.dataset.m;put(true)}
  else if(e.target.closest('[data-ok]')){const ti=el.querySelector('.tpin');if(!(ti&&ti.value.trim()&&el._apply()))put(true)}
  else if(e.target.closest('[data-x]')){inp.value='';inp.dispatchEvent(new Event('change',{bubbles:true}));tpSync(inp);dpClose()}};
 const place=()=>{const r=btn.getBoundingClientRect(),w=el.offsetWidth,hh=el.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-w-8),y=r.bottom+8;el.classList.remove('up');if(y+hh>innerHeight-8&&r.top-hh-8>8){y=r.top-hh-8;el.classList.add('up')}el.style.left=x+'px';el.style.top=Math.max(8,y)+'px'};
 DP.place=place;draw();place()}
function tpEnh(root){(root||document).querySelectorAll('input[type=time]').forEach(inp=>{
 const opt=inp.id==='pT';inp.dataset.opt=opt?'1':'';inp.dataset.ph=opt?'Pas de rappel':'Choisir';inp.type='hidden';
 const b=document.createElement('button');b.type='button';b.className='dbtn';b.innerHTML=icClk+'<span></span>';if(inp.id)b.id=inp.id+'_b';inp.after(b);inp._dpb=b;
 const lb=inp.id&&document.querySelector(`label[for="${inp.id}"]`);if(lb)lb.htmlFor=b.id;
 b.onclick=()=>DP&&DP.inp===inp?dpClose():tpOpen(inp,b);tpSync(inp)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches?.('input[type=time]')||n.querySelector?.('input[type=time]')))tpEnh(n.parentNode||document)}).observe(document.body,{childList:true,subtree:true});
tpEnh();
/* listes de choix maison, dans la DA */
const icChev='<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
function spSync(sel){const b=sel._spb;if(!b)return;const o=sel.options[sel.selectedIndex];b.querySelector('span').textContent=o?o.textContent:'Choisir'}
function spOpen(sel,btn){dpClose();const el=document.createElement('div');el.className='dp sp';el.setAttribute('role','listbox');document.body.appendChild(el);DP={el,inp:sel,btn};btn.classList.add('act');
 el.innerHTML=[...sel.options].map((o,i)=>`<button class="spo${i===sel.selectedIndex?' st':''}" data-i="${i}" role="option">${esc(o.textContent)}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;sel.selectedIndex=+b.dataset.i;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}));spSync(sel);dpClose()};
 const place=()=>{const r=btn.getBoundingClientRect();el.style.minWidth=r.width+'px';const w=el.offsetWidth,hh=el.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-w-8),y=r.bottom+6;el.classList.remove('up');if(y+hh>innerHeight-8&&r.top-hh-6>8){y=r.top-hh-6;el.classList.add('up')}el.style.left=x+'px';el.style.top=Math.max(8,y)+'px'};
 DP.place=place;place();const on=el.querySelector('.st');if(on)el.scrollTop=on.offsetTop-el.clientHeight/2}
function spEnh(root){(root||document).querySelectorAll('select:not([data-sp])').forEach(sel=>{sel.dataset.sp='1';sel.style.display='none';
 const b=document.createElement('button');b.type='button';b.className='dbtn sbtn';b.innerHTML='<span></span>'+icChev;if(sel.id)b.id=sel.id+'_b';sel.after(b);sel._spb=b;
 const lb=sel.id&&document.querySelector(`label[for="${sel.id}"]`);if(lb)lb.htmlFor=b.id;sel.addEventListener('change',()=>spSync(sel));
 b.onclick=()=>DP&&DP.inp===sel?dpClose():spOpen(sel,b);spSync(sel)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches?.('select')||n.querySelector?.('select')))spEnh(n.parentNode||document)}).observe(document.body,{childList:true,subtree:true});
spEnh();
document.addEventListener('pointerdown',e=>{if(DP&&!DP.el.contains(e.target)&&!(DP.btn&&DP.btn.contains(e.target))&&!e.target.closest('label.wk'))dpClose()},true);
document.addEventListener('keydown',e=>{if(DP&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();dpClose()}},true);
addEventListener('resize',dpClose);document.addEventListener('scroll',e=>{if(DP&&!DP.el.contains(e.target)){if(DP.place){const r=(DP.btn||DP.inp).getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)dpClose();else DP.place()}else dpClose()}},true);


/* sommeil : cadran 24 h, heures régulières + nuit par nuit */
const MIN_SLEEP=420;
const clampW=v=>Math.max(180,Math.min(840,v)),clampB=v=>Math.max(1080,Math.min(1680,v));
const normB=m=>clampB(m<720?m+1440:m);
const slDur=(b,w)=>((w-b%1440)%1440+1440)%1440;
const icMoon='<path d="M15.5 13.2A6 6 0 0 1 8.8 6.5a6.2 6.2 0 1 0 6.7 6.7z" fill="currentColor"/>';
const icSun='<circle cx="12" cy="12" r="3.6" fill="currentColor"/><path d="M12 4.2v1.6M12 18.2v1.6M4.2 12h1.6M18.2 12h1.6M6.5 6.5l1.1 1.1M16.4 16.4l1.1 1.1M6.5 17.5l1.1-1.1M16.4 7.6l1.1-1.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
function dial(el,o){const C=110,R=86,T=2*Math.PI;let b=o.bed,w=o.wake;
 const pt=(m,r=R)=>{const a=(m%1440)/1440*T;return[C+r*Math.sin(a),C-r*Math.cos(a)]};
 let tk='';for(let h=0;h<24;h++){if(h%6===0)continue;const big=false,[x1,y1]=pt(h*60,R-21),[x2,y2]=pt(h*60,R-(big?29:25));tk+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${big?'tk b':'tk'}"/>`}
 [0,6,12,18].forEach(h=>{const[x,y]=pt(h*60,R-27);tk+=`<text x="${x}" y="${y}" class="tl">${h}h</text>`});
 el.innerHTML=`<div class="dial"><svg viewBox="0 0 220 220"><defs><linearGradient id="dgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--lil)"/><stop offset="1" style="stop-color:var(--acc)"/></linearGradient></defs>
  <circle cx="${C}" cy="${C}" r="${R}" class="trk"/><path class="bz" d="M${pt(1320,R+20).join(' ')}A${R+20} ${R+20} 0 0 1 ${pt(1380,R+20).join(' ')}"/>${tk}<path class="arc"/><circle r="2.6" class="m7"/>
  <g class="kn" data-k="b" tabindex="0" role="slider" aria-label="Coucher"><circle r="15"/><svg x="-10" y="-10" width="20" height="20" viewBox="0 0 24 24">${icMoon}</svg></g>
  <g class="kn" data-k="w" tabindex="0" role="slider" aria-label="Réveil"><circle r="15"/><svg x="-10" y="-10" width="20" height="20" viewBox="0 0 24 24">${icSun}</svg></g></svg>
  <div class="dc"><b></b><span>de sommeil</span><em class="dok"></em></div></div>
  <div class="dr"><div class="db"><small><svg viewBox="0 0 24 24">${icMoon}</svg>Coucher</small><b data-o="b"></b><em class="bzt"></em></div><div class="dw"><small><svg viewBox="0 0 24 24">${icSun}</svg>Réveil</small><b data-o="w"></b><em class="wzt">Même heure chaque jour</em></div></div>`;
 const svg=el.querySelector('svg'),arc=el.querySelector('.arc'),kb=el.querySelector('[data-k=b]'),kw=el.querySelector('[data-k=w]'),m7=el.querySelector('.m7');
 const upd=()=>{const d=slDur(b,w),[x1,y1]=pt(b),[x2,y2]=pt(w);arc.setAttribute('d',`M${x1} ${y1}A${R} ${R} 0 ${d>720?1:0} 1 ${x2} ${y2}`);
  kb.setAttribute('transform',`translate(${x1} ${y1})`);kw.setAttribute('transform',`translate(${x2} ${y2})`);const[mx,my]=pt(b+MIN_SLEEP);m7.setAttribute('cx',mx);m7.setAttribute('cy',my);
  el.querySelector('.dc b').textContent=fd(d);el.querySelector('[data-o=b]').textContent=fm(b%1440);el.querySelector('[data-o=w]').textContent=fm(w);
  {const bm=b%1440,bt=el.querySelector('.bzt'),in_=bm>=1320&&bm<1380;bt.className='bzt'+(in_?' ok':'');bt.textContent=in_?'✓ Entre 22h et 23h':'Idéal entre 22h et 23h';el.querySelector('.dial').classList.toggle('bzin',in_)}
  const ok=d>=MIN_SLEEP,p=el.querySelector('.dok');p.className='dok'+(ok?' ok':'');p.textContent=ok?'✓ Conseillé':'Il manque '+fd(MIN_SLEEP-d);
  el.querySelector('.dial').classList.toggle('low',!ok)};
 const ang=e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*220-C,y=(e.clientY-r.top)/r.height*220-C;let a=Math.atan2(x,-y);if(a<0)a+=T;return Math.round(a/T*1440/15)*15%1440};
 let dr=null;
 svg.addEventListener('pointerdown',e=>{const k=e.target.closest('.kn'),onArc=e.target.closest('.arc');if(!k&&!onArc)return;e.preventDefault();svg.setPointerCapture(e.pointerId);dr={k:k?k.dataset.k:'both',a0:ang(e),b0:b,w0:w};el.querySelector('.dial').classList.add('drag')});
 svg.addEventListener('pointermove',e=>{if(!dr)return;const m=ang(e);
  if(dr.k==='b')b=normB(m);else if(dr.k==='w')w=clampW(m);
  else{const dl=((m-dr.a0)%1440+2160)%1440-720,r=((dr.b0+dl)%1440+1440)%1440,nb=r<720?r+1440:r,nw=dr.w0+dl;if(nb>=1080&&nb<=1680&&nw>=180&&nw<=840){b=nb;w=nw}}
  upd();o.onInput&&o.onInput(b,w)});
 const end=()=>{if(!dr)return;dr=null;el.querySelector('.dial').classList.remove('drag');o.onChange&&o.onChange(b,w)};
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
 [kb,kw].forEach(k=>k.addEventListener('keydown',e=>{const s={ArrowUp:15,ArrowRight:15,ArrowDown:-15,ArrowLeft:-15}[e.key];if(!s)return;e.preventDefault();if(k.dataset.k==='b')b=clampB(b+s);else w=clampW(w+s);upd();o.onChange&&o.onChange(b,w)}));
 upd();return{set(nb,nw){b=nb;w=nw;upd()}}}
let slMode=null;
/* réveils à l'heure cochés : plus elle coche, plus elle est stable */
function slHab(){const el=$('slHab');if(!el)return;if(!st.hab)st.hab={};const t=new Date(),tk=dkey(t),m0=mon(t);
 let n14=0;for(let i=0;i<14;i++)if(st.hab[dkey(addD(t,-i))])n14++;
 let sk=0;for(let i=st.hab[tk]?0:1;i<400&&st.hab[dkey(addD(t,-i))];i++)sk++;
 const lv=n14>=12?['Très stable',4]:n14>=8?['Stable',3]:n14>=4?['Ça se stabilise',2]:n14>0?['On démarre',1]:['',0];
 el.innerHTML=`<div class="hh"><b>Réveillée à l’heure</b>${lv[1]?`<span class="lv l${lv[1]}">${lv[0]}</span>`:'<span class="hint">coche tes matins</span>'}</div>
 <div class="hd7">${[0,1,2,3,4,5,6].map(i=>{const d=addD(m0,i),k=dkey(d),fut=k>tk,on=!!st.hab[k];return `<button data-k="${k}" class="${on?'on':''}${k===tk?' tdy':''}"${fut?' disabled':''} aria-label="${DN[i]}${on?', coché':''}" title="${fut?'Pas encore':'Réveil '+fm(wakeOf(d))}"><small>${DN[i][0].toUpperCase()}</small><i>${on?'<svg viewBox="0 0 24 24" width="15" height="15"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</i></button>`}).join('')}</div>
 <div class="hb"><div class="gb"><i style="width:${n14/14*100}%"></i></div><span><b>${n14}</b>/14 jours${sk>1?` · ${sk} d’affilée`:''}</span></div>`;
 el.querySelector('.hd7').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;const k=b.dataset.k;if(st.hab[k])delete st.hab[k];else{st.hab[k]=1;try{chime('bulle')}catch(_){}}save();slHab();const nb=$('slHab').querySelector(`[data-k="${k}"]`);nb&&nb.classList.add('pop')}}
const nightDay=()=>new Date(Date.now()-4*3600000);let slView='night';
function slRow(){const r=$('slRow');if(!r)return;const t=nightDay(),k=dkey(t),tm=addD(t,1),moved=(st.sl[k]||{}).b!=null||(st.sl[dkey(tm)]||{}).w!=null,b=bedOf(t),w=wakeOf(tm);
 r.innerHTML=`<span>Cette nuit${moved?' <i>ajustée</i>':''}<small>${fm(b%1440)} → ${fm(w)}</small></span><b>${fd(slDur(b,w))}</b><button class="btn" id="slT">${moved?'Modifier':'Ajuster'}</button>`;$('slT').onclick=()=>sleepNight(k)}
let slOptOpen=false;
const sw=(id,on,lab)=>`<div class="srow"><span>${lab}</span><button class="sw3${on?' on':''}" id="${id}" role="switch" aria-checked="${on}" aria-label="${lab}"><i></i></button></div>`;
function sleepCard(){const el=$('slp');if(!el)return;if(el.querySelector('.dial.drag')||el.contains(document.activeElement)&&document.activeElement.closest('.dial'))return slRow();
 const weOn=!!st.sleep.weOn;if(!weOn)slMode='wk';else if(slMode==null)slMode=wd(new Date())>=4&&wd(new Date())<=5?'we':'wk';
 slView='hab';if(slView==='night'){const t=nightDay(),k=dkey(t),nx=addD(t,1),nk=dkey(nx),b=bedOf(t),w=wakeOf(nx),rb=st.sleep.bed,rw=wakeReg(nx),moved=b!==rb||w!==rw;
  el.innerHTML=`<div class="seg" id="slV"><button data-v="night" class="on">Cette nuit</button><button data-v="hab">Mes heures habituelles</button></div><div id="slD"></div>
  <p class="slnote">${moved?'Ajustée pour cette nuit seulement.':'Tes heures habituelles.'} À 4h du matin, Plume revient toute seule à ${fm(rb%1440)} → ${fm(rw)}.</p>${moved?'<button class="btn slback" id="slBack">Revenir à mes heures habituelles</button>':''}
  <div class="hab" id="slHab"></div>
  <div class="sopt${slOptOpen?' open':''}" id="slO"><div>${sw('slCal',st.ui.sleepCal!==false,'Voir mon sommeil et réveil dans l’agenda')}${sw('slWe',weOn,'Heures différentes le week‑end')}</div></div>`;
  dial($('slD'),{bed:b,wake:w,onChange:(nb,nw)=>{slSet(k,'b',nb);slSet(nk,'w',nw);save();cal();side();const n=el.querySelector('.slnote');if(n){const mv=nb!==rb||nw!==rw;n.textContent=(mv?'Ajustée pour cette nuit seulement.':'Tes heures habituelles.')+' À 4h du matin, Plume revient toute seule à '+fm(rb%1440)+' → '+fm(rw)+'.'}setTimeout(()=>{if(!el.querySelector('.dial.drag')){el.innerHTML='';sleepCard()}},60)}});
  const bk=$('slBack');if(bk)bk.onclick=()=>{slSet(k,'b',rb);slSet(nk,'w',rw);save();cal();side();el.innerHTML='';sleepCard();toast('Retour à tes heures habituelles','',true)};
 }else el.innerHTML=`${weOn?`<div class="seg" id="slSeg"><button data-m="wk" class="${slMode==='wk'?'on':''}">Semaine</button><button data-m="we" class="${slMode==='we'?'on':''}">Week‑end</button></div>`:''}<div id="slD"></div>
  <div class="hab" id="slHab"></div>
  <div class="td" id="slRow"></div>
`;
 {const v=$('slV');if(v)v.onclick=e=>{const q=e.target.closest('[data-v]');if(!q||q.dataset.v===slView)return;slView=q.dataset.v;el.innerHTML='';sleepCard()}}
 if(slView==='hab')dial($('slD'),{bed:st.sleep.bed,wake:st.sleep[slMode],onChange:(nb,nw)=>{st.sleep.bed=nb;st.sleep[slMode]=nw;if(!st.sleep.weOn)st.sleep.we=nw;save();cal();side();slRow()}});
 const sg=$('slSeg');if(sg&&slView==='hab')sg.onclick=e=>{const q=e.target.closest('[data-m]');if(!q)return;slMode=q.dataset.m;el.innerHTML='';sleepCard()};
 const T=(id,fn)=>{const b=$(id);b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-checked',on);fn(on);save();setTimeout(()=>{el.innerHTML='';render()},220)}};
 if($('slCal'))T('slCal',v=>st.ui.sleepCal=v);if($('slWe'))T('slWe',v=>{st.sleep.weOn=v;if(v)st.sleep.we=st.sleep.wk;slMode=v?'we':'wk'});
 $('slInfo').onclick=sleepInfo;$('slOpt').onclick=sleepSettings;
 el.querySelectorAll('.db,.dw').forEach(x=>{x.setAttribute('role','button');x.tabIndex=0;x.onclick=sleepSettings;x.onkeydown=e=>{if(e.key==='Enter')sleepSettings()}});
 slRow();slHab()}
function sleepSettings(){const S=st.sleep,we=!!S.weOn;
 sheet(`<h3>Mon sommeil</h3><p class="hint" style="margin:-4px 0 14px">Tes heures habituelles.</p>
 <div class="two"><div class="f"><label for="ssB">🌙 Coucher</label><input type="time" id="ssB" step="900" value="${toT(S.bed%1440)}"></div><div class="f"><label for="ssW">☀️ Réveil${we?' en semaine':''}</label><input type="time" id="ssW" step="900" value="${toT(S.wk)}"></div></div>
 <div class="srow ssr"><span>Heures différentes le week‑end</span><button class="sw3${we?' on':''}" id="ssWeOn" role="switch" aria-checked="${we}" aria-label="Heures différentes le week‑end"><i></i></button></div>
 <div class="f" id="ssWeF" style="${we?'':'display:none'}"><label for="ssWe">☀️ Réveil le week‑end</label><input type="time" id="ssWe" step="900" value="${toT(S.we==null?S.wk:S.we)}"></div>
 <div class="srow ssr"><span>Afficher mon coucher et mon réveil dans l’agenda</span><button class="sw3${st.ui.sleepCal!==false?' on':''}" id="ssCal" role="switch" aria-checked="${st.ui.sleepCal!==false}" aria-label="Afficher dans l’agenda"><i></i></button></div>
 <div class="acts"><button class="btn" id="ssNo">Annuler</button><button class="btn pri" id="ssOk">Enregistrer</button></div>`,sh=>{
  const tg=id=>{const b=sh.querySelector('#'+id);b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-checked',on);if(id==='ssWeOn')sh.querySelector('#ssWeF').style.display=on?'':'none'}};tg('ssWeOn');tg('ssCal');
  sh.querySelector('#ssNo').onclick=close;
  sh.querySelector('#ssOk').onclick=()=>{const v=id=>sh.querySelector('#'+id).value,bm=v('ssB'),wm=v('ssW');if(!bm||!wm){toast('Choisis une heure de coucher et de réveil');return}
   const weOn=sh.querySelector('#ssWeOn').classList.contains('on');snap();S.bed=normB(fromT(bm));S.wk=clampW(fromT(wm));S.weOn=weOn;S.we=weOn?clampW(fromT(v('ssWe')||wm)):S.wk;
   st.ui.sleepCal=sh.querySelector('#ssCal').classList.contains('on');slMode=weOn&&wd(new Date())>=5?'we':'wk';save();close();const el=$('slp');if(el)el.innerHTML='';render();cal();side();toast('Sommeil enregistré','',true)}})}
function sleepInfo(){const S=(t,p,src)=>`<section class="sci"><h4>${t}</h4><p>${p}</p><small>${src}</small></section>`;
 sheet(`<h3>Bien dormir, ce que dit la science</h3>
 ${S('Combien d’heures ?','Pour un adulte de 18 à 60 ans, il faut <b>au moins 7 heures</b> par nuit, régulièrement. Dormir moins, nuit après nuit, est lié à plus de fatigue, plus d’erreurs, une humeur plus fragile et plus de risques pour le cœur et le poids.','American Academy of Sleep Medicine et Sleep Research Society, 2015')}
 ${S('La nuit, un signal naturel','Quand la lumière baisse le soir, ton cerveau fabrique la <b>mélatonine</b>, l’hormone qui prépare au sommeil. Elle monte peu avant l’heure du coucher et redescend avant le réveil. La lumière la freine, c’est pour ça que la nuit noire aide à bien dormir.','Inserm, Centre de recherche en neurosciences de Lyon')}
 ${S('À quelle heure s’endormir ?','Le mieux est de suivre ce signal plutôt que de lutter contre. Une grande étude sur plus de 100 000 personnes l’illustre. Celles qui s’endormaient <b>entre 22h et 23h</b> avaient le moins de maladies du cœur, et après minuit le risque montait de 25 %. Les chercheurs pensent qu’un coucher tardif décale l’horloge du corps et prive de la lumière du matin.','Nikbakhtian et al., European Heart Journal Digital Health, 2021')}
 ${S('Les écrans, le soir','Un écran envoie une lumière riche en bleu, celle qui réveille le plus. Dans une étude de Harvard, lire sur tablette avant de dormir <b>freinait la mélatonine</b>, décalait l’horloge, retardait l’endormissement et laissait moins en forme le lendemain matin. Lâcher l’écran un peu avant le coucher, c’est laisser la nuit faire son travail.','Chang et al., PNAS, 2015')}
 ${S('Pourquoi garder le même rythme ?','Ton corps a une horloge interne réglée sur 24 heures. Te lever et te coucher <b>aux mêmes heures</b>, week‑end compris, l’aide à savoir quand dormir et quand être en forme. Dans une étude sur près de 61 000 personnes, les plus régulières avaient <b>20 à 48 % de risque de décès en moins</b>, et la régularité comptait même plus que la durée.','Windred et al., revue Sleep, 2024')}
 ${S('Et la grasse matinée ?','Se coucher et se lever beaucoup plus tard le week‑end, c’est comme changer de fuseau horaire chaque semaine. Les chercheurs appellent ça le <b>décalage horaire social</b>. L’horloge du corps glisse, le dimanche soir on s’endort mal et le lundi pique. Sur plus de 65 000 adultes, chaque heure de décalage allait avec <b>33 % de risque en plus</b> d’être en surpoids. Si tu manques de sommeil, mieux vaut te coucher un peu plus tôt que te lever beaucoup plus tard.','Roenneberg et al., Current Biology, 2012')}
 ${S('La sieste, la bonne alliée','Pour récupérer, une <b>courte sieste</b> marche mieux qu’un réveil tardif, car ton heure de lever ne bouge pas. Dans une étude, <b>10 minutes</b> de sommeil en début d’après‑midi suffisaient à réduire tout de suite la fatigue et à mieux réfléchir. Au‑delà de 30 minutes, on tombe en sommeil profond et on se réveille groggy. Le bon réflexe, 10 à 20 minutes, avant 15h.','Brooks et Lack, revue Sleep, 2006')}
 ${S('Le petit plus, la lumière du matin','La lumière reçue le matin dit à ton horloge que la journée commence. Elle t’aide à avoir sommeil plus tôt le soir. Ouvre les rideaux ou sors quelques minutes après ton réveil.','Sleep Research Society')}
 <p class="hint" style="margin-top:4px">Si tu dors mal depuis longtemps, parles‑en à ton médecin.</p>
 <div class="acts"><button class="btn pri" id="siOk">J’ai compris</button></div>`,sh=>{sh.querySelector('#siOk').onclick=close})}
try{const _ni=new Image();_ni.src='nuit.jpg'}catch(e){}
function clockTick(){const c=$('clk');if(c){const n=new Date();c.textContent=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')}}
clockTick();setInterval(clockTick,5000);
document.addEventListener('click',e=>{if(e.target.closest('#hUndo'))undo();else if(e.target.closest('#hRedo'))redo()});
setTimeout(()=>{histUI();syncDot(ref?(navigator.onLine?'ok':'warn'):(navigator.onLine?'local':'warn'))},0);

/* ===== carnet : phrases du jour, phrase de la semaine, carnets à feuilleter ===== */
const FONTS=[['soft','Douce',"inherit"],['hand','Manuscrite',"'Caveat',cursive"],['serif','Élégante',"'Iowan Old Style','Palatino Linotype',Georgia,serif"],['mono','Machine',"ui-monospace,'SF Mono',Menlo,monospace"],['bold','Affirmée',"inherit"]];
const EMOS=['🙂','😊','🥰','😌','🤩','😎','🥳','💪','✨','🌸','☀️','🌙','🌧️','😴','😮‍💨','😔','😢','😤','🤯','🤔','🙏','❤️','📸','☕'];
let cDraft={k:'day',emo:'',font:'soft',img:'',col:''},cMode='w';
const NCOLS=['','#f9c9cf','#ffd9b8','#fff0a8','#c8efd8','#cfe6ff','#e2d6ff','#f6d0ea'];
function applyCol(){const t=$('cTx'),b=$('cColB');if(!t||!b)return;const c=cDraft.col||'';t.style.background=c||'';t.style.color=c?'#2b2232':'';b.style.setProperty('--cc',c||'transparent');b.classList.toggle('set',!!c)}
function noteMig(){if(st.notes)return;st.notes=[];for(const[k,v]of Object.entries(st.journal||{}))if((v||'').trim())st.notes.push({id:uid(),kind:'week',day:k,at:pd(k).getTime(),t:v.trim(),emo:'',font:'soft',img:''})}
const fontCss=f=>{const x=FONTS.find(y=>y[0]===f)||FONTS[0];return `font-family:${x[2]};${f==='bold'?'font-weight:900;':''}${f==='hand'?'font-size:1.35em;line-height:1.15;':''}`};
function carnet(){if(!$('books'))return;noteMig();const isSun=new Date().getDay()===0,hasW=st.notes.some(n=>n.kind==='week'&&n.day===dkey(mon(new Date())));
 const ty=$('cType');ty.hidden=!isSun;if(!isSun)cDraft.k='day';ty.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===cDraft.k));
 $('cTx').placeholder=cDraft.k==='week'?(hasW?'Ta phrase de la semaine est déjà là, tu peux en ajouter une autre…':'Ma phrase de la semaine…'):'Ma phrase du jour…';
 $('cEmo').textContent=cDraft.emo||'🙂';$('cEmo').classList.toggle('set',!!cDraft.emo);
 $('cFont').innerHTML=FONTS.map(([k,n])=>`<button data-f="${k}" class="${cDraft.font===k?'on':''}" style="${fontCss(k)}" title="${n}">Aa</button>`).join('');
 {const t=$('cTx'),h=t.style.height;t.setAttribute('style',fontCss(cDraft.font));if(h)t.style.height=h;applyCol()}
 [...$('cMode').children].forEach(b=>b.classList.toggle('on',b.dataset.m===cMode));
 books()}
/* mon mur : toutes les phrases en mosaïque, à feuilleter */
let wvI=0,wvL=[];
function wall(){const el=$('wall');if(!el)return;const L=(st.notes||[]).slice().sort((a,b)=>b.at-a.at);wvL=L;$('wallN').textContent=L.length?L.length+' phrase'+(L.length>1?'s':''):'';
 if(!L.length)el.innerHTML='<p class="wempty">Tes phrases viendront se poser ici, comme un tableau d’inspiration.</p>';else{
 const dt=n=>{const d=pd(n.day);return n.kind==='week'?'Semaine du '+d.getDate()+' '+MS[d.getMonth()]:cap(DN[wd(d)])+' '+d.getDate()+' '+MS[d.getMonth()]};
 el.innerHTML=L.map((n,i)=>`<button class="wcard${n.col?' hc':''}" data-i="${i}" style="${n.col?'background:'+n.col+';':''}animation-delay:${Math.min(i,12)*45}ms">${n.img?`<img alt="" src="${n.img}" loading="lazy">`:''}<span class="wtx" style="${fontCss(n.font)}"></span><span class="wft">${n.emo?`<i>${n.emo}</i>`:''}<small>${dt(n)}</small></span></button>`).join('');
 el.querySelectorAll('.wtx').forEach((x,i)=>x.textContent=L[i].t||'')}
 el.onclick=e=>{const b=e.target.closest('.wcard');if(b)wvOpen(+b.dataset.i)};
 if(!PW.init){PW.init=1;new MutationObserver(wTab).observe(document.body,{attributes:true,attributeFilter:['data-tab']});if(wOK())wFetch()}}
/* mur public : en direct avec toutes les comptes Plume, effacé chaque nuit à minuit */
const PW={av:{},v:'',posts:[],reacts:[],me:'',admin:false,t:null,err:'',seen:'',newDot:false,open:null,load:false};
const WEMO=['❤️','😍','😂','😯','😭','🥳','🔥','👏','🥺','😘','🤍','✨','💯','🙏','🤯','😢'],WCATS=['😺','😸','😹','😻','😼','😽','🙀','😿','😾','🐱','🐈','🐈‍⬛'],WMAX=1400000;
const wApi=()=>((window.PLUME_PUSH&&window.PLUME_PUSH.url)||'').replace(/\/$/,'');
const wOK=()=>!!(wApi()&&window.PLUME_IDTOKEN);
const isFeed=()=>document.body.dataset.tab==='feed';
const wHide=()=>{try{return JSON.parse(localStorage.getItem('plume-whide')||'[]')}catch(e){return[]}};
async function wCall(path,body){const tok=await window.PLUME_IDTOKEN();const r=await fetch(wApi()+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,tok})});let d={};try{d=await r.json()}catch(e){}if(!r.ok)throw Object.assign(new Error(d.msg||'Le Fil ne répond pas.'),{d});return d}
let wAvBusy=false;async function wAvSync(){if(wAvBusy||!st.avatar||!wOK())return;const h=String(wHash(st.avatar));try{if(localStorage.getItem('plume-wav3')===h)return}catch(e){}
 wAvBusy=true;try{const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=st.avatar});const c=document.createElement('canvas');const Z=320;c.width=c.height=Z;const g=c.getContext('2d'),k=Math.max(Z/im.width,Z/im.height);g.drawImage(im,(Z-im.width*k)/2,(Z-im.height*k)/2,im.width*k,im.height*k);
  let du=c.toDataURL('image/jpeg',.82);if(wBytes(du)>85000)du=c.toDataURL('image/jpeg',.6);await wCall('/wall/av',{d:du});try{localStorage.setItem('plume-wav3',h)}catch(e){}}catch(e){}wAvBusy=false}
function wSchedule(){clearTimeout(PW.t);if(!wOK())return;const vis=document.visibilityState!=='hidden';PW.t=setTimeout(()=>wFetch(),!vis?60000:isFeed()?5000:60000)}
async function wFetch(force){if(!wOK()){wSchedule();return}
 if(document.visibilityState==='hidden'&&!force){wSchedule();return}
 try{const d=await wCall('/wall/feed',{v:force?'':PW.v});PW.err='';PW.me=d.me;PW.admin=d.admin,(()=>{try{d.admin?localStorage.setItem('plume-admin','1'):localStorage.removeItem('plume-admin')}catch(e){}})();
  if(!d.same){PW.v=d.v;PW.posts=d.posts||[];PW.reacts=d.reacts||[];PW.av=d.av||{};wAvSync();PW.load=true;if(isFeed()){PW.seen=PW.v;pubRender()}else{PW.newDot=PW.seen&&PW.seen!==PW.v&&PW.posts.some(p=>p.uid!==PW.me);wDot()}}
  else if(isFeed()&&!PW.load){PW.load=true;pubRender()}}
 catch(e){PW.err=navigator.onLine?(e.message||'Le Fil ne répond pas.'):'Hors ligne. Le Fil se met à jour dès que le réseau revient.';if(isFeed())pubRender()}
 wSchedule()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&wOK())wFetch()});
function wDot(){const b=document.querySelector('#tabs [data-t=feed]');if(b)b.classList.toggle('dot',!!PW.newDot&&!isFeed())}
function wTab(){if(isFeed()){PW.newDot=false;PW.seen=PW.v;wDot();pubRender();wFetch(true)}else{wDot();wSchedule()}}
function wGoFeed(){const b=document.querySelector('#tabs [data-t=feed]');if(b&&!isFeed())b.click();else wFetch(true)}
const wAgo=at=>{const m=Math.floor((Date.now()-at)/60000);return m<1?'à l’instant':m<60?'il y a '+m+' min':'il y a '+Math.floor(m/60)+' h'};
const wLeft=()=>{const n=new Date(),z=new Date(n);z.setHours(24,0,0,0);const m=Math.max(1,Math.round((z-n)/60000));return m<60?m+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
const wHue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const wAvSrc=uid=>uid===PW.me&&st.avatar?st.avatar:PW.av&&PW.av[uid]?wApi()+'/wall/a/'+encodeURIComponent(uid)+'?v='+PW.av[uid]:'';
const wAv=(uid,name)=>wAvSrc(uid)?`<span class="wav wimg" data-u="${esc(uid)}" data-n="${esc(name||'')}" data-i="${esc((name||'?').trim().charAt(0).toUpperCase()||'?')}"><img alt="" src="${esc(wAvSrc(uid))}" loading="lazy" onerror="this.parentNode.classList.remove('wimg');this.parentNode.textContent=this.parentNode.dataset.i"></span>`:`<span class="wav" data-u="${esc(uid)}" data-n="${esc(name||'')}" style="background:hsl(${wHue(uid)} 70% 86%);color:hsl(${wHue(uid)} 45% 32%)">${esc((name||'?').trim().charAt(0).toUpperCase()||'?')}</span>`;
const wMediaSrc=p=>p.murl||(p.mid?wApi()+'/wall/m/'+p.mid:'');
function wMediaHTML(p,small){const u=wMediaSrc(p);if(!u)return'';
 if((p.mtype||'').startsWith('audio/'))return wVoiceHTML(u,p.dur);
 if((p.mtype||'').startsWith('video/'))return `<video class="wmed" src="${esc(u)}#t=0.1" controls playsinline preload="metadata"${small?' muted':''}></video>`;
 return `<img class="wmed" alt="" src="${esc(u)}" loading="lazy">`}
function wReacts(pid){const R={};for(const r of PW.reacts)if(r.pid===pid){(R[r.e]=R[r.e]||{n:0,me:false}).n++;if(r.uid===PW.me)R[r.e].me=true}return R}
function wPostHTML(p,R,K){return `<article class="wpost th" data-id="${p.id}"><div class="wpl">${wAv(p.uid,p.name)}<i></i></div><div class="wpb"><header><b>${esc(p.name||'Quelqu’une')}</b><small>${wHM(p.at)}</small><span class="sp"></span><button class="ib wmore" data-more="${p.id}" aria-label="Options">⋯</button></header>
  ${wMediaHTML(p)}${p.t?`<p class="wptx${p.col?' hc':''}${p.col&&!p.mid&&!p.murl?' big':''}" style="${wFont(p.font)}${p.col?'background:'+esc(p.col)+';color:'+wInk(p.col)+';':''}">${esc(p.t)}</p>`:''}${p.emo?`<i class="wpemo">${esc(p.emo)}</i>`:''}
  <div class="wact"><button class="wa wlike${R['❤️']&&R['❤️'].me?' on':''}" data-r="❤️" aria-label="J’aime">${WIC.heart}${R['❤️']?`<span>${R['❤️'].n}</span>`:''}</button><button class="wa" data-c="${p.id}" aria-label="Répondre">${WIC.com}${K.length?`<span>${K.length}</span>`:''}</button><button class="wa" data-emo="${p.id}" aria-label="Réagir">${WIC.emo}</button>${Object.keys(R).filter(e=>e!=='❤️').map(e=>`<button class="wchip${R[e].me?' on':''}" data-r="${e}">${e}<span>${R[e].n}</span></button>`).join('')}</div>
  <div class="wemos" data-for="${p.id}" hidden><div>${WEMO.slice(1).map(e=>`<button data-r="${e}">${e}</button>`).join('')}</div><div class="wcats">${WCATS.map(e=>`<button data-r="${e}">${e}</button>`).join('')}</div></div>
  ${K.length?`<div class="wkids" data-c="${p.id}">${K.slice(-2).map(k=>`<div class="wkid">${wAv(k.uid,k.name)}<div><b>${esc(k.name||'')}</b> <span class="wkt">${esc(k.t||'')}</span>${k.mid||k.murl?`<span class="wkm">${(k.mtype||'').startsWith('video/')?'🎥 vidéo':(k.mtype||'').startsWith('audio/')?'🎙️ vocal':'🖼️ image'}</span>`:''}</div></div>`).join('')}${K.length>2?`<small>+${K.length-2}</small>`:''}</div>`:''}</div></article>`}
function pubRender(){const el=$('pubW');if(!el||!isFeed())return;wFontsLoad();
 if(!wOK()){el.innerHTML='<p class="wempty">Le Fil est sur plume-note.web.app.</p>';return}
 const hide=wHide(),all=PW.posts.filter(p=>!hide.includes(p.uid)),top=all.filter(p=>!p.parent),kids=pid=>all.filter(p=>p.parent===pid).sort((a,b)=>a.at-b.at);
 if(!el.querySelector('#wList')){
  el.innerHTML=`<div class="wtop"><div class="wfhr"><h2 class="wfh">Le Fil</h2><span class="wclose"><i class="wlive"></i>Ferme à 00h00</span><button class="warb" id="wArch" aria-label="Archives">${WI.arch}<span>Archives</span></button></div><button class="wnew" id="wNew">${wAv(PW.me||'moi',st.name||'Moi')}<span>Quoi de neuf ?</span><label class="wsnap" title="Photo du jour" aria-label="Photo du jour"><input type="file" accept="image/*" capture="environment" id="wSnap" hidden>${WI.cam}</label></button><p class="werr" id="wErr" hidden></p></div><div id="wState"></div><div id="wList"></div>`;
  el.onclick=async e=>{if(e.target.closest('.wsnap'))return;const n=e.target.closest('#wNew');if(n){wCompose();return}if(e.target.closest('#wArch')){wArchives();return}
   const r=e.target.closest('[data-r]');if(r){const id=r.closest('.wpost').dataset.id,me=PW.me,em=r.dataset.r,i=PW.reacts.findIndex(x=>x.pid===id&&x.uid===me&&x.e===em);
    if(i>=0)PW.reacts.splice(i,1);else PW.reacts.push({pid:id,uid:me,e:em});const tr=r.closest('.wemos');if(tr)tr.hidden=true;pubRender();
    try{await wCall('/wall/react',{id,e:em})}catch(x){toast(x.message)}wFetch(true);return}
   const em=e.target.closest('[data-emo]');if(em){const t=el.querySelector(`.wemos[data-for="${em.dataset.emo}"]`);if(t)t.hidden=!t.hidden;return}
   const c=e.target.closest('[data-c]');if(c){wThread(c.dataset.c);return}
   const m=e.target.closest('[data-more]');if(m){wMore(m.dataset.more)}};
  const sn=el.querySelector('#wSnap');sn.onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const m=await wPickImage(f);wCompose(null,{media:m})}catch(x){toast(x.message||'Image illisible')}}}
 const er=el.querySelector('#wErr');er.hidden=!PW.err;er.textContent=PW.err||'';
 el.querySelector('#wState').innerHTML=!PW.load&&!PW.err?'<div class="wsk"><i></i><i></i><i></i></div>':PW.load&&!top.length?'<p class="wempty">Sois la première aujourd’hui ✨</p>':'';
 /* mise à jour post par post : rien ne bouge sauf ce qui a changé, et la page garde sa place */
 const list=el.querySelector('#wList'),old=new Map([...list.children].map(a=>[a.dataset.id,a]));
 let anchor=null,aTop=0;for(const a of list.children){const r=a.getBoundingClientRect();if(r.bottom>70){anchor=a;aTop=r.top;break}}
 let prev=null;
 for(const p of top){const R=wReacts(p.id),K=kids(p.id),h=wPostHTML(p,R,K);let a=old.get(p.id);
  if(a){old.delete(p.id);if(a.dataset.h!==String(h.length)+':'+wHash(h)){const tmp=document.createElement('div');tmp.innerHTML=h;const n=tmp.firstElementChild;
    const om=a.querySelector('.wmed'),nm=n.querySelector('.wmed');if(om&&nm&&om.getAttribute('src')===nm.getAttribute('src'))nm.replaceWith(om);
    
    n.dataset.h=String(h.length)+':'+wHash(h);a.replaceWith(n);a=n}}
  else{const tmp=document.createElement('div');tmp.innerHTML=h;a=tmp.firstElementChild;a.dataset.h=String(h.length)+':'+wHash(h);a.classList.add('wnewp')}
  const want=prev?prev.nextElementSibling:list.firstElementChild;if(want!==a)list.insertBefore(a,want);prev=a}
 old.forEach(a=>a.remove());
 if(anchor&&anchor.isConnected){const d=anchor.getBoundingClientRect().top-aTop;if(Math.abs(d)>1&&scrollY>40)scrollBy(0,d)}}
function wHash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h}
function wMore(id){const p=PW.posts.find(x=>x.id===id);if(!p)return;const mine=p.uid===PW.me;
 sheet(`<h3>${mine?'Ton post':'Post de '+esc(p.name||'')}</h3><div class="acts" style="flex-direction:column;align-items:stretch">${mine||PW.admin?'<button class="btn" id="wDel" style="color:var(--acc)">Retirer du Fil</button>':''}${mine?'':`<button class="btn" id="wHide">Masquer les posts de ${esc(p.name||'cette personne')}</button>`}${wHide().length?'<button class="btn" id="wUnhide">Revoir toutes les personnes masquées</button>':''}<button class="btn" id="wX">Fermer</button></div>`,s=>{
  s.querySelector('#wX').onclick=close;
  const d=s.querySelector('#wDel');if(d)d.onclick=async()=>{if(!d.classList.contains('sure')){d.classList.add('sure');d.textContent='Sûre ? Touche encore pour retirer';return}close();try{await wCall('/wall/del',{id});toast('Retiré du Fil')}catch(x){toast(x.message)}wFetch(true)};
  const hd=s.querySelector('#wHide');if(hd)hd.onclick=()=>{const L=wHide();L.push(p.uid);try{localStorage.setItem('plume-whide',JSON.stringify(L))}catch(e){}close();pubRender();toast('Tu ne verras plus ses posts sur cet appareil')};
  const u=s.querySelector('#wUnhide');if(u)u.onclick=()=>{try{localStorage.removeItem('plume-whide')}catch(e){}close();pubRender()}})}
/* médias : photo, GIF, vidéo (10 s), tout est allégé avant l'envoi */
const wData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).replace(/^data:([^;,]+)[^,]*?;base64,/,'data:$1;base64,'));r.onerror=rej;r.readAsDataURL(b)});
const wBytes=u=>Math.floor((u.length-u.indexOf(',')-1)*3/4);
async function wPickImage(f){if(/gif/i.test(f.type)){if(f.size>WMAX)throw new Error('Ce GIF est trop lourd (1,4 Mo au plus).');return{d:await wData(f),type:'image/gif'}}
 const d=await shrink(f,1280);return{d,type:'image/jpeg'}}
const wMime=()=>{if(!window.MediaRecorder)return'';return['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||''};
function wShrinkVideo(f){return new Promise((res,rej)=>{const mt=wMime();if(!mt){rej(new Error('Filme‑la plutôt dans Plume.'));return}
 const v=document.createElement('video');v.playsInline=true;v.muted=false;v.src=URL.createObjectURL(f);
 v.onerror=()=>rej(new Error('Vidéo illisible'));
 v.onloadedmetadata=async()=>{try{const k=Math.min(1,480/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*k/2)*2;c.height=Math.round(v.videoHeight*k/2)*2;const g=c.getContext('2d');
  const vs=c.captureStream(24);let tracks=[...vs.getVideoTracks()];try{const ac=new (window.AudioContext||window.webkitAudioContext)(),src=ac.createMediaElementSource(v),dst=ac.createMediaStreamDestination();src.connect(dst);tracks=tracks.concat(dst.stream.getAudioTracks())}catch(e){v.muted=true}
  const rec=new MediaRecorder(new MediaStream(tracks),{mimeType:mt,videoBitsPerSecond:600000,audioBitsPerSecond:64000}),ch=[];rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
  rec.onstop=async()=>{URL.revokeObjectURL(v.src);const b=new Blob(ch,{type:mt.split(';')[0]});if(b.size>WMAX){rej(new Error('Vidéo encore trop lourde. Garde 10 secondes au plus.'));return}res({d:await wData(b),type:mt.split(';')[0]})};
  let raf;const draw=()=>{g.drawImage(v,0,0,c.width,c.height);if(v.currentTime>=10||v.ended){cancelAnimationFrame(raf);v.pause();if(rec.state!=='inactive')rec.stop();return}raf=requestAnimationFrame(draw)};
  rec.start(500);await v.play();draw()}catch(e){rej(new Error('Impossible d’alléger cette vidéo. Filme-la directement dans Plume.'))}}})}
async function wPickVideo(f){if(f.size<=WMAX){const d=await wData(f);return{d,type:d.slice(5,d.indexOf(';'))}}toast('J’allège la vidéo…');return wShrinkVideo(f)}
function wRecord(done){const mt=wMime();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!mt){toast('La caméra n’est pas disponible ici. Choisis une vidéo de ta galerie.');return}
 let stream=null,rec=null,ch=[],tm=null,blob=null,face='user';
 const stop=()=>{clearInterval(tm);if(rec&&rec.state!=='inactive')rec.stop();if(stream)stream.getTracks().forEach(t=>t.stop());stream=null};
 sheet(`<h3>Réaction vidéo</h3><p class="hint" style="margin:-4px 0 10px">10 secondes au plus.</p><div class="wrec"><video id="wrV" playsinline autoplay muted></video><span id="wrT">10</span></div>
 <div class="acts"><button class="btn" id="wrF">↺ Caméra</button><button class="btn" id="wrX">Annuler</button><button class="btn pr" id="wrGo">● Filmer</button></div>`,async s=>{
  const V=s.querySelector('#wrV'),go=s.querySelector('#wrGo'),T=s.querySelector('#wrT');
  const start=async()=>{if(stream)stream.getTracks().forEach(t=>t.stop());try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:480},height:{ideal:640}},audio:true});V.srcObject=stream;V.muted=true;V.play().catch(()=>{})}catch(e){toast('Autorise la caméra pour filmer une réaction.');close()}};
  await start();
  s.querySelector('#wrF').onclick=()=>{if(rec&&rec.state==='recording')return;face=face==='user'?'environment':'user';start()};
  s.querySelector('#wrX').onclick=()=>{stop();close()};
  go.onclick=()=>{if(blob){stop();close();wData(blob).then(d=>done({d,type:blob.type}));return}
   if(rec&&rec.state==='recording'){rec.stop();return}
   if(!stream)return;ch=[];rec=new MediaRecorder(stream,{mimeType:mt,videoBitsPerSecond:600000,audioBitsPerSecond:64000});rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
   rec.onstop=()=>{clearInterval(tm);blob=new Blob(ch,{type:mt.split(';')[0]});if(blob.size>WMAX){blob=null;toast('Trop lourde, refais-la plus courte.');go.textContent='● Filmer';return}
    V.srcObject=null;V.src=URL.createObjectURL(blob);V.muted=false;V.controls=true;V.loop=true;V.play().catch(()=>{});go.textContent='Utiliser';s.querySelector('#wrF').textContent='Refaire';s.querySelector('#wrF').onclick=()=>{blob=null;V.controls=false;V.removeAttribute('src');go.textContent='● Filmer';s.querySelector('#wrF').textContent='↺ Caméra';s.querySelector('#wrF').onclick=()=>{face=face==='user'?'environment':'user';start()};start()}};
   rec.start(500);let n=10;T.textContent=n;go.textContent='■ Stop';tm=setInterval(()=>{n--;T.textContent=n;if(n<=0&&rec.state==='recording')rec.stop()},1000)}});
 const d=$('dlg'),obs=new MutationObserver(()=>{if(!d.classList.contains('open')){stop();obs.disconnect()}});obs.observe(d,{attributes:true,attributeFilter:['class']})}
const wGif=u=>{u=String(u||'').trim();const g=/giphy\.com\/(?:gifs|stickers|embed)\/(?:[^\/?#]*-)?([A-Za-z0-9]{6,})/.exec(u);if(g)return 'https://media.giphy.com/media/'+g[1]+'/giphy.gif';
 try{const x=new URL(u);if(x.protocol==='https:'&&/^(media\d*\.giphy\.com|i\.giphy\.com|media\d*\.tenor\.com|c\.tenor\.com)$/.test(x.hostname))return u}catch(e){}return''};
/* écrire un post ou une réponse, façon réseaux sociaux */
const WFONTS=[['satoshi','Satoshi',"'Satoshi',system-ui,sans-serif",700],['clash','Clash',"'Clash Display','Satoshi',sans-serif",600],['gambetta','Gambetta',"'Gambetta',Georgia,serif",500],['cabinet','Cabinet',"'Cabinet Grotesk','Satoshi',sans-serif",800],['hand','Manuscrite',"'Caveat',cursive",600]];
const wFont=k=>{const f=WFONTS.find(x=>x[0]===k);return f?`font-family:${f[2]};font-weight:${f[3]};${k==='hand'?'font-size:1.3em;line-height:1.15;':''}`:fontCss(k)};
let wFL=false;function wFontsLoad(){if(wFL)return;wFL=true;['satoshi@400,500,700,900','clash-display@500,600','gambetta@400,500,600','cabinet-grotesk@500,700,800'].forEach(f=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://api.fontshare.com/v2/css?f[]='+f+'&display=swap';document.head.appendChild(l)})}
const wHM=at=>{const d=new Date(at);return d.getHours()+'h'+String(d.getMinutes()).padStart(2,'0')};
const WIC={heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-9.2-9.2C1.6 7.3 3.9 4 7.3 4c2 0 3.6 1.1 4.7 2.7C13.1 5.1 14.7 4 16.7 4c3.4 0 5.7 3.3 4.5 6.8C19.5 15.6 12 20 12 20z"/></svg>',com:'<svg viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.1-4.2A8.5 8.5 0 1 1 20.5 11.5z"/></svg>',emo:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.2c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2M9 9.8h.01M15 9.8h.01"/></svg>',share:'<svg viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>'};
const WCOLS=['','#ffd3e0','#ddd6ff','#cdf1e0','#ffe2bf','#cfe6ff','#fff1a8','#e2557a','#7b6cf6','#4fae8b','#f08a4b','#2b2232'];
const wLum=c=>{const m=/^#([0-9a-f]{6})$/i.exec(c||'');if(!m)return 1;const n=parseInt(m[1],16),r=n>>16,g=n>>8&255,b=n&255;return(.299*r+.587*g+.114*b)/255};
const wInk=c=>c&&wLum(c)<.6?'#fff':'#2b2232';
const WI={photo:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="4"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 9"/></svg>',
 gif:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 10.2a2.2 2.2 0 1 0 0 3.6V12H8.8M13 9.5v5M16 14.5v-5h2.6M16 12h2"/></svg>',
 video:'<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="13" height="12" rx="3.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/></svg>',
 cam:'<svg viewBox="0 0 24 24"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.7l1.3-2h5l1.3 2h1.7A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.3"/></svg>',
 pen:'<svg viewBox="0 0 24 24"><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/></svg>',
 font:'<svg viewBox="0 0 24 24"><path d="M4 19 9.5 5h1L16 19M6.2 14h7.6M17 19v-6.5m0 0c0-1.5 1-2.5 2.5-2.5"/></svg>',
 mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
 arch:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="5" rx="1.6"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M7.5 5h3v14h-3zM13.5 5h3v14h-3z"/></svg>',
 color:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.4-2l-.3-.8c-.5-1.2.3-2.2 1.6-2.2H17a4 4 0 0 0 4-4c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="8" r="1.2"/></svg>'};
function wCompose(parent,from){wFontsLoad();const M={media:null,gif:'',font:from&&from.font||'satoshi',col:from&&from.col||'',emo:from&&from.emo||''},P=parent?PW.posts.find(x=>x.id===parent):null;let panel='';
 sheet(`<div class="wcx"><header class="wchd th"><button class="wtxt" id="wcX">Annuler</button><b>${parent?'Répondre':'Nouveau fil'}</b><span class="wchs"></span></header>
 <div class="wthr"><div class="wpl">${wAv(PW.me||'moi',st.name||'Moi')}<i></i></div><div class="wtb">
 <div class="wcme"><b>${esc(st.name||'Moi')}</b>${parent?`<small>› ${esc(P?P.name:'')}</small>`:''}</div>
 <div class="wcard2" id="wcC"><textarea id="wcT" rows="2" maxlength="600" placeholder="${parent?'Répondre…':'Quoi de neuf ?'}"></textarea><div class="wprev" id="wcP" hidden></div></div>
 <div class="wtool" role="toolbar">
  <label class="wti" title="Photo" aria-label="Photo"><input type="file" accept="image/*" id="wcI" hidden>${WI.photo}</label>
  <button class="wti" data-p="gif" title="GIF" aria-label="GIF">${WI.gif}</button>
  <label class="wti" title="Vidéo" aria-label="Vidéo"><input type="file" accept="video/*" id="wcV" hidden>${WI.video}</label>
  <button class="wti" id="wcR" title="Filmer" aria-label="Filmer">${WI.cam}</button>
  <button class="wti" data-p="mic" title="Vocal" aria-label="Vocal">${WI.mic}</button>
  <button class="wti" id="wcD" title="Dessiner" aria-label="Dessiner">${WI.pen}</button>
  <button class="wti" data-p="font" title="Police" aria-label="Police">${WI.font}</button>
  <button class="wti" data-p="color" title="Couleur" aria-label="Couleur">${WI.color}</button>
 </div><div class="wpanel" id="wcPan" hidden></div></div></div>
 <footer class="wcft"><small>Ferme à 00h00</small><button class="btn pri wpub" id="wcOk">${parent?'Répondre':'Publier'}</button></footer></div>`,s=>{
  $('sheet').classList.add('wide');
  const T=s.querySelector('#wcT'),Pv=s.querySelector('#wcP'),C=s.querySelector('#wcC'),Pan=s.querySelector('#wcPan');
  if(from){T.value=from.t||'';if(from.media)M.media=from.media;else if(from.img)M.media={d:from.img,type:'image/jpeg'}}
  const look=()=>{const has=M.media||M.gif;C.style.background=M.col&&!has?M.col:'';C.style.color=M.col&&!has?wInk(M.col):'';C.classList.toggle('big',!!M.col&&!has);T.setAttribute('style',wFont(M.font));
   s.querySelectorAll('[data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===panel))};
  const prev=()=>{const u=M.media?M.media.d:M.gif;Pv.hidden=!u;Pv.innerHTML=u?((M.media&&M.media.type.startsWith('video/'))?`<video src="${u}" controls playsinline></video>`:(M.media&&M.media.type.startsWith('audio/'))?wVoiceHTML(u,M.media.sec):`<img alt="" src="${esc(u)}">`)+'<button class="ib" id="wcPx" aria-label="Retirer">✕</button>':'';const x=Pv.querySelector('#wcPx');if(x)x.onclick=()=>{M.media=null;M.gif='';prev()};look()};prev();
  const open=p=>{if(window.wMicStop)wMicStop();panel=panel===p?'':p;Pan.hidden=!panel;look();
   if(panel==='mic')wMicPanel(Pan,m=>{M.media=m;M.gif='';panel='';Pan.hidden=true;prev()});
   if(panel==='font')Pan.innerHTML=`<div class="wfonts">${WFONTS.map(([k,n])=>`<button data-f="${k}" class="${M.font===k?'on':''}" style="${wFont(k)}">${n}</button>`).join('')}</div>`;
   if(panel==='color')Pan.innerHTML=`<div class="wcols">${WCOLS.map(c=>`<button data-c="${c}" class="${M.col===c?'on':''}" style="background:${c||'var(--soft)'}" aria-label="${c||'Sans couleur'}">${c?'':'∅'}</button>`).join('')}</div>`;
   if(panel==='gif')wGifPanel(Pan,u=>{M.gif=u;M.media=null;panel='';Pan.hidden=true;prev()});
   Pan.onclick=e=>{const f=e.target.closest('[data-f]');if(f){M.font=f.dataset.f;Pan.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',b===f));look()}
    const c=e.target.closest('[data-c]');if(c){M.col=c.dataset.c;Pan.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b===c));look()}}};
  s.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>open(b.dataset.p));
  s.querySelector('#wcI').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{M.media=await wPickImage(f);M.gif='';prev()}catch(x){toast(x.message||'Image illisible')}};
  s.querySelector('#wcV').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{M.media=await wPickVideo(f);M.gif='';prev()}catch(x){toast(x.message||'Vidéo illisible')}};
  const keep=()=>({t:T.value,font:M.font,col:M.col,emo:M.emo});
  s.querySelector('#wcR').onclick=()=>{const k=keep();wRecord(m=>wCompose(parent,{...k,media:m}))};
  s.querySelector('#wcD').onclick=()=>{const k=keep(),bg=M.media&&M.media.type.startsWith('image/')&&M.media.type!=='image/gif'?M.media.d:'';wDrawSheet(bg,M.col,m=>wCompose(parent,{...k,media:m}),()=>wCompose(parent,{...k,media:M.media}))};
  s.querySelector('#wcX').onclick=close;
  const ok=s.querySelector('#wcOk');ok.onclick=async()=>{const media=M.media,t=T.value.trim();if(!t&&!media&&!M.gif){toast('Écris quelque chose ou ajoute une image');return}
   if(media&&wBytes(media.d)>WMAX){toast('Ce fichier est trop lourd pour le Fil.');return}
   ok.disabled=true;ok.textContent='Envoi…';
   try{await wCall('/wall/post',{t,parent:parent||null,name:st.name||'',emo:M.emo,font:M.font,col:M.col,media,gif:media?'':M.gif});close();toast(parent?'Réponse envoyée':'C’est dans le Fil');
    wGoFeed();if(parent)setTimeout(()=>wThread(parent),400)}
   catch(x){ok.disabled=false;ok.textContent=parent?'Répondre':'Publier';toast(x.message||'Envoi impossible pour le moment')}};
  look();if(!from)setTimeout(()=>T.focus(),80)})}
/* photo de profil en grand */
function wAvBig(uid,name){const u=wAvSrc(uid),i=(name||'?').trim().charAt(0).toUpperCase()||'?',o=document.createElement('div');o.className='wavbig';
 o.innerHTML=`<figure>${u?`<img alt="" src="${esc(u)}">`:`<span style="background:hsl(${wHue(uid)} 70% 86%);color:hsl(${wHue(uid)} 45% 32%)">${esc(i)}</span>`}<figcaption>${esc(name||'')}</figcaption></figure>`;
 const shut=()=>{if(o.classList.contains('out'))return;o.classList.add('out');setTimeout(()=>o.remove(),200);removeEventListener('keydown',k)},k=e=>{if(e.key==='Escape')shut()};
 o.onclick=shut;addEventListener('keydown',k);document.body.appendChild(o)}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.wav[data-u]');if(!a||!a.closest('#pubW .wpost,.wth,.warch'))return;e.stopPropagation();e.preventDefault();wAvBig(a.dataset.u,a.dataset.n)},true);
/* messages vocaux, 1 minute au plus */
const wSec=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function wVoiceHTML(u,dur){const h=wHash(String(u).slice(-48));let b='';for(let i=0;i<28;i++){const v=Math.abs(Math.sin(h*.001+i*1.7)*Math.cos(i*.45+h%7));b+=`<i style="height:${Math.round(22+v*78)}%"></i>`}
 return `<div class="wmed wvoice" src="${esc(u)}" data-dur="${+dur||0}"><button class="wvp" aria-label="Écouter le vocal"><span class="pl">${WI.play}</span><span class="pa">${WI.pause}</span></button><div class="wvw">${b}</div><small class="wvt">${dur?wSec(dur):'🎙️'}</small><audio preload="none"></audio></div>`}
let wVA=null;const wVTick=(w,a)=>{const d=a.duration&&isFinite(a.duration)?a.duration:+w.dataset.dur||0,f=d?Math.min(1,a.currentTime/d):0,B=w.querySelectorAll('.wvw i'),n=Math.round(f*B.length);
 B.forEach((x,i)=>x.classList.toggle('on',i<n));w.querySelector('.wvt').textContent=wSec(a.paused&&!a.currentTime?d:Math.max(0,d-a.currentTime))};
document.addEventListener('click',e=>{const w=e.target.closest&&e.target.closest('.wvoice');if(!w)return;const b=e.target.closest('.wvp'),wv=e.target.closest('.wvw');if(!b&&!wv)return;e.stopPropagation();
 const a=w.querySelector('audio');if(!a.getAttribute('src')){a.src=w.getAttribute('src');a.ontimeupdate=()=>wVTick(w,a);a.onplay=()=>w.classList.add('on');a.onpause=()=>w.classList.remove('on');a.onended=()=>{a.currentTime=0;w.classList.remove('on');wVTick(w,a)};a.onerror=()=>{w.classList.remove('on');toast('Ce vocal ne se lit pas pour le moment')}}
 if(wv&&!b){const d=a.duration&&isFinite(a.duration)?a.duration:+w.dataset.dur||0;if(d){const r=wv.getBoundingClientRect();try{a.currentTime=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width))*d}catch(x){}wVTick(w,a)}if(!a.paused)return}
 if(a.paused){if(wVA&&wVA!==a)wVA.pause();wVA=a;a.play().catch(()=>{})}else a.pause()},true);
let wMicStop=null;
function wMicPanel(el,done){const mt=window.MediaRecorder?['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'].find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}}):'';
 if(!mt||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){el.innerHTML='<p class="hint">Le micro n’est pas disponible ici.</p>';return}
 el.innerHTML=`<div class="wmic"><button class="wmb" id="wmB" aria-label="Enregistrer un vocal">${WI.mic}</button><div class="wml"><b id="wmT">0:00</b><small id="wmH">Touche pour parler · 1 min</small></div><div class="wmv" id="wmV">${'<i></i>'.repeat(22)}</div></div>`;
 const B=el.querySelector('#wmB'),T=el.querySelector('#wmT'),H=el.querySelector('#wmH'),V=[...el.querySelectorAll('#wmV i')];let stream=null,rec=null,ch=[],t0=0,tm=0,ac=null,raf=0;
 const stop=()=>{clearInterval(tm);cancelAnimationFrame(raf);if(rec&&rec.state!=='inactive')rec.stop();if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;try{ac&&ac.close()}catch(e){}ac=null;B.classList.remove('rec')};
 wMicStop=()=>{ch=null;stop();wMicStop=null};
 B.onclick=async()=>{if(rec&&rec.state==='recording'){stop();return}
  try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){toast('Autorise le micro pour enregistrer un vocal.');return}
  ch=[];rec=new MediaRecorder(stream,{mimeType:mt,audioBitsPerSecond:48000});rec.ondataavailable=e=>{if(e.data.size&&ch)ch.push(e.data)};
  rec.onstop=async()=>{wMicStop=null;if(!ch||!ch.length)return;const sec=Math.min(60,Math.max(1,Math.round((Date.now()-t0)/1000))),ty=mt.split(';')[0],bl=new Blob(ch,{type:ty});
   if(bl.size>WMAX){toast('Ce vocal est trop lourd.');return}done({d:await wData(bl),type:ty,sec})};
  rec.start(500);t0=Date.now();B.classList.add('rec');H.textContent='Touche pour arrêter';
  tm=setInterval(()=>{const s=(Date.now()-t0)/1000;T.textContent=wSec(Math.min(60,Math.floor(s)));if(s>=60)stop()},200);
  try{ac=new (window.AudioContext||window.webkitAudioContext)();const an=ac.createAnalyser();an.fftSize=64;ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.frequencyBinCount);
   const loop=()=>{an.getByteFrequencyData(buf);V.forEach((v,i)=>v.style.transform=`scaleY(${Math.min(1,.15+buf[(i*3)%buf.length]/260)})`);raf=requestAnimationFrame(loop)};loop()}catch(e){}}}
/* archives : le Fil de chaque jour, gardé 30 jours */
const wDayName=k=>{const d=new Date(k+'T12:00:00'),y=new Date();y.setDate(y.getDate()-1);const s=d.toLocaleDateString(LANG==='fr'?'fr-FR':LANG,{weekday:'long',day:'numeric',month:'long'});return d.toDateString()===y.toDateString()?'Hier, '+s:s.charAt(0).toUpperCase()+s.slice(1)};
function wArchives(){sheet(`<h3>Archives du Fil</h3><p class="hint" style="margin:-4px 0 12px">Rangé chaque soir à minuit. Gardé 30 jours.</p><div class="wdays" id="wDays"><div class="wsk"><i></i><i></i></div></div><div class="acts"><button class="btn" id="waX">Fermer</button></div>`,async s=>{
 s.querySelector('#waX').onclick=close;const L=s.querySelector('#wDays');
 try{const d=await wCall('/wall/days',{});L.innerHTML=d.days&&d.days.length?d.days.map(x=>{const dt=new Date(x.day+'T12:00:00'),y=new Date();y.setDate(y.getDate()-1);const hier=dt.toDateString()===y.toDateString(),wdn=dt.toLocaleDateString(LANG==='fr'?'fr-FR':LANG,{weekday:'long'}),mo=dt.toLocaleDateString(LANG==='fr'?'fr-FR':LANG,{month:'short'}).replace('.','');
  return `<div class="wday" role="button" tabindex="0" data-d="${esc(x.day)}"><span class="wdt"><b>${dt.getDate()}</b><small>${esc(mo)}</small></span><span class="wdl"><b>${hier?'Hier':esc(wdn.charAt(0).toUpperCase()+wdn.slice(1))}</b><small>${x.n} post${x.n>1?'s':''}</small></span><svg class="wdc" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></div>`}).join(''):'<p class="hint">Rien d’archivé pour l’instant. Reviens demain ✨</p>';
  L.onclick=e=>{const b=e.target.closest('[data-d]');if(b)wArchDay(b.dataset.d)};L.onkeydown=e=>{const b=e.target.closest('[data-d]');if(b&&e.key==='Enter')wArchDay(b.dataset.d)}}
 catch(x){L.innerHTML=`<p class="hint">${esc(x.message||'Archives indisponibles pour le moment')}</p>`}})}
function wArchDay(k){sheet(`<div class="warch"><header class="wchd th"><button class="ib" id="wadB" aria-label="Retour">‹</button><b>${esc(wDayName(k))}</b><span class="wchs"></span></header><div id="wadL"><div class="wsk"><i></i><i></i><i></i></div></div></div>`,async s=>{
 $('sheet').classList.add('wide');s.querySelector('#wadB').onclick=wArchives;const L=s.querySelector('#wadL');
 try{const d=await wCall('/wall/feed',{day:k});PW.av=Object.assign(PW.av||{},d.av||{});const P=d.posts||[],hide=wHide(),top=P.filter(p=>!p.parent&&!hide.includes(p.uid));
  const R=pid=>{const o={};for(const r of d.reacts||[])if(r.pid===pid){(o[r.e]=o[r.e]||{n:0,me:false}).n++;if(r.uid===PW.me)o[r.e].me=true}return o};
  L.innerHTML=top.length?top.map(p=>wPostHTML(p,R(p.id),P.filter(x=>x.parent===p.id).sort((a,b)=>a.at-b.at))).join(''):'<p class="wempty">Ce jour‑là, le Fil était calme.</p>'}
 catch(x){L.innerHTML=`<p class="hint">${esc(x.message||'Archive indisponible pour le moment')}</p>`}})}
/* recherche de GIF (GIPHY), via le serveur Plume */
let gifReq=0;
function wGifPanel(el,pick){el.innerHTML=`<div class="wgs"><input type="search" id="wgQ" placeholder="Rechercher un GIF" autocomplete="off" enterkeyhint="search"><div class="wgg" id="wgS"><div class="wggc" id="wgG"></div><p class="wgend" id="wgE" hidden>…</p></div><p class="wgp">Propulsé par GIPHY</p></div>`;
 const Q=el.querySelector('#wgQ'),G=el.querySelector('#wgG'),S=el.querySelector('#wgS');let off=0,q='',busy=false,end=false,tm;
 const load=async(reset)=>{if(busy&&!reset)return;if(reset){off=0;end=false;S.scrollTop=0;G.innerHTML='<p class="hint">Chargement…</p>'}if(end)return;busy=true;const my=++gifReq;
  try{const d=await wCall('/gif/search',{q,offset:off});if(my!==gifReq)return;if(reset)G.innerHTML='';
   if(!d.items||!d.items.length){if(reset)G.innerHTML='<p class="hint">Aucun GIF trouvé.</p>';end=true}
   else{off+=d.items.length;end=d.items.length<24;G.insertAdjacentHTML('beforeend',d.items.map(x=>`<button class="wgi" data-u="${esc(x.url)}" style="aspect-ratio:${x.w}/${x.h}"><img alt="${esc(x.t||'GIF')}" src="${esc(x.prev)}" loading="lazy"></button>`).join(''))}}
  catch(x){if(my!==gifReq)return;G.innerHTML=`<p class="hint">${x.d&&x.d.error==='nokey'?'La recherche de GIF arrive très vite. En attendant, colle le lien d’un GIF GIPHY ici.':esc(x.message||'Recherche impossible pour le moment')}</p>${x.d&&x.d.error==='nokey'?'<input type="url" id="wgL" placeholder="Lien GIPHY">':''}`;
   const L=G.querySelector('#wgL');if(L)L.oninput=()=>{const g=wGif(L.value);if(g)pick(g)}}
  busy=false};
 Q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{q=Q.value.trim();load(true)},280)};
 S.onscroll=()=>{if(S.scrollTop+S.clientHeight>S.scrollHeight-300)load()};
 G.onclick=e=>{const b=e.target.closest('[data-u]');if(b)pick(b.dataset.u)};
 load(true);setTimeout(()=>Q.focus({preventScroll:true}),60)}
/* mode dessin */
function wDrawSheet(bg,col,done,back){const W=1080,H=1350;let C,g,drawing=false,last=null,hist=[],color='#2b2232',size=12,erase=false;
 const COLS=['#2b2232','#ffffff','#e2557a','#ff9f1c','#ffd60a','#3ccf8e','#4a9be8','#7b6cf6'];
 sheet(`<div class="wdr"><header class="wchd"><button class="ib" id="wdX" aria-label="Retour">‹</button><b>Dessin</b><button class="btn pri wpub" id="wdOk">Utiliser</button></header>
 <div class="wdc"><canvas id="wdC" width="${W}" height="${H}"></canvas></div>
 <div class="wdt"><div class="wdcols">${COLS.map(c=>`<button data-c="${c}" style="background:${c}" class="${c===color?'on':''}" aria-label="Couleur ${c}"></button>`).join('')}</div>
 <div class="wdsz">${[6,12,24].map(z=>`<button data-z="${z}" class="${z===size?'on':''}" aria-label="Taille ${z}"><i style="width:${z/2+4}px;height:${z/2+4}px"></i></button>`).join('')}<button id="wdE" aria-label="Gomme" title="Gomme">⌫</button><button id="wdU" aria-label="Annuler le dernier trait" title="Annuler">↶</button></div></div></div>`,async s=>{
  $('sheet').classList.add('wide');C=s.querySelector('#wdC');g=C.getContext('2d');g.lineCap='round';g.lineJoin='round';
  g.fillStyle=col||'#fffdf8';g.fillRect(0,0,W,H);
  if(bg){const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=bg});if(im){const k=Math.max(W/im.width,H/im.height);g.drawImage(im,(W-im.width*k)/2,(H-im.height*k)/2,im.width*k,im.height*k)}}
  const base=g.getImageData(0,0,W,H);hist=[];
  const pt=e=>{const r=C.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  C.onpointerdown=e=>{e.preventDefault();C.setPointerCapture(e.pointerId);drawing=true;hist.push(g.getImageData(0,0,W,H));if(hist.length>25)hist.shift();last=pt(e);g.beginPath();g.moveTo(last.x,last.y);
   g.strokeStyle=color;g.lineWidth=size*(W/C.clientWidth)*.9;g.globalCompositeOperation='source-over';
   if(erase){g.save();g.beginPath();g.arc(last.x,last.y,size*2,0,7);g.clip();g.putImageData(base,0,0);g.restore()}else{g.lineTo(last.x+.1,last.y+.1);g.stroke()}};
  C.onpointermove=e=>{if(!drawing)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of evs){const p=pt(ev);
   if(erase){g.save();g.beginPath();g.arc(p.x,p.y,size*2.2,0,7);g.clip();g.putImageData(base,0,0);g.restore()}
   else{const mx=(last.x+p.x)/2,my=(last.y+p.y)/2;g.quadraticCurveTo(last.x,last.y,mx,my);g.stroke();g.beginPath();g.moveTo(mx,my)}last=p}};
  C.onpointerup=C.onpointercancel=()=>{drawing=false};
  C.style.touchAction='none';
  s.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{color=b.dataset.c;erase=false;s.querySelectorAll('[data-c],#wdE').forEach(x=>x.classList.toggle('on',x===b))});
  s.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{size=+b.dataset.z;s.querySelectorAll('[data-z]').forEach(x=>x.classList.toggle('on',x===b))});
  s.querySelector('#wdE').onclick=e=>{erase=!erase;e.currentTarget.classList.toggle('on',erase)};
  s.querySelector('#wdU').onclick=()=>{const h=hist.pop();if(h)g.putImageData(h,0,0)};
  s.querySelector('#wdX').onclick=()=>back();
  s.querySelector('#wdOk').onclick=()=>{done({d:C.toDataURL('image/jpeg',.86),type:'image/jpeg'})}})}
function wThread(id){wFontsLoad();const p=PW.posts.find(x=>x.id===id);if(!p){toast('Ce post a disparu du Fil');return}const K=PW.posts.filter(x=>x.parent===id).sort((a,b)=>a.at-b.at);
 sheet(`<h3>Réponses</h3><div class="wth"><div class="wkid">${wAv(p.uid,p.name)}<div><b>${esc(p.name||'')}</b> <span class="wkt" data-k="p"></span></div></div>${wMediaHTML(p,1)}
 ${K.map((k,i)=>`<div class="wkid">${wAv(k.uid,k.name)}<div><b>${esc(k.name||'')}</b> <small>${wAgo(k.at)}</small>${k.uid===PW.me||PW.admin?` <button class="wkdel" data-del="${k.id}">Retirer</button>`:''}<br><span class="wkt" data-k="${i}"></span>${wMediaHTML(k,1)}</div></div>`).join('')||'<p class="hint">Pas encore de réponse. Sois la première.</p>'}</div>
 <div class="acts"><button class="btn" id="wtX">Fermer</button><button class="btn pr" id="wtR">Répondre</button></div>`,s=>{
  s.querySelectorAll('.wkt').forEach(x=>x.textContent=x.dataset.k==='p'?(p.t||''):(K[+x.dataset.k].t||''));
  s.querySelector('#wtX').onclick=close;s.querySelector('#wtR').onclick=()=>wCompose(id);
  s.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='Sûre ?';return}try{await wCall('/wall/del',{id:b.dataset.del});toast('Réponse retirée')}catch(x){toast(x.message)}await wFetch(true);wThread(id)})})}
/* partager une phrase en image, format Instagram (story 9:16 ou post 4:5) */
/* image Instagram : éditeur simple avec aperçu en direct */
/* 8 typographies, comme dans les stories */
const IGF=[['classic','Classique',"'Satoshi',system-ui,sans-serif",'700'],['moderne','Moderne',"'Clash Display','Satoshi',sans-serif",'600'],['elegante','Élégante',"'Gambetta',Georgia,serif",'500'],
 ['edito','Éditorial',"'Zodiak',Georgia,serif",'700'],['forte','Forte',"'Cabinet Grotesk','Satoshi',sans-serif",'800'],['machine','Machine',"ui-monospace,'SF Mono','Courier New',monospace",'500'],
 ['manus','Manuscrite',"'Caveat',cursive",'700'],['neon','Néon',"'Chillax','Satoshi',sans-serif",'600']];
const IGFD={soft:'classic',hand:'manus',serif:'elegante',mono:'machine',bold:'forte'};let igFL=false;
function igFontsLoad(){if(igFL)return;igFL=true;try{wFontsLoad()}catch(e){}['zodiak@400,700','chillax@500,600'].forEach(f=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://api.fontshare.com/v2/css?f[]='+f+'&display=swap';document.head.appendChild(l)})}
const IGS=[['auto','Auto'],['photo','Photo'],['grain','Aurore'],['sable','Sable'],['nuit','Nuit'],['note','Note']];
/* couleurs d’une photo : 3 teintes dominantes, triées par présence et vivacité */
const igPalC=new Map();function igPal(img,key){if(igPalC.has(key))return igPalC.get(key);const c=document.createElement('canvas');c.width=c.height=36;const g=c.getContext('2d');g.drawImage(img,0,0,36,36);
 const d=g.getImageData(0,0,36,36).data,B=new Map();for(let i=0;i<d.length;i+=4){const r=d[i],gg=d[i+1],b=d[i+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),sat=mx?(mx-mn)/mx:0,k=(r>>5)+','+(gg>>5)+','+(b>>5);
  const o=B.get(k)||{n:0,r:0,g:0,b:0,s:0};o.n++;o.r+=r;o.g+=gg;o.b+=b;o.s+=sat;B.set(k,o)}
 const L=[...B.values()].map(o=>({r:o.r/o.n,g:o.g/o.n,b:o.b/o.n,w:o.n*(.35+o.s/o.n)})).sort((a,b)=>b.w-a.w),P=[];
 for(const x of L){if(P.every(p=>Math.abs(p.r-x.r)+Math.abs(p.g-x.g)+Math.abs(p.b-x.b)>90))P.push(x);if(P.length===3)break}while(P.length<3)P.push(P[0]||{r:240,g:200,b:220});
 const lum=P.reduce((a,p)=>a+(.3*p.r+.59*p.g+.11*p.b),0)/3,res={P,lum};igPalC.set(key,res);return res}
const igMix=(p,t,k)=>`rgb(${Math.round(p.r+(t-p.r)*k)},${Math.round(p.g+(t-p.g)*k)},${Math.round(p.b+(t-p.b)*k)})`;
let igNoise=null;function igGrain(){if(igNoise)return igNoise;const c=document.createElement('canvas');c.width=c.height=220;const g=c.getContext('2d'),d=g.createImageData(220,220);
 for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26}g.putImageData(d,0,0);return igNoise=c}
function igPick(n){igFontsLoad();const o={f:'story',st:n.img?'auto':'grain',t:n.t||'',date:true,font:IGFD[n.font]||'classic'};
 sheet(`<div class="igh"><h3>Image</h3><div class="igf" id="igF"><button data-f="story" class="on">Story</button><button data-f="post">Post</button></div></div>
 <div class="igv"><canvas id="igC"></canvas></div>
 <div class="igst" id="igS">${IGS.filter(x=>(x[0]!=='photo'&&x[0]!=='auto')||n.img).map(([k,l])=>`<button data-s="${k}" class="${k===o.st?'on':''}" aria-label="${l}"><i class="igs-${k}"></i><span>${l}</span></button>`).join('')}</div>
 <div class="igfo" id="igFo">${IGF.map(([k,l,fam,w])=>`<button data-o="${k}" class="${k===o.font?'on':''}" style="font-family:${fam.replace(/"/g,'&quot;')};font-weight:${w}" aria-label="${l}">${k==='forte'?'AA':'Aa'}<small>${l}</small></button>`).join('')}</div>
 <textarea id="igT" rows="2" maxlength="400" placeholder="Ton texte">${esc(o.t)}</textarea>
 <div class="srow ssr"><span>Afficher la date</span><button class="sw3 on" id="igD" role="switch" aria-checked="true" aria-label="Afficher la date"><i></i></button></div>
 <p class="hint igtip">Partager ouvre Instagram, Messages ou Enregistrer l’image.</p><div class="acts"><button class="btn" id="igX">Fermer</button><button class="btn pri" id="igGo">Partager</button></div>`,sh=>{
  const C=sh.querySelector('#igC');let tm=0,busy=false,again=false;
  const draw=async()=>{if(busy){again=true;return}busy=true;try{await igDraw(C,{...n,t:o.t},o,.32)}catch(e){}busy=false;if(again){again=false;draw()}};
  const later=()=>{clearTimeout(tm);tm=setTimeout(draw,120)};
  sh.querySelector('#igF').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;o.f=b.dataset.f;sh.querySelectorAll('#igF button').forEach(x=>x.classList.toggle('on',x===b));draw()};
  sh.querySelector('#igS').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;o.st=b.dataset.s;sh.querySelectorAll('#igS button').forEach(x=>x.classList.toggle('on',x===b));draw()};
  sh.querySelector('#igFo').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;o.font=b.dataset.o;sh.querySelectorAll('#igFo button').forEach(x=>x.classList.toggle('on',x===b));draw();setTimeout(draw,700)};
  sh.querySelector('#igT').oninput=e=>{o.t=e.target.value;later()};
  const D=sh.querySelector('#igD');D.onclick=()=>{o.date=!o.date;D.classList.toggle('on',o.date);D.setAttribute('aria-checked',o.date);draw()};
  const go=async(share,b)=>{b.disabled=true;try{await igShare({...n,t:o.t},o,share)}catch(e){toast('Image impossible pour le moment')}b.disabled=false};
  sh.querySelector('#igGo').onclick=e=>go(true,e.currentTarget);sh.querySelector('#igX').onclick=close;
  if(n.img){const im=new Image();im.onload=()=>{try{const {P}=igPal(im,n.img),i=sh.querySelector('.igs-auto'),ph=sh.querySelector('.igs-photo');if(ph)ph.style.background=`linear-gradient(#0000 45%,#0008),center/cover url("${n.img}")`;if(i)i.style.background=`radial-gradient(circle at 25% 20%,${igMix(P[0],255,.35)},transparent 65%),radial-gradient(circle at 80% 85%,${igMix(P[1],255,.3)},transparent 65%),${igMix(P[2],255,.55)}`}catch(e){}};im.src=n.img}
  draw()})}
async function igDraw(c,n,o,k){const f=o.f,W=1080,H=f==='story'?1920:1350;c.width=Math.round(W*k);c.height=Math.round(H*k);const g=c.getContext('2d');g.setTransform(k,0,0,k,0,0);
 let st=o.st;const col=n.col||'';
 let img=null;if(n.img){img=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=n.img})}
 if(st==='auto'&&!img)st='grain';const pal=img?igPal(img,n.img):null,dark=st==='nuit'||st==='photo';
 const tr0=cl=>cl.startsWith('rgb(')?cl.replace('rgb(','rgba(').replace(')',',0)'):cl.startsWith('rgba(')?cl.replace(/,[^,]*\)$/,',0)'):cl.slice(0,7)+'00';
 const blob=(x,y,r,cl)=>{const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,cl);rg.addColorStop(1,tr0(cl));g.fillStyle=rg;g.fillRect(0,0,W,H)};
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 // fond
 if(st==='photo'&&img){const s=Math.max(W/img.width,H/img.height);g.drawImage(img,(W-img.width*s)/2,(H-img.height*s)/2,img.width*s,img.height*s);
  const gr=g.createLinearGradient(0,H*.35,0,H);gr.addColorStop(0,'#00000000');gr.addColorStop(1,'#000000c0');g.fillStyle=gr;g.fillRect(0,0,W,H)}
 else if(st==='nuit'){g.fillStyle='#17121f';g.fillRect(0,0,W,H);blob(W*.15,H*.1,W*.9,'#5b3f9a99');blob(W*.95,H*.75,W*.9,'#b04f8a77');blob(W*.4,H*1.05,W*.7,'#2f5aa066')}
 else if(st==='note'){g.fillStyle='#f7f3ec';g.fillRect(0,0,W,H)}
 else if(st==='auto'){const P=pal.P;g.fillStyle=igMix(P[0],255,.82);g.fillRect(0,0,W,H);
  blob(W*.05,H*.02,W*1.05,igMix(P[0],255,.35)+'');blob(W*1.05,H*.45,W*.95,igMix(P[1],255,.3));blob(W*.1,H*.95,W*1.1,igMix(P[2],255,.4));blob(W*.6,H*.25,W*.5,'rgba(255,255,255,0.55)')}
 else if(st==='sable'){g.fillStyle='#f3e7da';g.fillRect(0,0,W,H);blob(W*.1,H*.08,W*.9,'#f6d2b8cc');blob(W*.95,H*.7,W*.9,'#e9c9d6bb');blob(W*.4,H*1.05,W*.8,'#fff4e6dd')}
 else{g.fillStyle=col||'#fbeff3';g.fillRect(0,0,W,H);blob(W*.1,H*.05,W*.85,col?'#ffffff99':'#ffc2d4cc');blob(W*.95,H*.55,W*.8,'#c9bfffaa');blob(W*.3,H*1.02,W*.8,'#bfe6ffaa')}
 const pad=f==='story'?110:96,cw=W-pad*2;
 const FO=IGF.find(x=>x[0]===(o.font||IGFD[n.font]||'classic'))||IGF[0],fk=FO[0],fam=FO[2],bold=FO[3]+' ';
 let t=(n.t||'').trim();if(fk==='forte')t=t.toUpperCase();
 const wrap=(size,w)=>{g.font=bold+size+'px '+fam;const L=[];for(const para of t.split('\n')){let line='';for(const x of para.split(' ')){const tr=line?line+' '+x:x;if(g.measureText(tr).width>w&&line){L.push(line);line=x}else line=tr}L.push(line)}return L.filter((l,i,a)=>l||a.length>1)};
 try{await Promise.race([document.fonts.load(bold+'60px '+fam),new Promise(r=>setTimeout(r,1500))])}catch(e){}
 const d=pd(n.day||dkey(new Date())),dl=(n.kind==='week'?'Semaine du '+d.getDate()+' '+MN[d.getMonth()]:cap(DN[wd(d)])+' '+d.getDate()+' '+MN[d.getMonth()]),dtx=(n.emo?n.emo+'  ':'')+(typeof tr1==='function'?tr1(dl):dl);
 const ink=dark?'#ffffff':st==='auto'?igMix(pal.P[0],18,.86):st==='sable'?'#3a2a22':'#2b2232',mut=dark?'#ffffffb0':st==='auto'?igMix(pal.P[0],60,.6):st==='sable'?'#8d7566':'#857a88';
 if(st==='note'){ // capture d’écran d’une note
  g.font='600 34px "SF Pro Text",system-ui,sans-serif';g.fillStyle='#b48a3c';g.textBaseline='top';g.fillText('‹ Notes',pad-30,f==='story'?150:80);
  let y=f==='story'?260:180;if(o.date){g.font='600 32px "SF Pro Text",system-ui,sans-serif';g.fillStyle='#9a9087';g.fillText(dtx,pad-30,y);y+=70}
  let fs=fk==='manus'?88:fk==='machine'?52:64,L=wrap(fs,cw+60);const room=H-y-(img?H*.32:0)-200;while(L.length*fs*1.28>room&&fs>32){fs-=4;L=wrap(fs,cw+60)}
  g.fillStyle='#1d1a17';g.font=bold+fs+'px '+fam;L.forEach((l,i)=>g.fillText(l,pad-30,y+i*fs*1.28));y+=L.length*fs*1.28+50;
  if(img){const ih=Math.min(H-y-170,(cw+60)*img.height/img.width),iw=ih*img.width/img.height;g.save();rr(pad-30,y,iw,ih,28);g.clip();g.drawImage(img,pad-30,y,iw,ih);g.restore()}
 }else{
  const showImg=img&&st!=='photo',imgH=showImg?Math.min(H*.4,cw*img.height/img.width):0;
  let fs=fk==='manus'?104:fk==='machine'?62:78,L=wrap(fs,cw);const room=H*(f==='story'?.5:.42)-(showImg?H*.08:0);while(L.length*fs*1.25>room&&fs>34){fs-=4;L=wrap(fs,cw)}
  const th=t?L.length*fs*1.25:0,gap=showImg&&t?70:0,dh=o.date?90:0,total=imgH+gap+th+dh;
  let y=st==='photo'?H-(f==='story'?300:170)-th-dh:(H-total)/2;
  if(showImg){const iw=cw,ih=imgH;g.save();g.shadowColor=pal&&!dark?igMix(pal.P[0],0,.45).replace('rgb(','rgba(').replace(')',',0.45)'):'#00000066';g.shadowBlur=90;g.shadowOffsetY=34;rr(pad-6,y-6,iw+12,ih+12,52);g.fillStyle=dark?'#ffffff22':'#ffffffd9';g.fill();g.restore();
   g.save();rr(pad,y,iw,ih,46);g.clip();const s=Math.max(iw/img.width,ih/img.height);g.drawImage(img,pad+(iw-img.width*s)/2,y+(ih-img.height*s)/2,img.width*s,img.height*s);g.restore();y+=ih+gap}
  g.textBaseline='top';g.textAlign=st==='photo'?'left':'center';const x=st==='photo'?pad:W/2;
  if(st==='photo'){g.shadowColor='#0008';g.shadowBlur=24}
  if(fk==='neon'){const gl=pal?igMix(pal.P[0],255,-.1):'#ff5fa2';g.shadowColor=dark?'#ff7ac0':gl;g.shadowBlur=34;g.fillStyle=dark?'#fff':'#ffffff';g.font=bold+fs+'px '+fam;for(let k2=0;k2<2;k2++)L.forEach((l,i)=>g.fillText(l,x,y+i*fs*1.25));g.shadowBlur=0;if(!dark){g.lineWidth=3;g.strokeStyle=gl;L.forEach((l,i)=>g.strokeText(l,x,y+i*fs*1.25))}}
  else{g.fillStyle=ink;g.font=bold+fs+'px '+fam;L.forEach((l,i)=>g.fillText(l,x,y+i*fs*1.25))}g.shadowBlur=0;y+=th;
  if(o.date){g.font='700 38px "SF Pro Rounded",ui-rounded,system-ui,sans-serif';g.fillStyle=mut;g.fillText(dtx,x,y+40)}
 }
 // grain sur tout
 g.save();g.globalCompositeOperation=dark?'screen':'multiply';g.globalAlpha=dark?.5:.9;g.fillStyle=g.createPattern(igGrain(),'repeat');g.fillRect(0,0,W,H);g.restore();
 g.textAlign='center';g.textBaseline='alphabetic';g.font='800 34px "SF Pro Rounded",ui-rounded,system-ui,sans-serif';g.fillStyle=dark?'#ffffff99':'#2b223277';g.fillText('Plume 🪶',W/2,H-(f==='story'?120:64));
 return c}
async function igMake(n,f,o){const c=document.createElement('canvas');await igDraw(c,n,o||{f,st:n.img?'photo':'grain',date:true},1);return new Promise(r=>c.toBlob(r,'image/png'))}
async function igShare(n,o,share=true){if(typeof o==='string')o={f:o,st:n.img?'photo':'grain',date:true};const b=await igMake(n,o.f,o);const file=new File([b],'plume-'+(n.day||'phrase')+'-'+o.f+'.png',{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=file.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Image enregistrée, ajoute‑la dans Instagram')}
function wShare(n){if(!wOK()){toast('Le Fil est sur plume-note.web.app');return}wClose();wCompose(null,{t:n.t,img:n.img,emo:n.emo,font:n.font,col:n.col})}

function wvOpen(i){wvI=i;let v=$('wv');if(!v){v=document.createElement('div');v.id='wv';v.className='wv';v.innerHTML='<div class="wvbg"></div><button class="ib wvx" aria-label="Fermer">✕</button><div class="wvstage"></div><div class="wvnav"><button class="ib wvp" aria-label="Précédente">‹</button><span class="wvc"></span><button class="ib wvn" aria-label="Suivante">›</button></div><div class="wvsh"><button class="btn" data-sh="fil">Partager dans le Fil</button><button class="btn" data-sh="ig">Image Instagram</button></div>';document.body.appendChild(v);
  v.querySelector('.wvbg').onclick=wvClose;v.querySelector('.wvx').onclick=wvClose;v.querySelector('.wvp').onclick=()=>wvGo(-1);v.querySelector('.wvn').onclick=()=>wvGo(1);v.querySelector('.wvsh').onclick=e=>{const b=e.target.closest('[data-sh]'),n=wvL[wvI];if(!b||!n)return;if(b.dataset.sh==='ig'){wvClose();igPick(n)}else wShare(n)};
  v.addEventListener('touchmove',e=>{const c=e.target.closest('.wvcard');if(!c||c.scrollHeight<=c.clientHeight+1)e.preventDefault()},{passive:false});
  let x0=null,y0=0;v.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});v.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))wvGo(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5)wvClose()},{passive:true});
  addEventListener('keydown',e=>{if(!$('wv')||!$('wv').classList.contains('on'))return;if(e.key==='ArrowRight')wvGo(1);else if(e.key==='ArrowLeft')wvGo(-1);else if(e.key==='Escape')wvClose()})}
 if(!document.documentElement.classList.contains('wv-lock')){wvY=scrollY;document.body.style.top=-wvY+'px';document.documentElement.classList.add('wv-lock')}v.classList.add('on');wvShow(0)}
function wvShow(d){const v=$('wv'),n=wvL[wvI];if(!v||!n)return;const st0=v.querySelector('.wvstage');const dd=pd(n.day);
 const c=document.createElement('article');c.className='wvcard'+(n.col?' hc':'')+(d>0?' from-r':d<0?' from-l':' pop');if(n.col)c.style.background=n.col;
 c.innerHTML=`${n.img?`<img alt="" src="${n.img}">`:''}<p style="${fontCss(n.font)}"></p><footer>${n.emo?`<i>${n.emo}</i>`:''}<small>${n.kind==='week'?'Phrase de la semaine du '+dd.getDate()+' '+MN[dd.getMonth()]:cap(DN[wd(dd)])+' '+dd.getDate()+' '+MN[dd.getMonth()]+' '+dd.getFullYear()}</small></footer>`;c.querySelector('p').textContent=n.t||'';
 st0.querySelectorAll('.wvcard.gone').forEach(o=>o.remove());st0.querySelectorAll('.wvcard').forEach(old=>{old.classList.add('gone',d>0?'to-l':d<0?'to-r':'fade');setTimeout(()=>old.remove(),340)});st0.appendChild(c);c.scrollTop=0;
 v.querySelector('.wvc').textContent=(wvI+1)+' / '+wvL.length;v.querySelector('.wvp').disabled=wvI<=0;v.querySelector('.wvn').disabled=wvI>=wvL.length-1}
function wvGo(d){const j=wvI+d;if(j<0||j>=wvL.length)return;wvI=j;wvShow(d)}
let wvY=0;
function wClose(){wvClose()}
function wvClose(){const v=$('wv');if(!v)return;v.classList.remove('on');if(document.documentElement.classList.contains('wv-lock')){document.documentElement.classList.remove('wv-lock');document.body.style.top='';scrollTo({top:wvY,behavior:'instant'})}}
function books(){try{setTimeout(wall,0)}catch(e){}const N=st.notes.slice().sort((a,b)=>b.at-a.at),G=new Map();
 for(const n of N){const d=pd(n.day),k=cMode==='w'?dkey(mon(d)):n.day.slice(0,7);if(!G.has(k))G.set(k,[]);G.get(k).push(n)}
 const thisK=cMode==='w'?dkey(mon(new Date())):dkey(new Date()).slice(0,7);if(!G.has(thisK))G.set(thisK,[]);
 const keys=[...G.keys()].sort().reverse();
 const title=k=>{if(cMode==='m'){const[y,m]=k.split('-');return cap(MN[+m-1])+(+y!==new Date().getFullYear()?' '+y:'')}const d=pd(k),e=addD(d,6);return 'Semaine du '+d.getDate()+(d.getMonth()!==e.getMonth()?' '+MS[d.getMonth()]:'')+' au '+e.getDate()+' '+MS[e.getMonth()]};
 const one=n=>`<article class="nt${n.kind==='week'?' wk':''}${n.col?' hasc':''}" data-n="${n.id}"${n.col?` style="--nc:${n.col}"`:''}><div class="nm">${n.emo?`<span class="ne">${n.emo}</span>`:'<span class="nd"></span>'}</div><div class="nb${n.col?' hc':''}"><small>${n.kind==='week'?'Phrase de la semaine':cap(DN[wd(pd(n.day))])+' '+pd(n.day).getDate()+(cMode==='m'?'':'')}</small><p style="${fontCss(n.font)}"></p>${n.img?`<img alt="" src="${n.img}" loading="lazy">`:''}</div><button class="ib nx" data-x="${n.id}" aria-label="Supprimer cette phrase">✕</button></article>`;
 $('books').innerHTML=`<div class="btrack" id="btrack">${keys.map(k=>{const L=G.get(k),W=L.filter(n=>n.kind==='week'),D=L.filter(n=>n.kind!=='week');
  return `<div class="book" data-k="${k}"><div class="bring"></div><header><b>${title(k)}</b><small>${L.length?L.length+' phrase'+(L.length>1?'s':''):'Page blanche'}</small></header>${W.map(one).join('')}${D.map(one).join('')||(W.length?'':'<p class="bempty">Écris ta première phrase, elle viendra se ranger ici.</p>')}</div>`}).join('')}</div>${keys.length>1?`<div class="bnav"><button class="ib" data-d="-1" aria-label="Carnet plus récent">‹</button><span id="bpos">1 / ${keys.length}</span><button class="ib" data-d="1" aria-label="Carnet plus ancien">›</button></div>`:''}`;
 const all=N;$('books').querySelectorAll('.nt').forEach(a=>{const n=all.find(x=>x.id===a.dataset.n);a.querySelector('p').textContent=n.t});
 const tr=$('btrack');tr.onscroll=()=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);const p=$('bpos');if(p)p.textContent=(i+1)+' / '+keys.length}}
(function(){const $$=$;
 $$('cType').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;cDraft.k=b.dataset.k;carnet()};
 $$('cMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;cMode=b.dataset.m;carnet()};
 $$('cFont').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;cDraft.font=b.dataset.f;const y=scrollY,t=$$('cTx');$$('cFont').querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));const h=t.style.height;t.setAttribute('style',fontCss(cDraft.font));if(h)t.style.height=h;applyCol();scrollTo(0,y);requestAnimationFrame(()=>scrollTo(0,y))};
 $$('cFont').addEventListener('pointerdown',e=>{if(e.target.closest('[data-f]')&&document.activeElement===$$('cTx'))e.preventDefault()});
 $$('cColB').addEventListener('pointerdown',e=>{if(document.activeElement===$$('cTx'))e.preventDefault()});
 $$('cCols').addEventListener('pointerdown',e=>{if(document.activeElement===$$('cTx'))e.preventDefault()});
 $$('cColB').onclick=()=>{const p=$$('cCols');p.hidden=!p.hidden;if(!p.hidden){p.innerHTML=NCOLS.map(c=>`<button data-c="${c}" class="${(cDraft.col||'')===c?'on':''}${c?'':' none'}" style="${c?'background:'+c:''}" aria-label="${c?'Couleur':'Sans couleur'}"></button>`).join('')}};
 $$('cCols').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cDraft.col=b.dataset.c;$$('cCols').hidden=true;applyCol()};
 $$('cEmo').onclick=()=>{const p=$$('cEmos');p.hidden=!p.hidden;if(!p.hidden)p.innerHTML=(cDraft.emo?'<button data-e="" class="none">Aucun</button>':'')+EMOS.map(x=>`<button data-e="${x}">${x}</button>`).join('')};
 $$('cEmos').onclick=e=>{const b=e.target.closest('[data-e]');if(!b)return;cDraft.emo=b.dataset.e;$$('cEmos').hidden=true;carnet();$$('cTx').focus()};
 $$('cTx').addEventListener('input',e=>{if(MOB())return;const t=e.target,y=window.scrollY,h=t.offsetHeight;t.style.minHeight=h+'px';t.style.height='auto';const n=Math.min(160,t.scrollHeight);t.style.minHeight='';t.style.height=Math.max(n,0)+'px';if(Math.abs(window.scrollY-y)>1)window.scrollTo(0,y)});
 $$('cTx').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$$('cAdd').click()}});
 $$('cPic').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{cDraft.img=await shrink(f,720);const pv=$$('cPrev');pv.querySelector('img').src=cDraft.img;pv.hidden=false}catch(x){toast('Image illisible')}e.target.value=''};
 $$('cPicX').onclick=()=>{cDraft.img='';$$('cPrev').hidden=true};
 $$('cAdd').onclick=()=>{const t=$$('cTx').value.trim();if(!t&&!cDraft.img){$$('cTx').focus();return}snap();noteMig();const now=new Date();
  st.notes.push({id:uid(),kind:cDraft.k,day:cDraft.k==='week'?dkey(mon(now)):dkey(now),at:Date.now(),t,emo:cDraft.emo,font:cDraft.font,img:cDraft.img,col:cDraft.col||''});
  save();$$('cTx').value='';$$('cTx').style.height='';cDraft.img='';cDraft.emo='';cDraft.col='';$$('cCols').hidden=true;$$('cPrev').hidden=true;$$('cEmos').hidden=true;carnet();try{chime('bulle')}catch(e){}
  const tr=$$('btrack');tr&&tr.scrollTo({left:0,behavior:'smooth'});const a=document.querySelector('.book .nt');a&&a.classList.add('flash');toast(cDraft.k==='week'?'Phrase de la semaine rangée dans ton carnet':'Rangée dans ton carnet','',true)};
 $$('books').onclick=e=>{const x=e.target.closest('[data-x]');if(x){if(!x.classList.contains('sure')){x.classList.add('sure');x.textContent='Supprimer ?';setTimeout(()=>{x.classList.remove('sure');x.textContent='✕'},2600);return}snap();st.notes=st.notes.filter(n=>n.id!==x.dataset.x);save();books();toast('Phrase supprimée','',true);return}
  const d=e.target.closest('[data-d]');if(d){const tr=$$('btrack');tr.scrollBy({left:tr.clientWidth*+d.dataset.d,behavior:'smooth'});return}
  const im=e.target.closest('.nb img');if(im)sheet(`<img src="${im.src}" alt="" style="width:100%;border-radius:18px;display:block"><div class="acts"><button class="btn pri" id="imOk">Fermer</button></div>`,sh=>sh.querySelector('#imOk').onclick=close)};
})();
/* une nuit précise : coucher le soir k, réveil le lendemain */
function sleepNight(k){const d=pd(k),n=addD(d,1),kn=dkey(n);let b=bedOf(d),w=wakeOf(n);const rb=st.sleep.bed,rw=wakeReg(n);
 const tn=k===dkey(nightDay()),ttl=tn?'Cette nuit, autre chose ?':'La nuit du '+DN[wd(d)]+' au '+DN[wd(n)]+', autre chose ?',sub='Coucher plus tard, réveil plus tôt ou plus tard, seulement pour '+(tn?'cette nuit':'cette nuit‑là')+'. Ton agenda suit tout seul, et à 4h du matin tes heures habituelles reviennent.';
 sheet(`<div class="nimg"></div><h3>${ttl}</h3><p class="hint" style="margin:-4px 0 6px">${sub}</p><div id="snD"></div>
  <div class="acts"><button class="btn l" id="slR" style="${b===rb&&w===rw?'visibility:hidden':''}">Comme d’habitude</button><button class="btn pri" id="slOk">OK</button></div>`,sh=>{
  const vis=()=>sh.querySelector('#slR').style.visibility=b===rb&&w===rw?'hidden':'';const dd=dial(sh.querySelector('#snD'),{bed:b,wake:w,onInput:(nb,nw)=>{b=nb;w=nw;vis()},onChange:(nb,nw)=>{b=nb;w=nw;vis()}});
  sh.querySelector('#slR').onclick=()=>{b=rb;w=rw;dd.set(b,w);vis()};
  sh.querySelector('#slOk').onclick=()=>{const t0=JSON.stringify([st.sl[k],st.sl[kn]]);snap();slSet(k,'b',b);slSet(kn,'w',w);save();close();render();
   if(JSON.stringify([st.sl[k],st.sl[kn]])!==t0)toast('Réveil à '+fm(w)+' '+(kn===dkey(addD(new Date(),1))?'demain':DN[wd(n)])+', '+fd(slDur(b,w))+' de sommeil','',true)}})}
function slSet(k,f,v){const o=st.sl[k]||(st.sl[k]={});const reg=f==='w'?wakeReg(pd(k)):st.sleep.bed;if(v===reg)delete o[f];else o[f]=v;if(o.w==null&&o.b==null)delete st.sl[k]}
document.addEventListener('click',e=>{const s=e.target.closest('.night span[data-sl]');if(s){e.stopPropagation();sleepNight(s.dataset.sl)}},true);
let sdrag=null;
document.addEventListener('pointerdown',e=>{if(e.target.closest('.night span[data-sl]')){e.stopPropagation();return}const h=e.target.closest('.night .hd');if(!h)return;e.preventDefault();e.stopPropagation();const k=h.dataset.sk,f=h.dataset.sw,d=pd(k);sdrag={k,f,y:e.clientY,v0:f==='w'?wakeOf(d):bedOf(d),v:null,band:h.parentNode};sdrag.band.classList.add('drag');snap()},true);
addEventListener('pointermove',e=>{if(!sdrag)return;const H=hp();let v=sdrag.v0+Math.round((e.clientY-sdrag.y)/H*60/15)*15;v=sdrag.f==='w'?Math.max(START*60+15,clampW(v)):Math.min(END*60-15,clampB(v));if(v===sdrag.v)return;sdrag.v=v;const z=sdrag.band;
 if(sdrag.f==='w'){z.style.height=(v-START*60)/60*H+'px';z.querySelector('span').textContent='Réveil '+fm(v)}else{z.style.top=(v-START*60)/60*H+'px';z.style.height=(END*60-v)/60*H+'px';z.querySelector('span').textContent='Coucher '+fm(v)}});
addEventListener('pointerup',()=>{if(!sdrag)return;const d=sdrag;sdrag=null;d.band.classList.remove('drag');if(d.v==null||d.v===d.v0){UNDO.pop?.();return}slSet(d.k,d.f,d.v);save();render();toast((d.f==='w'?'Réveil':'Coucher')+' à '+fm(d.v)+' '+(d.k===dkey(new Date())?'aujourd’hui':DN[wd(pd(d.k))]),'',true)});
function sheet(html,fn){clearTimeout(close.t);$('dlg').classList.remove('closing');if(!$('dlg').classList.contains('open'))sheet.y=scrollY;const W=$('sheet');W.classList.remove('setw','wide');delete W.dataset.sec;W.scrollTop=0;W.innerHTML=html;$('dlg').classList.add('open');fn&&fn($('sheet'))}
const close=()=>{dpClose();if(window.wMicStop)wMicStop();if(ED)edDrop();const D=$('dlg'),fin=()=>{D.classList.remove('open','closing');$('sheet').classList.remove('wide');if(isFeed()&&sheet.y!=null&&Math.abs(scrollY-sheet.y)>2)scrollTo({top:sheet.y,behavior:'instant'})};
 clearTimeout(close.t);if(isFeed()&&D.classList.contains('open')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){D.classList.add('closing');close.t=setTimeout(fin,200)}else fin()};
/* sur le Fil, la page derrière une fenêtre ne bouge pas */
$('dlg').addEventListener('touchmove',e=>{if(!isFeed())return;let n=e.target;if(n.closest&&n.closest('input,textarea,select,canvas'))return;
 for(;n&&n!==e.currentTarget;n=n.parentElement){if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY))return}e.preventDefault()},{passive:false});
$('dlg').addEventListener('wheel',e=>{if(isFeed()&&!e.target.closest('.sheet'))e.preventDefault()},{passive:false});
$('dlg').addEventListener('pointerdown',e=>{if(e.target.id==='dlg')close()});
const UNDO=[],REDO=[];const cap_=()=>JSON.stringify({ev:st.ev,posts:st.posts,gains:st.gains||[],cats:st.cats,sl:st.sl,sleep:st.sleep,hab:st.hab,goals:st.goals,notes:st.notes,journal:st.journal,shop:st.shop});
function snap(){UNDO.push(cap_());if(UNDO.length>60)UNDO.shift();REDO.length=0;histUI()}
function histUI(){const u=$('hUndo'),r=$('hRedo');if(u)u.disabled=!UNDO.length;if(r)r.disabled=!REDO.length}
function undo(){const j=UNDO.pop();if(!j){toast('Rien à annuler');return}REDO.push(cap_());Object.assign(st,JSON.parse(j));save();render();toast('Retour en arrière')}
function redo(){const j=REDO.pop();if(!j){toast('Rien à refaire');return}UNDO.push(cap_());Object.assign(st,JSON.parse(j));save();render();toast('Rétabli')}
let tT;function toast(t,ico='',canUndo){$('toast').innerHTML='<span class="tt">'+ico+esc(t)+'</span>'+(canUndo?'<button class="tu" id="tUndo">Annuler</button>':'');if(canUndo)$('tUndo').onclick=()=>{$('toast').classList.remove('show');undo()};$('toast').classList.add('show');clearTimeout(tT);tT=setTimeout(()=>$('toast').classList.remove('show'),canUndo?5000:3200)}

/* lien : petit formulaire réutilisable */
function linkForm(l,onOk,title){sheet(`<h3>${title}</h3><div class="f"><label for="lU">Adresse</label><input type="url" id="lU" value="${esc(l.u||'')}" placeholder="https://"></div><div class="f"><label for="lT">Nom</label><input type="text" id="lT" maxlength="50" value="${esc(l.t||'')}" placeholder="Sinon, le nom du site"></div><div class="f"><label for="lD">Description</label><textarea id="lD" placeholder="Pourquoi ce lien">${esc(l.d||'')}</textarea></div><div class="acts"><button class="btn" id="lNo">Annuler</button><button class="btn pri" id="lOk">OK</button></div>`,sh=>{
 sh.querySelector('#lNo').onclick=()=>onOk(null);sh.querySelector('#lOk').onclick=()=>{let u=$('lU').value.trim();if(!u){$('lU').focus();return}u='https://'+u.replace(/^https?:\/\//,'');onOk({id:l.id||uid(),u,t:$('lT').value.trim(),d:$('lD').value.trim()})}})}

const remsOf=x=>x?(Array.isArray(x.rems)?x.rems.filter(n=>n>0):(x.rem?[x.rem]:[])):[];
const remLab=n=>n>=1440&&n%1440===0?(n===1440?'La veille':n/1440+' jours avant'):n>=60&&n%60===0?n/60+' h avant':n>=60?Math.floor(n/60)+' h '+(n%60)+' avant':n+' min avant';
const REMS=[5,10,15,30,60,120,180,1440];
function remHTML(sel){const all=[...new Set([...REMS,...sel])].sort((a,b)=>a-b);return `<div class="rmc" id="eRc"><button type="button" data-r="0" class="${sel.length?'':'on'}">Aucun</button>${all.map(n=>`<button type="button" data-r="${n}" class="${sel.includes(n)?'on':''}">${remLab(n).replace(' avant','')}</button>`).join('')}<button type="button" data-r="x" class="rmx">+ Autre</button></div><div class="rmadd" id="eRa" hidden><input type="number" id="eRx" min="1" max="999" inputmode="numeric" placeholder="45"><select id="eRu"><option value="1">min</option><option value="60">h</option><option value="1440">jours</option></select><button type="button" class="btn" id="eRok">Ajouter</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('#eRc [data-r]');if(b){const c=b.parentNode;if(b.dataset.r==='0'){c.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('on',x===b))}else if(b.dataset.r==='x'){const a=$('eRa');a.hidden=!a.hidden;if(!a.hidden)$('eRx').focus()}else{b.classList.toggle('on');const any=c.querySelector('[data-r].on:not([data-r="0"])');c.querySelector('[data-r="0"]').classList.toggle('on',!any)}return}
 if(e.target.closest('#eRok')){const v=Math.round(+$('eRx').value*+$('eRu').value);if(!(v>0)){$('eRx').focus();return}const c=$('eRc');let ex=c.querySelector(`[data-r="${v}"]`);if(!ex){ex=document.createElement('button');ex.type='button';ex.dataset.r=v;ex.textContent=remLab(v).replace(' avant','');const nx=[...c.querySelectorAll('[data-r]')].find(x=>+x.dataset.r>v||x.dataset.r==='x');c.insertBefore(ex,nx)}ex.classList.add('on');c.querySelector('[data-r="0"]').classList.remove('on');$('eRx').value='';$('eRa').hidden=true}});
const remsUI=()=>{const c=$('eRc');return c?[...c.querySelectorAll('[data-r].on')].map(b=>+b.dataset.r).filter(n=>n>0).sort((a,b)=>b-a):null};
/* réglages d’un moment en menus repliés : groupe et couleur, rappels, répétition */
const FOLD=new Set();
function foldSum(f,id){const s=f.querySelector(':scope>.foldh .fs');if(!s)return;let t='';
 if(id==='cp'){const b=f.querySelector('#cp .on');t=b?b.innerHTML:''}
 else if(id==='eRc'){t=[...f.querySelectorAll('#eRc .on')].map(x=>esc(x.textContent)).join(', ')||'Aucun'}
 else{const b=f.querySelector('#eP .on');t=b?esc(b.textContent):'Jamais'}s.innerHTML=t}
function foldUI(sh){[['cp','Groupe'],['eRc','Rappel'],['eP','Répéter']].forEach(([id,lab])=>{const t=sh.querySelector('#'+id);if(!t)return;const f=t.closest('.f')||t.parentElement;
 if(f.classList.contains('fold')){foldSum(f,id);return}
 f.classList.add('fold');f.dataset.fid=id;f.classList.toggle('open',FOLD.has(id));
 const h=document.createElement('button');h.type='button';h.className='foldh';h.innerHTML=`<span class="fl">${lab}</span><span class="fs"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;f.prepend(h);
 h.onclick=()=>{const o=!f.classList.contains('open');f.classList.toggle('open',o);o?FOLD.add(id):FOLD.delete(id)};
 f.addEventListener('click',e=>{if(e.target.closest('.foldh'))return;const pick=id==='cp'?e.target.closest('#cp [data-c]'):id==='eP'?e.target.closest('#eP [data-v]'):null;
  setTimeout(()=>{const cf=document.querySelector(`.fold[data-fid="${id}"]`)||f;
   if(pick&&!(id==='cp'&&pick.dataset.c==='_free')){FOLD.delete(id);cf.classList.remove('open')}foldSum(cf,id)},0)});
 foldSum(f,id)})}
/* si l’iPhone recharge Plume pendant qu’on modifie un moment, on rouvre la fenêtre là où on en était */
let ED=null;const EDK='plume-edraft';
function edSave(){try{if(!ED||!$('eT')||!$('dlg').classList.contains('open'))return;const v={};['eT','eL','eD','eS','eE','eN'].forEach(i=>{const x=$(i);if(x)v[i]=x.value});
 const c=document.querySelector('#cp .on');localStorage.setItem(EDK,JSON.stringify({o:ED.o,isNew:ED.isNew,v,c:c&&c.dataset.c,at:Date.now()}))}catch(e){}}
function edDrop(){ED=null;try{localStorage.removeItem(EDK)}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)edSave()});addEventListener('pagehide',edSave);
document.addEventListener('input',e=>{if(ED&&e.target.closest&&e.target.closest('#sheet'))edSave()},true);
function edRestore(){let d=null;try{d=JSON.parse(localStorage.getItem(EDK)||'null')}catch(e){}if(!d||Date.now()-d.at>6*3600e3||!d.o){edDrop();return}
 if(d.o.id&&!st.ev.some(x=>x.id===d.o.id)){edDrop();return}
 editEv(d.o,d.isNew);setTimeout(()=>{if(d.c){const b=document.querySelector(`#cp [data-c="${CSS.escape(d.c)}"]`);if(b&&!b.classList.contains('on'))b.click()}
  setTimeout(()=>{for(const[i,val]of Object.entries(d.v||{})){const x=$(i);if(x&&x.value!==val){x.value=val;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))}}edSave()},80)},120)}
function editEv(o,isNew){ED={o:JSON.parse(JSON.stringify(o)),isNew};
 const base=st.ev.find(x=>x.id===o.id),rec=!isNew&&isRec(base);let cur=o.c==null?'_free':o.c,ecol=o.col||(base&&base.col)||'',links=[...(o.links||[])];let rep=o.rep&&o.rep.f?JSON.parse(JSON.stringify(o.rep)):null,more=[...((base&&base.more)||[])],exl=[...((base&&base.ex)||[])],mv=null;
 const draw=()=>{sheet(`<h3>${isNew?'Nouveau moment':'Ce moment'}</h3>
 <div class="f"><div class="cpick" id="cp"><button data-c="_free" class="${cur==='_free'?'on':''}"><span class="dot efree"></span>Éphémère</button>${st.cats.map(c=>`<button data-c="${c.id}" class="${c.id===cur?'on':''}"><span class="dot" style="background:${bg(c)}"></span>${esc(c.name)}</button>`).join('')}</div><div class="ecols" id="eCol"${cur==='_free'?'':' hidden'}>${['',...NCOLS.slice(1),'#d9e7c4','#f3c9a8'].map(c=>`<button data-k="${c}" class="${c===ecol?'on':''}${c?'':' none'}" style="${c?'background:'+c:''}" aria-label="${c?'Couleur':'Sans couleur'}"></button>`).join('')}</div><p class="hint" id="eFh"${cur==='_free'?'':' hidden'} style="margin:6px 0 0">Un moment à part, sans groupe.</p></div>
 <div class="f"><label for="eT">Titre</label><input type="text" id="eT" maxlength="50" value="${esc(o.t)}" placeholder="${esc(cat(cur).name)}"></div>
 <div class="f"><label for="eL">Lieu</label><div class="eloc"><input type="text" id="eL" maxlength="120" value="${esc(o.loc||'')}" placeholder="${esc(cat(cur).place||'Adresse ou lien Google Maps')}"><a class="btn igo" id="eGo" target="_blank" rel="noopener">${icPin}Itinéraire</a></div><a class="gmap" id="eGm" target="_blank" rel="noopener" hidden>🗺️ Voir le lieu sur Google Maps</a></div>
 <div class="f"><label for="eD">Date</label><input type="date" id="eD" value="${o.od||o.date}"></div>
 <div class="two"><div class="f"><label for="eS">Début</label><input type="time" id="eS" step="300" value="${toT(o.s)}"></div><div class="f"><label for="eE">Fin</label><input type="time" id="eE" step="300" value="${toT(o.e)}"></div></div>
 <div class="f"><label>Rappels <span class="hint">touche pour en choisir plusieurs</span></label>${remHTML(remsOf(o))}</div>
 <div class="rep" id="repBox"></div>
 <div class="f"><label for="eN">Description</label><textarea id="eN" placeholder="Ce que tu veux retenir">${esc(o.n)}</textarea></div>
 <div class="f"><label>Liens et vidéos</label><div class="elinks" id="el">${links.map(l=>lkHtml(l,true)).join('')}</div><button class="btn" id="eAddL" style="justify-self:start">+ Coller un lien</button></div>
 <div class="acts">${isNew?'':'<button class="btn danger l" id="eDel">Supprimer</button>'}<button class="btn" id="eNo">Annuler</button><button class="btn pri" id="eOk">Enregistrer</button></div>`,sh=>{
  const goUp=()=>{const a=($('eL').value.trim()||cat(cur).place||'').trim(),g=$('eGo'),gm=$('eGm');g.hidden=!a;gm.hidden=!a;if(a){g.href=mapUrl(a);gm.href=gmapUrl(a);gm.textContent=isMapLink(a)?'🗺️ Ouvrir '+mapName(a)+' dans Maps':'🗺️ Voir le lieu sur Google Maps'}};$('eL').addEventListener('input',goUp);goUp();
  sh.querySelector('#eCol').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;ecol=b.dataset.k;sh.querySelectorAll('#eCol button').forEach(x=>x.classList.toggle('on',x===b))};
  sh.querySelector('#cp').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cur=b.dataset.c;sh.querySelectorAll('#cp button').forEach(x=>x.classList.toggle('on',x===b));sh.querySelector('#eCol').hidden=cur!=='_free';sh.querySelector('#eFh').hidden=cur!=='_free';$('eT').placeholder=cat(cur).name;$('eL').placeholder=cat(cur).place||'Adresse, facultatif';goUp()};
  sh.querySelector('#el').onclick=e=>{const x=e.target.closest('[data-l]');if(x){e.preventDefault();links=links.filter(l=>l.id!==x.dataset.l);x.closest('.lk').remove()}};
  sh.querySelector('#eAddL').onclick=()=>{keep();linkForm({},l=>{if(l)links.push(l);draw()},'Coller un lien')};
  sh.querySelector('#eNo').onclick=close;
  const fo=sh.querySelector('#fo');if(fo)fo.onclick=ev=>{const b=ev.target.closest('[data-m]');if(!b)return;close();focusStart(o,b.dataset.m==='ev'?Math.max(5,o.e-o.s):+b.dataset.m)};
  repUI(sh);sh.querySelector('#eD').addEventListener('change',()=>repUI(sh));
  const apply=scope=>{const v=vals();snap();
   if(isNew)st.ev.push({id:uid(),...v});
   else if(!rec)Object.assign(base,v);
   else if(scope==='one'){base.ex=[...(base.ex||[]),o.od];st.ev.push({id:uid(),...v,rep:null,more:[],ex:[]})}
   else if(scope==='next'&&o.od>base.date){const prev=dkey(addD(pd(o.od),-1));const nr={...base,...v,id:uid(),date:v.date,ex:(base.ex||[]).filter(x=>x>=o.od)};base.rep={...base.rep,until:prev,count:0};st.ev.push(nr)}
   else{const keepStart=v.rep&&v.date===o.od;Object.assign(base,v,{date:keepStart?base.date:v.date})}
   const ov=overlaps(v.date,v.s,v.e,isNew?null:o.id);save();close();cal();side();space();toast(ov?'Attention, ça chevauche '+(ov[2].t||cat(ov[2].c).name):(isNew?'Moment ajouté':'C’est noté'))};
  sh.querySelector('#eOk').onclick=()=>rec?askScope('Enregistrer',apply):apply('all');
  if(!isNew)sh.querySelector('#eDel').onclick=()=>{const del=scope=>{snap();if(!rec)st.ev=st.ev.filter(x=>x.id!==o.id);else if(scope==='one')base.ex=[...(base.ex||[]),o.od];else if(scope==='next'&&o.od>base.date)base.rep={...base.rep,until:dkey(addD(pd(o.od),-1)),count:0};else st.ev=st.ev.filter(x=>x.id!==o.id);save();close();cal();side();space();toast('Moment supprimé','',true)};rec?askScope('Supprimer',del,true):del('all')}})};
 const askScope=(verb,fn,danger)=>{const box=document.createElement('div');box.className='scope';box.innerHTML=`<p class="lab" style="margin-bottom:8px">Ce moment se répète</p><div style="display:grid;gap:7px"><button class="btn${danger?' danger':''}" data-s="one">${verb} ce jour seulement</button><button class="btn${danger?' danger':''}" data-s="next">${verb} celui‑ci et les suivants</button><button class="btn${danger?' danger':''}" data-s="all">${verb} toute la série</button><button class="btn" data-s="">Annuler</button></div>`;
  const acts=$('sheet').querySelector('.acts');acts.replaceWith(box);box.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;if(!b.dataset.s){box.replaceWith(acts);return}fn(b.dataset.s)}};
 const repUI=sh=>{const box=sh.querySelector('#repBox'),date=sh.querySelector('#eD').value||o.od,d0=pd(date),w0=wd(d0);
  if(!mv)mv=new Date(d0.getFullYear(),d0.getMonth(),1);
  const tmp={date,rep,more,ex:exl},mode=rep?rep.f:'';const open=!!rep||more.length>0||exl.length>0||sh._calOpen;
  const first=mv,start=addD(first,-wd(first)),cells=[];for(let i=0;i<42;i++)cells.push(addD(start,i));
  const tk=dkey(new Date());
  box.innerHTML=`<div class="f"><label>Répéter</label><div class="themes" id="eP">${[['','Jamais'],['d','Chaque jour'],['w','Chaque semaine'],['m','Chaque mois']].map(([k,v])=>`<button data-v="${k}" class="${(k===''?!rep&&!open:mode===k||(k==='w'&&mode==='wd'))?'on':''}">${v}</button>`).join('')}${!rep?`<button data-o class="${open?'on':''}">Certains jours</button>`:''}</div></div>
  ${open?`<div class="mcal"><div class="mh"><button class="tb" data-n="-1" aria-label="Mois précédent">‹</button><b>${cap(MN[mv.getMonth()])} ${mv.getFullYear()}</b><button class="tb" data-n="1" aria-label="Mois suivant">›</button></div>
  <div class="mg">${DL.map((l,i)=>`<span class="ml${rep&&(rep.f==='w'||rep.f==='wd')&&(rep.f==='wd'?i<5:(rep.days&&rep.days.length?rep.days:[w0]).includes(i))?' on':''}" data-w="${i}">${l}</span>`).join('')}
  ${cells.map(c=>{const k=dkey(c),inM=c.getMonth()===mv.getMonth(),on=occurs(tmp,k),isS=k===date,isX=exl.includes(k);return `<button class="md${inM?'':' out'}${on?' on':''}${isS?' st':''}${isX?' x':''}${k===tk?' td':''}" data-k="${k}">${c.getDate()}</button>`}).join('')}</div></div>
  <p class="hint rsum">${esc(repText(rep,date,more))}${rep?'':'. Touche d’autres jours pour le poser aussi.'}${rep&&(rep.f==='w'||rep.f==='wd')?'. Touche les lettres pour choisir les jours.':''}</p>`:''}
  ${rep?`<div class="f" style="margin-top:8px"><label for="eU">Jusqu’au</label><input type="date" id="eU" value="${rep.until||''}"></div>`:''}`;
  box.querySelector('#eP').onclick=e=>{if(e.target.closest('[data-o]')){sh._calOpen=!open;if(open){more=[];exl=[]}repUI(sh);return}const b=e.target.closest('[data-v]');if(!b)return;if(!b.dataset.v)sh._calOpen=false;const v=b.dataset.v;rep=v?{f:v,i:1,days:v==='w'?[w0]:[],until:rep?.until||'',count:0}:null;repUI(sh)};
  foldUI(sh);
  if(!open)return;box.querySelector('.mh').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;mv=new Date(mv.getFullYear(),mv.getMonth()+ +b.dataset.n,1);repUI(sh)};
  box.querySelector('.mg').onclick=e=>{const w=e.target.closest('[data-w]');
   if(w){if(!rep||!(rep.f==='w'||rep.f==='wd'))return;let ds=rep.f==='wd'?[0,1,2,3,4]:(rep.days&&rep.days.length?rep.days:[w0]);const i=+w.dataset.w;ds=ds.includes(i)?ds.filter(x=>x!==i):[...ds,i];if(!ds.length)ds=[i];rep.f='w';rep.days=ds;repUI(sh);return}
   const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;if(k===date)return;
   if(more.includes(k))more=more.filter(x=>x!==k);else if(exl.includes(k))exl=exl.filter(x=>x!==k);else if(occurs({date,rep,more:[],ex:[]},k))exl.push(k);else more.push(k);repUI(sh)};
  const u=box.querySelector('#eU');if(u)u.onchange=e=>{rep.until=e.target.value;repUI(sh)};
 };
 setTimeout(()=>{if(!$('eS')||!$('eE'))return;let pS=fromT($('eS').value);$('eS').addEventListener('change',()=>{const nS=fromT($('eS').value);let pE=fromT($('eE').value);if(pE===0)pE=1440;const d=Math.max(SNAP,pE-pS);if(nS!==pS){let nE=Math.min(nS+d,END*60);if(nE<=nS)nE=Math.min(nS+SNAP,1440);const ee=$('eE');ee.value=String(Math.floor(nE/60)%24).padStart(2,'0')+':'+String(nE%60).padStart(2,'0');if(typeof tpSync==='function')tpSync(ee)}pS=nS})},0);
 const vals=()=>{let s=fromT($('eS').value),e=fromT($('eE').value);if(e===0)e=1440;s=Math.max(0,Math.min(s,1440-SNAP));e=Math.max(s+SNAP,Math.min(e,1440));const fr=cur==='_free';return{c:fr?null:cur,col:fr?ecol:undefined,eph:fr||undefined,t:$('eT').value.trim(),date:$('eD').value||o.od,s,e,rems:remsUI()||remsOf(o),rem:(remsUI()||remsOf(o))[0]||0,rep:rep?{...rep}:null,more:[...more],ex:[...exl],n:$('eN').value.trim(),links,loc:$('eL').value.trim()}};
 const keep=()=>{const v=vals();Object.assign(o,{t:v.t,od:v.date,s:v.s,e:v.e,rem:v.rem,rems:v.rems,rep:v.rep,n:v.n,loc:v.loc})};
 draw()}

/* glisser : créer, déplacer, étirer en haut et en bas */
const rawM=y=>YMAP?YMAP.inv(y):y/hp()*60+START*60;
let peekT=null;document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const ev=e.target.closest&&e.target.closest('.ev.wrap');clearTimeout(peekT);document.querySelectorAll('.ev.peek').forEach(x=>{if(x!==ev)x.classList.remove('peek')});if(ev&&!ev.classList.contains('peek')&&!drag)peekT=setTimeout(()=>{if(!drag&&ev.matches(':hover'))ev.classList.add('peek')},550)});
document.addEventListener('pointerdown',()=>{clearTimeout(peekT);document.querySelectorAll('.ev.peek').forEach(x=>x.classList.remove('peek'))},true);
const snapM=y=>YMAP?Math.round(YMAP.inv(y)/SNAP)*SNAP:Math.round(y/hp()*60/SNAP)*SNAP+START*60;
let drag=null,lastTap={};
$('cal').addEventListener('click',e=>{if(Date.now()-noClick<700)return;if(touchSel&&(st.view==='day'||st.view==='week')){const ev=e.target.closest('.ev');if(ev&&!ev.classList.contains('ghost')){const o=occ(ev.dataset.od).find(x=>x.id===ev.dataset.id);if(o){editEv(o,false);return}}}
 const sb=e.target.closest('.ds');if(sb){anchor=pd(sb.dataset.k);st.view='day';save();render();return}
 const wh=e.target.closest('.wdh');if(wh){anchor=pd(wh.dataset.k);st.view='day';save();render();return}
 const we=e.target.closest('.wev');if(we){const o=occ(we.dataset.k).find(x=>x.id===we.dataset.id);if(o)editEv(o,false);return}
 if(st.view==='year'){const yd0=e.target.closest('.yrd');if(yd0&&yd0.dataset.k){goDay(yd0.dataset.k);return}if(MOB()){const cm=e.target.closest('.yrm');if(cm){const m=+cm.querySelector('.yrh').dataset.m;anchor=new Date(anchor.getFullYear(),m,1);st.view='month';save();render();return}}const mh=e.target.closest('.yrh');if(mh){anchor=new Date(anchor.getFullYear(),+mh.dataset.m,1);st.view='month';save();render();return}return}
 if(st.view!=='month')return;const ev=MOB()?null:e.target.closest('.mve');if(ev){const o=occ(ev.dataset.k).find(x=>x.id===ev.dataset.id&&String(x.od||'')===ev.dataset.od)||occ(ev.dataset.k).find(x=>x.id===ev.dataset.id);if(o)editEv(o,false);return}
 const d=e.target.closest('.mvd');if(d){goDay(d.dataset.k)}});
/* téléphone : appui long sur un moment pour le soulever, puis glisser pour le déplacer ou tirer un bord pour l'étirer */
let LP=null,noClick=0;
function lpCancel(){if(LP){clearTimeout(LP.tm);LP=null}}
let CLIP=null;
function clipSet(o){const base=st.ev.find(x=>x.id===o.id);if(!base)return;const {id,date,rep,more,ex,...rest}=base;CLIP={...rest,s:o.s,e:o.e,len:o.e-o.s};clipBar();toast('Copié. Touche un créneau pour coller');try{navigator.vibrate&&navigator.vibrate(10)}catch(_){}}
function clipBar(){let b=$('clipBar');if(!CLIP){if(b)b.remove();document.body.classList.remove('clip-on');return}if(!b){b=document.createElement('div');b.id='clipBar';b.setAttribute('role','status');document.body.appendChild(b);b.onclick=e=>{if(e.target.closest('#clipX')){CLIP=null;clipBar()}}}
 document.body.classList.add('clip-on');b.innerHTML=`<span class="dot" style="background:${CLIP.c?bg(cat(CLIP.c)):(CLIP.col||'#ddd')}"></span><span class="cbt"><b>${esc(CLIP.t||(CLIP.c?cat(CLIP.c).name:'Moment'))}</b><small>${fd(CLIP.len)} · touche un créneau pour coller, autant de fois que tu veux</small></span><button class="btn" id="clipX">Terminer</button>`}
function clipPaste(k,m){if(!CLIP)return;let s0=Math.min(Math.max(START*60,m),END*60-SNAP),e0=Math.min(s0+CLIP.len,END*60);if(e0-s0<SNAP){toast('Pas assez de place ici');return}
 const ov=overlaps(k,s0,e0,null);if(ov){toast('Déjà pris par '+(ov[2].t||cat(ov[2].c).name)+' à cette heure');return}
 snap();const {len,...r}=CLIP;st.ev.push({...r,id:uid(),date:k,s:s0,e:e0,rep:null,more:[],ex:[],links:[...(r.links||[])]});save();cal();side();space();chime('bulle');const d=pd(k);toast('Collé '+DN[wd(d)]+' à '+fm(s0),'',true)}
addEventListener('keydown',e=>{if(e.key==='Escape'&&CLIP){CLIP=null;clipBar()}});
function liftMenu(o,el){dpClose();const m=document.createElement('div');m.className='dp liftm';document.body.appendChild(m);DP={el:m,inp:null,btn:el};
 m.innerHTML='<button data-a="edit" title="Modifier" aria-label="Modifier"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg></button><button data-a="copy" title="Copier" aria-label="Copier"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="4" width="11" height="15" rx="2.5"/><path d="M5 8v10.5A2.5 2.5 0 0 0 7.5 21H15"/></svg></button><button data-a="dup" title="Dupliquer" aria-label="Dupliquer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 4H6.5A2.5 2.5 0 0 0 4 6.5V16"/><path d="M14 11v6M11 14h6"/></svg></button><button data-a="del" class="del" title="Supprimer" aria-label="Supprimer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/></svg></button>';
 const r=el.getBoundingClientRect();m.style.left=Math.max(8,Math.min(innerWidth-m.offsetWidth-8,r.left+r.width/2-m.offsetWidth/2))+'px';m.style.top=(r.top>70?r.top-m.offsetHeight-8:r.bottom+8)+'px';
 m.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;dpClose();const a=b.dataset.a;
  if(a==='edit')editEv(o,false);
  else if(a==='copy')clipSet(o);
  else if(a==='del'){removeOcc(o.id,o.od,true)}
  else if(a==='dup'){const len=o.e-o.s;let s0=o.e;if(s0+len>END*60||overlaps(o.od,s0,s0+len,null)){s0=o.s-len;if(s0<START*60||overlaps(o.od,s0,s0+len,null)){toast('Pas de place juste à côté pour la copie');return}}snap();const base=st.ev.find(x=>x.id===o.id);st.ev.push({...base,id:uid(),date:o.od,s:s0,e:s0+len,rep:null,ex:[]});save();cal();side();space();toast('Dupliqué à '+fm(s0)+', appuie longtemps dessus pour le déplacer','',true)}}}
document.addEventListener('touchmove',e=>{if(drag&&drag.lift)e.preventDefault()},{passive:false});
addEventListener('pointermove',e=>{if(LP&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>9)lpCancel()},true);
addEventListener('pointerup',()=>lpCancel(),true);addEventListener('pointercancel',e=>{lpCancel();if(drag&&drag.lift&&e.pointerType==='touch'){/* le glisser continue via touch */}},true);
$('cal').addEventListener('pointerdown',e=>{if(st.view==='month'||st.view==='year')return;if(e.button>0)return;
 if(CLIP){const ev1=e.target.closest('.ev'),col1=e.target.closest('.col');if(col1&&!ev1){e.preventDefault();clipPaste(col1.dataset.k,snapM(e.clientY-col1.getBoundingClientRect().top));noClick=Date.now();return}}
 if(e.pointerType==='touch'&&tool==='sel'){const ev0=e.target.closest('.ev');if(ev0&&!ev0.classList.contains('ghost')&&(st.view==='day'||st.view==='week')){const col0=ev0.closest('.col'),x=e.clientX,y=e.clientY;lpCancel();
  LP={x,y,tm:setTimeout(()=>{LP=null;const o=occ(ev0.dataset.od).find(z=>z.id===ev0.dataset.id);if(!o||!col0)return;try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}
   const r=ev0.getBoundingClientRect(),edge=Math.min(22,r.height/3),type=y-r.top<edge?'top':r.bottom-y<edge?'bot':'move',m=snapM(y-col0.getBoundingClientRect().top);
   ev0.classList.add('lift');document.body.classList.add('lifting');noClick=Date.now();drag={type,dup:false,o,el:ev0,start:m,raw0:rawM(y-col0.getBoundingClientRect().top),s0:o.s,e0:o.e,k0:o.od,x0:x,y0:y,moved:false,lift:true}},380)}}}
 if(((e.pointerType==='touch'&&tool==='sel')||(tool==='pen'&&MOB()&&!penArmed))&&!e.target.closest('.dh,.trip,.night .hd'))return;
 const dh=e.target.closest('.dh');if(dh){anchor=pd(dh.dataset.k);if(st.view==='week'){st.view='day';save()}render();return}
 const tr=e.target.closest('.trip');if(tr&&tool!=='erase'){e.preventDefault();tripDlg(tr.dataset.id,tr.dataset.k,tr.dataset.od);return}
 const ev=e.target.closest('.ev'),col=e.target.closest('.col');if(!col)return;e.preventDefault();
 const m=snapM(e.clientY-col.getBoundingClientRect().top);
 if(tool==='erase'){const g=$('cal').querySelector('.cg'),gr=g.getBoundingClientRect();if(ev){snap();removeOccRaw(ev.dataset.id,ev.dataset.od);ev.classList.add('gone');drag={type:'rub',n:1}}else{const m=document.createElement('div');m.className='marq';g.appendChild(m);drag={type:'marq',x0:e.clientX,y0:e.clientY,m,g,gr}}return}
 if(ev){const o=occ(ev.dataset.od).find(x=>x.id===ev.dataset.id);const rz=e.target.closest('.rz');const dup=!rz&&(e.altKey||tool==='dup');drag={type:rz?(rz.classList.contains('t')?'top':'bot'):'move',dup,o,el:ev,start:m,raw0:rawM(e.clientY-col.getBoundingClientRect().top),s0:o.s,e0:o.e,k0:o.od,x0:e.clientX,y0:e.clientY,moved:false}}
 else if(tool==='sel'){const g=$('cal').querySelector('.cg');if(!e.shiftKey)clearSel(true);const mq=document.createElement('div');mq.className='marq sel';g.appendChild(mq);drag={type:'msel',x0:e.clientX,y0:e.clientY,m:mq,g}}
 else{const s=Math.min(Math.max(START*60,m),END*60-SNAP);drag={type:'new',k:col.dataset.k,s,e:s+60,start:s,col,moved:false}}});
addEventListener('pointermove',e=>{if(!drag)return;const H=hp();
 if(drag.type==='rub'){const el=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.classList&&x.classList.contains('ev')&&!x.classList.contains('gone'));if(el){removeOccRaw(el.dataset.id,el.dataset.od);el.classList.add('gone');drag.n++}return}
 if(drag.type==='msel'){const gr=drag.g.getBoundingClientRect(),x1=Math.min(drag.x0,e.clientX),y1=Math.min(drag.y0,e.clientY),x2=Math.max(drag.x0,e.clientX),y2=Math.max(drag.y0,e.clientY);Object.assign(drag.m.style,{left:x1-gr.left+'px',top:y1-gr.top+'px',width:x2-x1+'px',height:y2-y1+'px'});drag.g.querySelectorAll('.ev').forEach(el=>{const r=el.getBoundingClientRect(),hit=r.left<x2&&r.right>x1&&r.top<y2&&r.bottom>y1;el.classList.toggle('picked',hit||SEL.some(x=>x.id===el.dataset.id&&x.od===el.dataset.od))});return}
 if(drag.type==='marq'){const gr=drag.g.getBoundingClientRect(),x1=Math.min(drag.x0,e.clientX),y1=Math.min(drag.y0,e.clientY),x2=Math.max(drag.x0,e.clientX),y2=Math.max(drag.y0,e.clientY);
  Object.assign(drag.m.style,{left:x1-gr.left+'px',top:y1-gr.top+'px',width:x2-x1+'px',height:y2-y1+'px'});
  drag.g.querySelectorAll('.ev').forEach(el=>{const r=el.getBoundingClientRect();el.classList.toggle('picked',r.left<x2&&r.right>x1&&r.top<y2&&r.bottom>y1)});return}
 if(drag.type==='new'){const m=Math.max(START*60,Math.min(END*60,snapM(e.clientY-drag.col.getBoundingClientRect().top)));if(Math.abs(m-drag.start)>=SNAP)drag.moved=true;if(!drag.moved)return;
  drag.s=Math.min(drag.start,m);drag.e=Math.max(drag.start+SNAP,m);
  if(!drag.g){drag.g=evEl({id:'g',s:drag.s,e:drag.e,c:st.cur==='_free'?null:st.cur,t:'',n:''});drag.g.classList.add('ghost');drag.col.appendChild(drag.g)}
  {const rm=Math.max(START*60,Math.min(END*60,rawM(e.clientY-drag.col.getBoundingClientRect().top))),vs=Math.min(drag.start,rm),ve=Math.max(drag.start+SNAP,rm);drag.g.style.top=Ym(vs,H)+1+'px';drag.g.style.height=Math.max(10,Ym(ve,H)-Ym(vs,H)-3)+'px'}drag.g.querySelector('span').textContent=fm(drag.s)+' à '+fm(drag.e);return}
 if(!drag.moved&&Math.abs(e.clientX-drag.x0)+Math.abs(e.clientY-drag.y0)<6)return;if(!drag.moved&&drag.dup){const c=drag.el.cloneNode(true);c.classList.add('ghost');c.style.opacity='.85';drag.el.parentElement.appendChild(c);drag.el=c}drag.moved=true;drag.el.classList.add('drag');
 const col=drag.el.parentElement,dr=rawM(e.clientY-col.getBoundingClientRect().top)-(drag.raw0!=null?drag.raw0:drag.start),dm=Math.round(dr/SNAP)*SNAP;let vs,ve;
 const am=rawM(e.clientY-col.getBoundingClientRect().top),as=Math.round(am/SNAP)*SNAP;
 if(drag.type==='bot'){drag.ns=drag.s0;drag.ne=Math.max(drag.s0+SNAP,Math.min(END*60,as));vs=drag.s0;ve=Math.max(drag.s0+SNAP,Math.min(END*60,am))}
 else if(drag.type==='top'){drag.ne=drag.e0;drag.ns=Math.min(drag.e0-SNAP,Math.max(START*60,as));ve=drag.e0;vs=Math.min(drag.e0-SNAP,Math.max(START*60,am))}
 else{const len=drag.e0-drag.s0;drag.ns=Math.max(START*60,Math.min(END*60-len,drag.s0+dm));drag.ne=drag.ns+len;vs=Math.max(START*60,Math.min(END*60-len,drag.s0+dr));ve=vs+len;
  const over=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.classList&&x.classList.contains('col'));if(over&&over!==col){over.appendChild(drag.el);drag.k=over.dataset.k}}
 Object.assign(drag.el.style,{top:Ym(vs,H)+1+'px',height:Math.max(10,Ym(ve,H)-Ym(vs,H)-3)+'px',left:'3px',width:'calc(100% - 6px)'});
 drag.el.querySelector('span').textContent=fm(drag.ns)+' à '+fm(drag.ne)});
addEventListener('pointerup',()=>{if(!drag)return;const d=drag;drag=null;
 if(d.type==='rub'){save();setTimeout(()=>{cal();side();space()},180);toast(d.n>1?d.n+' moments effacés':'Effacé','',true);return}
 if(d.type==='msel'){d.m.remove();d.g.querySelectorAll('.ev.picked').forEach(el=>{if(!SEL.some(x=>x.id===el.dataset.id&&x.od===el.dataset.od))SEL.push({id:el.dataset.id,od:el.dataset.od})});selBar();return}
 if(d.type==='marq'){d.m.remove();const p=[...d.g.querySelectorAll('.ev.picked')];if(!p.length)return;snap();p.forEach(el=>{removeOccRaw(el.dataset.id,el.dataset.od);el.classList.add('gone')});save();setTimeout(()=>{cal();side();space()},220);toast(p.length+' moment'+(p.length>1?'s':'')+' effacé'+(p.length>1?'s':''),'',true);return}
 if(d.type==='new'){if(d.g)d.g.remove();const gap=freeGap(d.k,d.start,null);if(!gap){toast('Ce créneau est déjà pris');return}let ns=Math.max(gap[0],d.s),ne=Math.min(gap[1],d.moved?d.e:d.s+(st.ui.dur||60));if(ne-ns<SNAP){toast('Pas assez de place ici');return}snap();const fr=st.cur==='_free',nid=uid();st.ev.push({id:nid,date:d.k,s:ns,e:ne,c:fr?null:st.cur,t:'',n:'',links:[],rem:fr?0:(st.defRem||0),rep:null,ex:[],eph:fr||undefined});save();cal();side();space();if(MOB()){tool='sel';penArmed=true;pal();const ne_=st.ev.find(x=>x.id===nid);if(ne_){editEv({...ne_,od:ne_.date},false);setTimeout(()=>{const t=$('eT');if(t){t.focus({preventScroll:true});t.select()}},80)}}else if(fr){const ne_=st.ev.find(x=>x.id===nid);if(ne_)editEv({...ne_,od:ne_.date},false)}return}
 if(!d.moved&&d.dup){const len=d.o.e-d.o.s,s0=Math.min(d.o.e,END*60-len);if(overlaps(d.o.od,s0,s0+len,null)){toast('Pas de place juste après');return}snap();st.ev.push({...st.ev.find(x=>x.id===d.o.id),id:uid(),date:d.o.od,s:s0,e:s0+len,rep:null,ex:[]});save();cal();side();space();toast('Dupliqué juste après','',true);return}
 document.body.classList.remove('lifting');if(d.lift&&d.el)d.el.classList.remove('lift');if(d.lift&&!d.moved){noClick=Date.now();liftMenu(d.o,d.el);return}
 if(!d.moved){const now=Date.now();
  if(lastTap.id===d.o.id&&lastTap.od===d.o.od&&now-lastTap.t<380){clearTimeout(lastTap.tm);lastTap={};removeOcc(d.o.id,d.o.od,true);tool='erase';pal();header();toast('Effacé. Tu as la gomme en main','',true);return}
  lastTap={id:d.o.id,od:d.o.od,t:now,tm:setTimeout(()=>{lastTap={};editEv(d.o,false)},390)};return}
 const base=st.ev.find(x=>x.id===d.o.id),nk=d.k||d.k0;
 const nk0=d.k||d.k0;if(overlaps(nk0,d.ns,d.ne,d.dup?null:d.o.id)){d.el.remove&&d.dup&&d.el.remove();cal();side();toast('Ce créneau est déjà pris, rien n’a bougé');return}
 snap();
 if(d.dup){d.el.remove();st.ev.push({...base,id:uid(),date:nk,s:d.ns,e:d.ne,rep:null,ex:[]});save();cal();side();space();toast('Copie posée','',true);return}
 if(isRec(base)){base.ex=[...(base.ex||[]),d.k0];st.ev.push({...base,id:uid(),date:nk,s:d.ns,e:d.ne,rep:null,ex:[]});toast('Déplacé pour ce jour seulement','',true)}else{Object.assign(base,{date:nk,s:d.ns,e:d.ne});toast((d.type==='move'?'Déplacé à ':'Maintenant ')+fm(d.ns)+' à '+fm(d.ne),'',true)}
 save();cal();side();space()});
/* pas de créneaux en double */
function busyOn(k,ex){return occ(k).filter(o=>o.id!==ex).map(o=>[o.s,o.e,o])}
function freeGap(k,at,ex){const b=busyOn(k,ex);let lo=START*60,hi=END*60;for(const[a,c]of b){if(at>=a&&at<c)return null;if(c<=at)lo=Math.max(lo,c);if(a>at)hi=Math.min(hi,a)}return[lo,hi]}
function overlaps(k,s0,e0,ex){return busyOn(k,ex).find(([a,c])=>a<e0&&c>s0)}
function dedupe(){let n=0;const seen=new Set();
 st.ev=st.ev.filter(e=>{const key=JSON.stringify([e.date,e.s,e.e,e.c??null,e.col||'',(e.t||'').trim(),(e.n||'').trim(),e.loc||'',e.rep||null,(e.more||[]).join(',')]);if(seen.has(key)){n++;return false}seen.add(key);return true});
 return n}
function tripDlg(id,k,od){const b=st.ev.find(x=>x.id===id);if(!b)return;const o=occ(od).find(x=>x.id===id)||b,c=cat(b.c);let m=k==='a'?(b.ta??(+st.travel||0)):(b.tr??(+st.travel||0));
 const txt=()=>k==='a'?`Pars à <b>${fm(Math.max(0,o.s-m))}</b> pour arriver à ${fm(o.s)} à ${esc(o.t||c.name)}.`:`Tu repars à ${fm(o.e)}, tu es rentrée vers <b>${fm(Math.min(1440,o.e+m))}</b>.`;
 sheet(`<h3>${k==='a'?'Trajet aller':'Trajet retour'}</h3><p id="tTx" style="font-size:17px;margin-bottom:14px">${txt()}</p>
 <div class="f"><label>Durée</label><div class="themes" id="tDu">${[0,10,15,20,30,45,60,90].map(v=>`<button data-v="${v}" class="${m===v?'on':''}">${v?fd(v):'Aucun'}</button>`).join('')}</div></div>
 <div class="f"><label for="tMin">Ou en minutes</label><input type="text" inputmode="numeric" id="tMin" value="${m}"></div>
 <p class="hint">S’applique à ce moment${isRec(b)?' et à ses répétitions':''}.</p>
 <div class="acts"><button class="btn l" id="tAll">Pour tous mes trajets</button><button class="btn pri" id="tOk">OK</button></div>`,sh=>{
  const set=v=>{m=Math.max(0,Math.min(240,v|0));sh.querySelector('#tTx').innerHTML=txt();sh.querySelector('#tMin').value=m;sh.querySelectorAll('#tDu button').forEach(x=>x.classList.toggle('on',+x.dataset.v===m))};
  sh.querySelector('#tDu').onclick=e=>{const x=e.target.closest('[data-v]');if(x)set(+x.dataset.v)};
  sh.querySelector('#tMin').oninput=e=>set(parseInt(e.target.value)||0);
  sh.querySelector('#tOk').onclick=()=>{snap();if(k==='a')b.ta=m;else b.tr=m;save();close();cal();side();toast(m?'Trajet de '+fd(m):'Trajet retiré','',true)};
  sh.querySelector('#tAll').onclick=()=>{snap();st.travel=m;st.ev.forEach(x=>{delete x.ta;delete x.tr});save();close();cal();side();toast('Tous tes trajets font '+(m?fd(m):'0 min'),'',true)}})}
function widget(on){st.ui.widget=on;save();document.body.classList.toggle('widget',on);if(on)wDraw();
 if(desk&&desk.window){desk.window.setOptions(winOpts()).catch(()=>{toast('L’app Mac doit autoriser l’overlay')})}}
function winOpts(){return st.ui.widget?{frame:false,alwaysOnTop:true,width:360,height:460,minWidth:300,minHeight:260,dragHeight:0}:{titleBarStyle:'hiddenInset',dragHeight:44,width:1280,height:860,minWidth:420,minHeight:600}}
function wDraw(){if(!document.body.classList.contains('widget'))return;const left=st.posts.filter(p=>!p.done&&p.txt).length,n=new Date(),f=freeMin(dkey(n),n.getHours()*60+n.getMinutes());
 $('wBody').innerHTML=`<div class="next">${$('nextC').innerHTML}</div><div class="wt"><span>${left?left+' tâche'+(left>1?'s':'')+' à faire':'Tout est fait'}</span><span class="sp"></span><span>${fd(Math.max(0,f))} libres</span></div>`}
$('wOpen').onclick=()=>widget(false);
function clearSel(quiet){SEL=[];document.querySelectorAll('.ev.picked').forEach(x=>x.classList.remove('picked'));selBar()}
function selBar(){let b=$('selbar');if(!b){b=document.createElement('div');b.id='selbar';b.className='selbar';document.body.appendChild(b)}
 if(!SEL.length){b.classList.remove('show');return}
 b.innerHTML=`<b>${SEL.length} sélectionné${SEL.length>1?'s':''}</b><div class="sbc">${st.cats.map(c=>`<button data-c="${c.id}" style="background:${bg(c)}" title="${esc(c.name)}" aria-label="${esc(c.name)}"></button>`).join('')}</div><button class="btn danger" id="sbDel">Supprimer</button><button class="tb" id="sbX" aria-label="Désélectionner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;b.classList.add('show');
 $('sbDel').onclick=()=>selDel();$('sbX').onclick=()=>clearSel();
 b.querySelector('.sbc').onclick=e=>{const x=e.target.closest('[data-c]');if(!x)return;snap();SEL.forEach(({id,od})=>{const ev=st.ev.find(y=>y.id===id);if(!ev)return;if(isRec(ev)){ev.ex=[...(ev.ex||[]),od];st.ev.push({...ev,id:uid(),date:od,rep:null,more:[],ex:[],c:x.dataset.c})}else ev.c=x.dataset.c});SEL=[];save();cal();side();space();selBar();toast('Couleur changée','',true)}}
function selDel(){if(!SEL.length)return;snap();const n=SEL.length;SEL.forEach(({id,od})=>removeOccRaw(id,od));SEL=[];save();cal();side();space();selBar();toast(n+' moment'+(n>1?'s':'')+' supprimé'+(n>1?'s':''),'',true)}
function wipeAsk(){const ks=days().map(dkey);let n=0;ks.forEach(k=>n+=occ(k).length);if(!n){toast('Rien à vider ici');return}const day=st.view==='day';
 sheet(`<div class="wipe"><div class="wico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg></div>
 <h3>${day?'Vider ce jour ?':'Vider cette semaine ?'}</h3><p class="hint">${n} moment${n>1?'s':''} ${n>1?'vont':'va'} partir, ${esc($('wk').textContent.replace(/S\d+$/,''))}. Les moments qui se répètent restent en place les autres jours.</p>
 <div class="acts"><button class="btn pri" id="wNo">Garder</button><button class="btn danger" id="wYes">Vider</button></div></div>`,sh=>{sh.querySelector('#wNo').onclick=close;sh.querySelector('#wYes').onclick=()=>{close();wipe()}})}
function wipe(){const ks=days().map(dkey);let n=0;ks.forEach(k=>n+=occ(k).length);if(!n){toast('Rien à vider ici');return}
 snap();st.ev=st.ev.filter(e=>isRec(e)||!ks.includes(e.date));st.ev.forEach(e=>{if(isRec(e))ks.forEach(k=>{if(occurs(e,k))e.ex=[...(e.ex||[]),k]})});
 save();cal();side();space();toast((st.view==='day'?'Journée vidée':'Semaine vidée')+', '+n+' moment'+(n>1?'s':''),'',true)}
function removeOccRaw(id,od){const b=st.ev.find(x=>x.id===id);if(!b)return;if(isRec(b))b.ex=[...(b.ex||[]),od];else st.ev=st.ev.filter(x=>x.id!==id)}
function removeOcc(id,od,quiet){const b=st.ev.find(x=>x.id===id);if(!b)return;snap();if(!quiet&&tool==='erase')toast('Effacé','',true);if(isRec(b))b.ex=[...(b.ex||[]),od];else st.ev=st.ev.filter(x=>x.id!==id);save();cal();side();space()}

/* navigation */
function go(n){dir=n;anchor=st.view==='year'?new Date(anchor.getFullYear()+n,0,1):st.view==='month'?new Date(anchor.getFullYear(),anchor.getMonth()+n,1):addD(anchor,n*(st.view==='day'?1:7));render()}
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
$('fit').onclick=()=>{if(MOB()){if(st.view==='week')st.ui.wkList=st.ui.wkList!==true;else st.ui.tight=st.ui.tight===false;save();fitH();cal();return}st.fit=st.fit===false;save();fitH();cal()};
$('todayB').onclick=()=>{anchor=new Date();render()};
$('jump').onchange=e=>{if(e.target.value){anchor=pd(e.target.value);render()}};
$('view').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;st.view=b.dataset.v;save();render()};
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;document.body.dataset.tab=b.dataset.t;[...$('tabs').children].forEach(x=>x.classList.toggle('on',x===b));scrollTo({top:0,behavior:'smooth'});if(b.dataset.t==='space'&&st.onboarded&&!st.tutSpace)setTimeout(()=>{if(document.body.dataset.tab==='space'&&!st.tutSpace&&!(COACH&&COACH.space))spaceTour()},450)};
/* clic droit sur un moment, ses outils à portée de main */
$('cal').addEventListener('contextmenu',e=>{const el=e.target.closest('.ev,.mve');if(!el||el.classList.contains('ghost'))return;e.preventDefault();
 const k=el.dataset.od||el.dataset.k,o=occ(k).find(x=>x.id===el.dataset.id);if(!o)return;const base=st.ev.find(x=>x.id===o.id),pl=placeOf(o),rec=isRec(base);
 dpClose();const m=document.createElement('div');m.className='dp sp cmenu';m.setAttribute('role','menu');document.body.appendChild(m);DP={el:m,inp:null,btn:null};
 m.innerHTML=`<div class="cmh"><span class="dot" style="background:${bg(cat(o.c))}"></span><b>${esc(o.t||cat(o.c).name)}</b><small>${fm(o.s)} à ${fm(o.e)}</small></div>
  <button class="spo" data-x="edit">${I.pen||''}Modifier</button>
  <button class="spo" data-x="copy">📋 Copier, puis coller où je veux</button>
  <button class="spo" data-x="dup">Dupliquer juste après</button>
  <button class="spo" data-x="tom">Copier au lendemain</button>
  ${pl?`<a class="spo" data-x="go" href="${esc(mapUrl(pl))}" target="_blank" rel="noopener">${icPin} Itinéraire</a><a class="spo" data-x="gm" href="${esc(gmapUrl(pl))}" target="_blank" rel="noopener">🗺️ Google Maps</a>`:''}
  <div class="cmc">${st.cats.map(c=>`<button data-cc="${c.id}" class="${c.id===o.c?'on':''}" style="background:${bg(c)}" title="${esc(c.name)}" aria-label="Passer en ${esc(c.name)}"></button>`).join('')}</div>
  <button class="spo del" data-x="del">Supprimer${rec?' ce jour':''}</button>`;
 m.onclick=ev=>{const cc=ev.target.closest('[data-cc]'),x=ev.target.closest('[data-x]');
  if(cc){snap();base.c=cc.dataset.cc;save();dpClose();cal();side();toast('Couleur changée','',true);return}
  if(!x)return;const a=x.dataset.x;if(a==='go'||a==='gm'){dpClose();return}dpClose();
  if(a==='copy')return clipSet(o);
  if(a==='edit')editEv(o,false);
  else if(a==='dup'||a==='tom'){snap();const d=o.e-o.s;let s0=a==='dup'?o.e:o.s,date=a==='dup'?k:dkey(addD(pd(k),1));if(a==='dup'&&s0+d>END*60)s0=Math.max(START*60,END*60-d);
   st.ev.push({...base,id:uid(),date,s:s0,e:s0+d,rep:null,more:[],ex:[]});save();cal();side();toast(a==='dup'?'Copié juste après':'Copié au lendemain','',true)}
  else if(a==='del'){snap();removeOccRaw(o.id,k);save();cal();side();space();toast('Moment supprimé','',true)}};
 const w=m.offsetWidth,h=m.offsetHeight;m.style.left=Math.min(e.clientX,innerWidth-w-8)+'px';m.style.top=Math.max(8,Math.min(e.clientY,innerHeight-h-8))+'px'});
$('pal').addEventListener('contextmenu',e=>{const b=e.target.closest('[data-c]');if(!b)return;e.preventDefault();catsDlg(b.dataset.c)});
$('pal').addEventListener('dblclick',e=>{const b=e.target.closest('[data-c]');if(b)catsDlg(b.dataset.c)});
$('pal').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='voice')return listen();if(b.dataset.t==='pen'&&!st.cats.length){tool='pen';pal();return catsDlg()}if(b.dataset.c&&b.dataset.c!=='_free'&&st.cur===b.dataset.c&&tool==='pen'&&penArmed)return catsDlg(b.dataset.c);if(b.dataset.c){st.cur=b.dataset.c;tool='pen';penArmed=true}else if(['sel','pen','dup','erase'].includes(b.dataset.t)){if(b.dataset.t==='pen')penArmed=true;tool=b.dataset.t;if(tool!=='sel')clearSel()}else if(b.dataset.t==='more'){dpClose();const m=document.createElement('div');m.className='dp sp cmenu';document.body.appendChild(m);DP={el:m,inp:null,btn:b};m.innerHTML=`<button class="spo del" data-w>${st.view==='day'?'Vider ce jour…':'Vider cette semaine…'}</button>`;m.onclick=()=>{dpClose();wipeAsk()};const r=b.getBoundingClientRect();m.style.left=Math.min(r.left,innerWidth-m.offsetWidth-8)+'px';m.style.top=(r.bottom+6)+'px';return}else return catsDlg();save();pal();header()};
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),inF=e.target.closest('input,textarea,[contenteditable]');if((e.metaKey||e.ctrlKey)&&!inF&&((k==='z'&&e.shiftKey)||(k==='y'&&e.ctrlKey&&!e.metaKey))){e.preventDefault();redo();return}
 if((e.metaKey||e.ctrlKey)&&!inF&&k===','){e.preventDefault();profile();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey&&!(e.target.closest('input,textarea,[contenteditable]')&&!(e.target.id==='qa'&&!e.target.value))){e.preventDefault();undo();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('qa').focus();return}
 if($('dlg').classList.contains('open')){if(e.key==='Escape')close();return}if(e.target.closest('input,textarea,[contenteditable]'))return;
 if((e.key==='Delete'||e.key==='Backspace')&&SEL.length){e.preventDefault();selDel();return}
 if(e.key==='Escape'&&SEL.length){clearSel();return}
 {const t={v:'sel',p:'pen',d:'dup',e:'erase'}[e.key.toLowerCase()];if(t&&!e.metaKey&&!e.ctrlKey){tool=t;if(t!=='sel')clearSel();pal();header();return}}
 if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
/* glisser horizontalement sur téléphone pour changer de jour */
let sx=null;$('cal').addEventListener('touchstart',e=>{if(!e.target.closest('.ev'))sx=e.touches[0].clientX},{passive:true});
$('cal').addEventListener('touchend',e=>{if(sx==null||drag)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>80&&st.view==='day')go(dx<0?1:-1)});

/* tâches */
$('posts').addEventListener('click',e=>{
 if(e.target.closest('#addP0')){st.posts.unshift({id:uid(),txt:'',col:POSTC[st.posts.length%POSTC.length],done:false,due:'',time:''});save();side();const t=$('posts').querySelector('.txt');t&&t.focus();return}
 const p=e.target.closest('.post');if(!p)return;const it=st.posts.find(x=>x.id===p.dataset.p);const a=e.target.closest('[data-a]')?.dataset.a;
 if(a==='done'){it.done=!it.done;it.doneAt=it.done?dkey(new Date()):'';save();side();cal();if(it.done){chime('bulle');toast('Bravo, une de moins')}}
 if(a==='more')sheet(`<h3>Cette tâche</h3><div class="two"><div class="f"><label for="pD">Pour quand</label><input type="date" id="pD" value="${it.due||''}"></div><div class="f"><label for="pT">Me le rappeler à</label><input type="time" id="pT" value="${it.time||''}"></div></div><div class="f"><label>Couleur</label><div class="cpick" id="pc">${POSTC.map(c=>`<button data-c="${c}" class="${c===it.col?'on':''}" aria-label="Couleur"><span class="dot" style="background:${c}"></span></button>`).join('')}</div></div><div class="acts"><button class="btn danger l" id="pDel">Supprimer</button><button class="btn pri" id="pOk">OK</button></div>`,sh=>{
  sh.querySelector('#pc').onclick=ev=>{const b=ev.target.closest('[data-c]');if(!b)return;it.col=b.dataset.c;sh.querySelectorAll('#pc button').forEach(x=>x.classList.toggle('on',x===b))};
  sh.querySelector('#pOk').onclick=()=>{it.due=$('pD').value;it.time=it.due?$('pT').value:'';save();close();side();cal()};
  sh.querySelector('#pDel').onclick=()=>{snap();toast('Tâche supprimée','',true);st.posts=st.posts.filter(x=>x!==it);save();close();side();cal()}})});
$('posts').addEventListener('focusout',e=>{const t=e.target.closest('.txt');if(!t)return;if(postsPending)setTimeout(()=>{if(!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#posts .txt')))side()},0);const it=st.posts.find(x=>x.id===t.closest('.post').dataset.p);if(!it)return;const v=(t.innerText||t.textContent).replace(/\n{3,}/g,'\n\n').trim();if(!v&&!it.due){st.posts=st.posts.filter(x=>x!==it);save();side();return}if(v!==it.txt){it.txt=v;save()}});
$('posts').addEventListener('keydown',e=>{if((e.key==='Enter'||e.keyCode===13)&&e.target.closest('.txt')){e.stopPropagation();if(e.isComposing||e.keyCode===229||MOB())return;e.preventDefault();try{document.execCommand('insertLineBreak')||document.execCommand('insertText',false,'\n')}catch(_){}}});

/* photos */
/* recadrage carré de la photo de profil, comme sur les réseaux */
function cropSquare(file){return new Promise((res,rej)=>{const r=typeof file==='string'?{result:file}:new FileReader();r.onerror=rej;const go=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
 const ov=document.createElement('div');ov.className='crop';ov.innerHTML=`<div class="crbox"><h3>Recadre ta photo</h3><p>Glisse pour placer, pince pour zoomer.</p><div class="crf"><img alt=""><i></i></div><input type="range" min="0.6" max="4" step="0.01" value="1" aria-label="Zoom"><div class="cra"><button class="btn" data-x="no">Annuler</button><button class="btn pri" data-x="ok">Valider</button></div></div>`;
 document.body.appendChild(ov);const fr=ov.querySelector('.crf'),pic=ov.querySelector('img'),rg=ov.querySelector('input');pic.src=r.result;
 const F=()=>fr.clientWidth,base=()=>F()/Math.min(im.width,im.height);let z=1,x=0,y=0;
 const clamp=()=>{const sc=base()*z,w=im.width*sc,h=im.height*sc,f=F();x=w>=f?Math.min(0,Math.max(f-w,x)):Math.min(f-w,Math.max(0,x));y=h>=f?Math.min(0,Math.max(f-h,y)):Math.min(f-h,Math.max(0,y))};
 const draw=()=>{clamp();const sc=base()*z;pic.style.width=im.width*sc+'px';pic.style.height=im.height*sc+'px';pic.style.transform=`translate(${x}px,${y}px)`};
 const zoomTo=(nz,cx,cy)=>{const f=F();cx=cx??f/2;cy=cy??f/2;const o=base()*z,n=base()*nz;x=cx-(cx-x)*n/o;y=cy-(cy-y)*n/o;z=nz;rg.value=z;draw()};
 requestAnimationFrame(()=>{const sc=base();x=(F()-im.width*sc)/2;y=(F()-im.height*sc)/2;draw()});
 const P=new Map();let d0=0,z0=1;
 fr.addEventListener('pointerdown',e=>{fr.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=z}});
 fr.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId);if(P.size===1){x+=e.clientX-p[0];y+=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);draw()}else{P.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),rc=fr.getBoundingClientRect();zoomTo(Math.min(4,Math.max(.6,z0*d/d0)),(a[0]+b[0])/2-rc.left,(a[1]+b[1])/2-rc.top)}});
 const up=e=>P.delete(e.pointerId);fr.addEventListener('pointerup',up);fr.addEventListener('pointercancel',up);
 fr.addEventListener('wheel',e=>{e.preventDefault();const rc=fr.getBoundingClientRect();zoomTo(Math.min(4,Math.max(.6,z*(e.deltaY<0?1.08:1/1.08))),e.clientX-rc.left,e.clientY-rc.top)},{passive:false});
 rg.oninput=()=>zoomTo(+rg.value);
 ov.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='ok'){const sc=base()*z,c=document.createElement('canvas');c.width=c.height=320;const cx=c.getContext('2d');cx.fillStyle='#f4eef0';cx.fillRect(0,0,320,320);cx.drawImage(im,-x/sc,-y/sc,F()/sc,F()/sc,0,0,320,320);ov.remove();res(c.toDataURL('image/jpeg',.86))}else{ov.remove();res(null)}}};im.src=r.result};if(typeof file==='string')go();else{r.onload=go;r.readAsDataURL(file)}})}
function shrink(file,max){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
$('fileAv').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const cr=await cropSquare(f);e.target.value='';if(!cr)return;st.avatar=cr;save();header();if(window.onbRedraw)onbRedraw();else if($('dlg').classList.contains('open'))profile()}catch(x){toast('Image illisible')}e.target.value=''};
$('photos').addEventListener('click',e=>{if(e.target.closest('#addPh'))return $('filePh').click();const f=e.target.closest('figure');if(!f)return;const p=st.photos.find(x=>x.id===f.dataset.ph);
 sheet(`<div class="lb"><img alt="" src="${p.src}"></div><div class="acts"><button class="btn danger l" id="phDel">Supprimer</button><button class="btn pri" id="phOk">Fermer</button></div>`,sh=>{sh.querySelector('#phOk').onclick=close;sh.querySelector('#phDel').onclick=()=>{st.photos=st.photos.filter(x=>x!==p);save();close();space()}})});
$('filePh').onchange=async e=>{for(const f of [...e.target.files].slice(0,6)){if(st.photos.length>=12){toast('12 photos au maximum');break}try{st.photos.push({id:uid(),src:await shrink(f,560)})}catch(x){}}save();space();e.target.value=''};

/* saisie rapide */
const strip=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const QKW=['demain','aujourdhui','lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche','prochain','prochaine','semaine','matin','soir','apres-demain','janvier','fevrier','avril','juillet','septembre','octobre','novembre','decembre','weekend','chaque','jusqu'];
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
function qTypo(x){return x.split(/(\s+)/).map(w=>{if(/['’\d]/.test(w))return w;const k=strip(w).replace(/[^a-z-]/g,'');if(k.length<4||QKW.includes(k))return w;let best=null,bd=9;for(const q of QKW){const dd=lev(k,q);if(dd<bd){bd=dd;best=q}}if(best&&(k.startsWith(best)||best.startsWith(k.slice(0,-1)))&&Math.abs(k.length-best.length)<=2&&k[0]===best[0]&&k.slice(0,best.length-1)===best.slice(0,-1)&&k.length>best.length)return w;return bd>0&&bd<=(k.length>=7?2:1)&&k[0]===best[0]&&!/^(mardis|lundis|jeudis|samedis|vendredis|dimanches|mercredis|mars|mai|juin|aout|lundis)$/.test(k)?best:w}).join('')}
function normQ(x){x=qTypo(qLang(String(x||'')));return String(x||'').replace(/[\u2010-\u2015\u2212]/g,'-').replace(/[\u2018\u2019\u2032]/g,"'").replace(/\u00a0/g,' ')
 .replace(/(\d{1,2})\s*heures?\b/gi,'$1h').replace(/(\d{1,2})\s*h\s*et\s*quart\b/gi,'$1h15').replace(/(\d{1,2})\s*h\s*et\s*demie?\b/gi,'$1h30').replace(/(\d{1,2})\s*h\s*moins\s*le\s*quart\b/gi,(m,h)=>((+h+23)%24)+'h45').replace(/\bmidi\s*et\s*demie?\b/gi,'12h30').replace(/\bminuit\s*et\s*demie?\b/gi,'0h30')
 .replace(/\b(\d{1,2})h(\d{0,2})\s*du\s*soir\b/gi,(m,h,mm)=>(+h<12?+h+12:+h)+'h'+mm).replace(/\b(\d{1,2})h(\d{0,2})\s*de\s*l'?\s*apr[eè]s[- ]?midi\b/gi,(m,h,mm)=>(+h<12?+h+12:+h)+'h'+mm).replace(/\b(\d{1,2})h(\d{0,2})\s*du\s*matin\b/gi,'$1h$2')
 .replace(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g,'$3/$2/$1').replace(/\b(\d{1,2})-(\d{1,2})-(\d{4})\b/g,'$1/$2/$3').replace(/\bvers\s+(?=\d)/gi,'').replace(/(?:\bentre\s+)?\b(\d{1,2}h(?:[0-5]\d)?)\s+et\s+(\d{1,2}h(?:[0-5]\d)?)(?!\s*\d)/gi,'$1-$2').replace(/\b(\d{1,2})\.([0-5]\d)\b(?![.\/]\d)/g,(m,h,mm)=>+mm>12&&+h<24?h+'h'+mm:m).replace(/\bentre\s+(\d{1,2}h\d{0,2})\s+et\s+(\d{1,2}h\d{0,2})/gi,'$1-$2')
 .replace(/(\d{1,2})\s*(am|pm)\b/gi,(m,h,a)=>((+h%12)+(a.toLowerCase()==='pm'?12:0))+'h')
 .replace(/(\d{1,2})\s+h(?=[\s\d-]|$)/gi,'$1h').replace(/(\d{1,2}h)(\d{1,2}h)/gi,'$1-$2').replace(/(\d{1,2})\s*h\s*([0-5]\d)\b(?![\/.\d])/gi,'$1h$2')
 .replace(/(\d{1,2}h\d{0,2})\s*(?:\/|-|–)\s*(\d{1,2})/gi,'$1-$2').replace(/(\d{1,2}h\d{0,2})(?=\d{1,2}h)/gi,'$1-')
 .replace(/jusqu\s*'?\s*(?:a|à)(?!u)/gi,'à').replace(/apr[eè]s[- ]?midi/gi,'aprem').replace(/(^|\s)midi(?=\s|$)/gi,'$112h').replace(/(^|\s)minuit(?=\s|$)/gi,'$10h').replace(/\s+/g,' ')}
function parseQuick(txt){txt=normQ(txt);let t=' '+strip(txt)+' ';const now=new Date();let date=null,s=null,e=null,rep=null,c=null;
 const cut=re=>{const m=t.match(re);if(m)t=t.replace(m[0],' ');return m};
 /* dates en avance */
 const MO=['janv','fevr','mars','avr','mai','juin','juil','aout','sept','oct','nov','dec'],NW={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,quinze:15},num=x=>NW[x]!=null?NW[x]:+x;
 const fut=d=>{if(d<addD(now,-1))d.setFullYear(d.getFullYear()+1);return d},dom=n=>{let d=new Date(now.getFullYear(),now.getMonth(),n);if(d<addD(now,-1))d=new Date(now.getFullYear(),now.getMonth()+1,n);return d};
 let badD='',rel=null,tod=null,more=[],until=null,count=0;

 const span=(a,b)=>{const out=[];for(let x=addD(a,1);x<=b&&out.length<60;x=addD(x,1))out.push(dkey(x));return out};
 let m=cut(/\sdu\s(\d{1,2})(?:er)?(?:\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?)?\s(?:au|a|à)\s(\d{1,2})(?:er)?\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)?[a-z]*\.?\s/);
 if(m){const m2=m[4]?MO.indexOf(m[4]):m[2]?MO.indexOf(m[2]):now.getMonth(),m1=m[2]?MO.indexOf(m[2]):m2;let a=fut(new Date(now.getFullYear(),m1,+m[1]));let b2=new Date(a.getFullYear(),m2,+m[3]);if(b2<a)b2.setFullYear(b2.getFullYear()+1);date=a;more=span(a,b2)}
 if(!date){m=cut(/\sdu\s(\d{1,2})\/(\d{1,2})\s(?:au|a|à)\s(\d{1,2})\/(\d{1,2})\s/);if(m){const a=fut(new Date(now.getFullYear(),+m[2]-1,+m[1]));let b2=new Date(a.getFullYear(),+m[4]-1,+m[3]);if(b2<a)b2.setFullYear(b2.getFullYear()+1);date=a;more=span(a,b2)}}
 if(!date){m=cut(/\s(?:du\s|de\s)(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(\sprochain)?\s(?:au|a|à)\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s/);if(m){const i=DN.indexOf(m[1]),j=DN.indexOf(m[3]);let n=(i-wd(now)+7)%7;if(m[2])n=7-wd(now)+i;const a=addD(now,n),b2=addD(a,(j-i+7)%7);date=a;more=span(a,b2)}}
 m=cut(/\s(?:jusqu'?\s?(?:au|a|à)|jusqu)\s(?:le\s)?(\d{1,2})(?:er)?(?:\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?|\/(\d{1,2}))(?:[\/\s](\d{2,4}))?\s/);if(m){const mi=m[2]?MO.indexOf(m[2]):+m[3]-1;let y=m[4]?+m[4]:now.getFullYear();if(y<100)y+=2000;until=new Date(y,mi,+m[1]);if(!m[4])fut(until)}
 m=cut(/\s(\d+|deux|trois|quatre|cinq|six|dix)\sfois\s/);if(m)count=num(m[1]);
 let pdur=null;m=cut(/\spendant\s(\d+|une?|deux|trois|quatre|cinq|six|sept|huit|dix|quinze)\s(jours?|semaines?|mois)\s/);if(m)pdur=[num(m[1]),m[2][0]];
 m=cut(/\s(?:a\spartir\sd[eu']?|des)\s/);
 m=cut(/\sdans\s(\d+|une?|deux|trois|quatre|cinq|six|dix|quinze)\s*(h|heures?|min|minutes?)\s/);if(m){const n=num(m[1]),mins=/^h/.test(m[2])?n*60:n;const d=new Date(now.getTime()+mins*60000);date=d;rel=Math.ceil((d.getHours()*60+d.getMinutes())/SNAP)*SNAP}
 if(!date){m=cut(/\s(?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s)?(?:le\s)?(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?\s/);if(m){let y=m[3]?+m[3]:now.getFullYear();if(y<100)y+=2000;const dd=new Date(y,+m[2]-1,+m[1]);if(dd.getMonth()!==+m[2]-1||+m[1]<1){badD=m[0].trim()}else{date=dd;if(!m[3])fut(date)}}}
 if(!date){m=cut(/\s(?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s)?(?:le\s)?(\d{1,2})(?:er)?\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?(?:\s(\d{4}))?\s/);if(m){const mi=MO.indexOf(m[2]);date=new Date(m[3]?+m[3]:now.getFullYear(),mi,+m[1]);if(!m[3])fut(date)}}
 if(!date){m=cut(/\sdans\s(\d+|une?|deux|trois|quatre|cinq|six|sept|huit|dix|quinze)\s(jours?|semaines?|mois)\s/);if(m){const n=num(m[1]);date=/^j/.test(m[2])?addD(now,n):/^s/.test(m[2])?addD(now,7*n):new Date(now.getFullYear(),now.getMonth()+n,now.getDate())}}
 if(!date){m=cut(/\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s(\d{1,2})(?:er)?\s/);if(m)date=dom(+m[2])}
 if(!date){m=cut(/\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)?\s*(?:de\s)?(?:la\s)?semaine\sprochaine\s/);if(m){const mon=addD(now,7-((wd(now)+7)%7));const i=m[1]?DN.indexOf(m[1]):0;date=addD(mon,i)}}
 if(!date){m=cut(/\s(?:(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s)?en\s(8|huit|15|quinze)\s/);if(m){const i=m[1]?DN.indexOf(m[1]):wd(now);const n=(i-wd(now)+7)%7;date=addD(now,n+(/8|huit/.test(m[2])?7:14))}}
 if(!date){m=cut(/\s(?:ce\s|le\s)?week[- ]?end(\sprochain)?\s/);if(m){let n=(5-wd(now)+7)%7;if(m[1]&&n<7)n+=7;date=addD(now,n)}}
 if(!date){m=cut(/\s(?:en\s)?fin\sde\s(?:la\s)?semaine\s/);if(m)date=addD(now,Math.max(0,4-wd(now)))}
 if(!date){m=cut(/\s(?:a\s|le\s|en\s)?(debut|mi|fin)[- ](janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)[a-z]*\.?\s/);if(m){const mi=MO.indexOf(m[2]);date=fut(new Date(now.getFullYear(),mi,m[1]==='debut'?1:m[1]==='mi'?15:new Date(now.getFullYear(),mi+1,0).getDate()))}}
 if(!date){m=cut(/\s(?:le\s|au\s)?(debut|milieu|fin)\sdu\smois(\sprochain)?\s/);if(m){const mo=now.getMonth()+(m[2]?1:0);date=new Date(now.getFullYear(),mo,m[1]==='debut'?1:m[1]==='milieu'?15:new Date(now.getFullYear(),mo+1,0).getDate());if(date<addD(now,-1))date=new Date(now.getFullYear(),mo+1,date.getDate())}}
 if(!date){m=cut(/\s(?:le\s)?mois\sprochain\s/);if(m)date=new Date(now.getFullYear(),now.getMonth()+1,1)}
 if(!date){m=cut(/\s(?:la\s)?semaine\spro\s/);if(m)date=addD(now,7-((wd(now)+7)%7))}
 if(!date){m=cut(/\s(?:ce\s|le\s)?(lun|mar|mer|jeu|ven|sam|dim)\.?\s(?=\d)/);if(m){const i=['lun','mar','mer','jeu','ven','sam','dim'].indexOf(m[1]);date=addD(now,(i-wd(now)+7)%7)}}
 if(!date){m=cut(/\s(?:ce\s)(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s/);if(m){const i=DN.indexOf(m[1]);date=addD(now,(i-wd(now)+7)%7)}}
 if(!date){m=cut(/\sle\s(\d{1,2})(?:er)?\s(?!h)/);if(m)date=dom(+m[1])}
 let blk=null;m=cut(/\s(?:toute\s(?:la\s)?journee|journee\sentiere|toute\sla\sjournee|all\sday)\s/);if(m)blk='day';
 m=cut(/\s(?:en\s|la\s|dans\sla\s)?matinee\s/);if(m)blk=[9*60,12*60];
 m=cut(/\s(?:en\s)soiree\s/);if(m)blk=[19*60,22*60];
 m=cut(/\s(ce\s|cette\s)?nuit\s/);if(m){tod=22*60;if(!date&&m[1])date=now}
 m=cut(/\s(ce\s)?soir\s/);if(m){tod=19*60;if(!date&&m[1])date=now}
 m=cut(/\s(cet\s|l'?\s?|le\s|dans\sl'?\s?|en\s)?(apres[- ]?midi|aprem|aprem's|apm)\s/);if(m){tod=14*60}
 m=cut(/\s(ce\s|le\s|du\s)?matin\s/);if(m){tod=9*60}
 if(/\smidi\s/.test(t)&&!/\d\s*(h|:)/.test(t)){cut(/\s(a\s)?midi\s/);tod=12*60}
 /* répétition */
 const DIX=x=>DN.findIndex(d=>strip(x).startsWith(strip(d).slice(0,3)));
 m=cut(/\s(?:tous\sles|chaque)\s((?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)s?(?:\s*,\s*|\s+et\s+|\s+))+)/);if(m&&/(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)/.test(m[1])){const ds=[...m[1].matchAll(/(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)/g)].map(x=>DIX(x[1]));rep={f:'w',i:1,days:[...new Set(ds)]};const i0=Math.min(...ds.map(i=>(i-wd(now)+7)%7));date=addD(now,i0);t=' '+t+' '}
 m=cut(/\s(?:toutes\sles\s(\d|deux|trois)\ssemaines|une\ssemaine\ssur\s(deux|2|trois|3))\s/);if(m){const n=num(m[1]||m[2])||2;rep={f:'w',i:n,days:rep&&rep.days||[]}}
 m=cut(/\s(?:tous\sles\s(\d+)\sjours)\s/);if(m)rep={f:'d',i:+m[1]};
 m=cut(/\s(?:chaque\sjour|quotidien(?:nement)?|tous\sles\sjours|daily)\s/);if(m)rep={f:'d',i:1};
 m=cut(/\s(?:en\ssemaine|du\slundi\sau\svendredi|les\sjours\sde\ssemaine)\s/);if(m)rep={f:'wd',i:1};
 m=cut(/\s(?:tous\sles\smois|chaque\smois|mensuel(?:lement)?)\s/);if(m)rep={f:'m',i:1};
 m=cut(/\s(?:tous\sles\sans|chaque\sannee|annuel(?:lement)?)\s/);if(m)rep={f:'y',i:1};
 m=cut(/\s(chaque semaine|toutes les semaines|hebdo(?:madaire)?)\s/);if(m)rep={f:'w',i:1,days:rep&&rep.days||[]};
 m=cut(/\stous les (lundis|mardis|mercredis|jeudis|vendredis|samedis|dimanches)\s/);if(m){const i=DN.findIndex(x=>m[1].startsWith(strip(x)));rep={f:'w',i:1,days:[i]};date=addD(now,(i-wd(now)+7)%7)}
 if(!date){m=cut(/\s(\d{1,2})\s*(janv|fevr|mars|avr|mai|juin|juil|aout|sept|oct|nov|dec)\w*\.?\s/);if(m){const mi=['janv','fevr','mars','avr','mai','juin','juil','aout','sept','oct','nov','dec'].indexOf(m[2]);date=new Date(now.getFullYear(),mi,+m[1]);if(date<addD(now,-1))date.setFullYear(date.getFullYear()+1)}}
 if(!date){m=cut(/\s(\d{1,2})\/(\d{1,2})\s/);if(m){date=new Date(now.getFullYear(),+m[2]-1,+m[1]);if(date<addD(now,-1))date.setFullYear(date.getFullYear()+1)}}
 /* heures */
 const tm=x=>{const r=x.match(/(\d{1,2})(?:[h:](\d{2})?)?/);return(+r[1])*60+(+(r[2]||0))};
 m=cut(/\s(?:de\s|a\s|à\s)?(\d{1,2}(?:[h:]\d{0,2})?)(?:\s*(?:-|a|à|jusqu'?a|>)\s*|\s+)(\d{1,2}(?:[h:]\d{0,2})?)\s(?!min)/);
 if(m&&/[h:]/.test(m[2])){s=tm(m[1]);e=tm(m[2]);if(e===0)e=1440;else if(e<=s)e=s+e}else{if(m)t=' '+m[0]+t;m=cut(/\s(?:a\s)?(\d{1,2}[h:]\d{0,2})\s/);if(m){s=tm(m[1]);e=s+60}}
if(s==null&&rel!=null){s=rel;e=s+(st.ui.dur||60)}if(s==null&&tod!=null){s=tod;e=s+(st.ui.dur||60)}if(s==null&&blk){if(blk==='day'){const dd=date||now;s=wakeOf(dd);e=bedOf(dd)}else{s=blk[0];e=blk[1]}}
 m=cut(/\s(?:pendant|pour|duree|durant)\s(\d{1,2})h(\d{0,2})\s/);if(m&&s!=null)e=s+(+m[1])*60+(+(m[2]||0));
 m=cut(/\s(?:pendant|pour|duree|durant)\s(\d+)\s*min(?:utes?)?\s/);if(m&&s!=null)e=s+(+m[1]);
 m=cut(/\s\(?(\d{1,2})h(\d{2})\)?\s/);if(m&&s!=null&&(+m[1])*60+(+m[2])<=s)e=s+(+m[1])*60+(+m[2]);else if(m)t=' '+m[0]+t;
 m=cut(/\s\(?(\d+)\s*(h|min)\)?\s/);if(m&&s!=null)e=s+(m[2]==='h'?+m[1]*60:+m[1]);
 /* date */
 if(!date){if(cut(/\saujourd'?hui\s/))date=now;else if(cut(/\sapres[- ]demain\s/))date=addD(now,2);else if(cut(/\sdemain\s/))date=addD(now,1);}
 if(!date){m=cut(/\s(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(\s+prochain)?\s/);if(m){const i=DN.indexOf(m[1]);let n=(i-wd(now)+7)%7;if(m[2])n=7-wd(now)+i;date=addD(now,n)}}

 /* couleur */
 const words=t.trim();let best=null;st.cats.forEach(x=>{const n=strip(x.name);if(words.includes(n)&&(!best||n.length>strip(best.name).length))best=x});
 if(!best)st.cats.forEach(x=>{const n=strip(x.name).split(/\s/)[0];if(n.length>2&&new RegExp('(^|\\s)'+n.slice(0,4)).test(words)&&!best)best=x});
 if(best){c=best.id;t=t.replace(strip(best.name),' ')}
 const rest=t.replace(/\s(le|la|les|de|du|a|à|au|et|pour)\s/g,' ').replace(/\s+/g,' ').trim();
 const miss={d:!date,t:s==null,s0:s,e0:e};
 if(!date)date=st.view==='day'?anchor:now;if(s==null){s=9*60;e=s+(st.ui.dur||60)}
 {const dur=Math.max(SNAP,(e||s+60)-s);s=Math.max(START*60,Math.min(s,END*60-SNAP));e=(miss.s0!=null&&(miss.s0<START*60||miss.s0>=END*60))?s+dur:e;e=Math.max(s+SNAP,Math.min(e||s+60,END*60))}
 if(rep&&rep.f==='w'&&!rep.days.length)rep.days=[wd(date)];
 if(pdur){const [n,u]=pdur,end=u==='j'?addD(date,n-1):u==='s'?addD(date,7*n-1):addD(new Date(date.getFullYear(),date.getMonth()+n,date.getDate()),-1);if(rep)until=until||end;else if(!more.length)more=span(date,end)}
 if(rep&&until)rep.until=dkey(until);if(rep&&count)rep.count=count;
 const orig=txt.trim();let title='';if(rest){const bag={};t.trim().split(/\s+/).filter(Boolean).forEach(w=>bag[w]=(bag[w]||0)+1);const kept=orig.split(/\s+/).filter(w=>{const k=strip(w).trim();if(k&&bag[k]){bag[k]--;return true}return false});title=(kept.join(' ')||rest).replace(/^(le|la|les|de|du|à|a|au|et|pour)\s+/i,'').replace(/\s+(le|la|les|de|du|à|a|au|et)$/i,'');title=title.charAt(0).toUpperCase()+title.slice(1)}
 if(badD)title=title||'';const odd=(badD?[badD]:[]).concat(title.match(/\S*\d+\s*[h:\/.]\S*|\b\d{3,}\b/gi)||[]).filter(x=>!/^\d{4}$/.test(x));
 return{date:dkey(date),s,e,c:c||st.cur,t:best&&!rest?'':title,rep,more,miss,odd}}
function qaHelp(r,v){const out=[],sug=[],T=(r.t||'').trim()||'Moment',now=new Date(),nm=now.getHours()*60+now.getMinutes(),tk=dkey(now),m=r.miss||{};
 const base=T.replace(/\s+$/,'');
 if(r.odd&&r.odd.length)out.push('Je n’ai pas compris « '+esc(r.odd.join(' '))+' ». Écris l’heure comme 18h, 18h30 ou 18h-20h, et la date comme 20/12 ou 20 décembre.');
 const oddOn=r.odd&&r.odd.length;if(oddOn){let cl=v;r.odd.forEach(x=>cl=cl.replace(x,' '));cl=cl.replace(/\s+/g,' ').trim();sug.push(cl+' demain',cl+' samedi');if(!/\d{1,2}\s*h/i.test(cl))sug.push(cl+' demain 18h')}
 else if(m.d&&m.t){out.push('Je n’ai trouvé ni jour ni heure.');sug.push(base+' demain 18h',base+' ce soir',base+' samedi 10h')}
 else if(m.t){out.push('Pas d’heure trouvée, je mets 9h.');const dw=v.replace(/\s+$/,'');sug.push(dw+' 10h',dw+' 14h-16h',dw+' le soir')}
 else if(m.d&&r.date===tk&&r.s<nm&&!r.rep){out.push(fm(r.s)+' est déjà passé aujourd’hui.');sug.push(v.trim()+' demain')}
 if(m.s0!=null&&(m.s0<START*60||m.s0>=END*60))out.push('Ta journée va de '+START+'h à '+(END%24)+'h, j’ai ramené l’heure à '+fm(r.s)+'.');
 if(r.t&&r.t.length>16&&r.e-r.s<=45)out.push('Titre long, il sera écrit plus petit.');
 if(r.date<tk&&!r.rep)out.push('Cette date est déjà passée.');
 return {msg:out,sug:sug.filter((x,i,a)=>a.indexOf(x)===i).slice(0,3),bad:(m.d&&m.t)||!!(r.odd&&r.odd.length)}}
function qaPreview(){const v=$('qa').value.trim(),qp=$('qp');$('qa').parentNode.classList.toggle('has',!!v);if(!v){qp.classList.remove('show');return}const parts=qSplit(v);
 const line=r=>{const c=cat(r.c),d=pd(r.date),last=r.more&&r.more.length?pd(r.more.at(-1)):null;const yr=x=>x.getFullYear()!==new Date().getFullYear()?' '+x.getFullYear():'';return {c,txt:(last?`Du ${DN[wd(d)]} ${d.getDate()} ${MN[d.getMonth()]} au ${DN[wd(last)]} ${last.getDate()} ${MN[last.getMonth()]}${yr(last)}`:`${cap(DN[wd(d)])} ${d.getDate()} ${MN[d.getMonth()]}${yr(d)}`)+`, ${fm(r.s)} à ${fm(r.e)}`+(r.rep?', '+esc(repText(r.rep,r.date).toLowerCase()):'')}};
 if(parts.length>1){qp.innerHTML=parts.map(p=>{const r=parseQuick(p),L=line(r);return `<div class="row1"><span class="dot" style="background:${bg(L.c)}"></span>${esc(r.t||L.c.name)}</div><p class="hint">${L.txt}</p>`}).join('')+`<p class="hint"><b>${parts.length} moments</b>. Entrée ou touche pour tout ajouter.</p>`;qp.classList.add('show');return}
 const r=parseQuick(v),c=cat(r.c),d=pd(r.date),L=line(r),H=qaHelp(r,v);qp.classList.toggle('warn',H.bad);
 qp.innerHTML=`<div class="row1"><span class="dot" style="background:${bg(c)}"></span>${esc(r.t||c.name)}</div><p class="hint">${L.txt}.${H.bad?'':' Entrée ou touche pour ajouter.'}</p>${H.msg.length?`<p class="qmsg">${H.msg.join(' ')}</p>`:''}${H.sug.length?`<div class="qsug"><small>Tu voulais dire</small>${H.sug.map(x=>`<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}${H.bad?'<p class="hint">Touche une idée, ou Entrée pour poser quand même.</p>':''}`;qp.classList.add('show')}
$('qa').addEventListener('input',qaPreview);
$('qa').addEventListener('blur',()=>setTimeout(()=>$('qp').classList.remove('show'),150));
$('qa').addEventListener('keydown',e=>{if(e.key==='Escape'){$('qa').value='';qaPreview();$('qa').blur();document.body.classList.remove('qa-open')}if(e.key!=='Enter'&&e.keyCode!==13)return;if(e.isComposing&&!MOB())return;e.preventDefault();setTimeout(qaAdd,e.isComposing?30:0)});
$('qgo').addEventListener('pointerdown',e=>e.preventDefault());$('qgo').onclick=()=>qaAdd();$('qp').addEventListener('pointerdown',e=>{e.preventDefault();const b=e.target.closest('[data-q]');if(b){$('qa').value=b.dataset.q;qaBad='';qaPreview();chime('bulle');return}qaAdd()});
function qSplit(v){const hasT=x=>/\d{1,2}\s*(h|:|heures?)|\bmidi\b|\bminuit\b|\bsoir\b|\bmatin\b|\baprem|demain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|\d{1,2}\/\d{1,2}/i.test(x);
 let parts=v.split(/\s*(?:;|\n|\s+puis\s+|\s+ensuite\s+)\s*/).filter(Boolean),out=[];
 parts.forEach(p=>{const bits=p.split(/\s+(?:et|&)\s+/);let cur=bits[0];for(let i=1;i<bits.length;i++){if(/\d{1,2}\s*(h|:)|midi|minuit/i.test(cur)&&/\d{1,2}\s*(h|:)|midi|minuit/i.test(bits[i])&&/[a-zà-ÿ]{3,}/i.test(bits[i].replace(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|de|a|à|h)\b/gi,''))&&hasT(bits[i])){out.push(cur);cur=bits[i]}else cur+=' et '+bits[i]}out.push(cur)});return out}
let qaBad='';
function qaAdd(){const v=$('qa').value.trim();if(!v){$('qa').focus();return}const parts=qSplit(v),rs=parts.map(parseQuick);
 if(rs.length===1&&qaHelp(rs[0],v).bad&&qaBad!==v){qaBad=v;qaPreview();const q=$('qp');q.classList.remove('shake');void q.offsetWidth;q.classList.add('shake');$('qa').focus();return}qaBad='';
 for(const r of rs){const ov=overlaps(r.date,r.s,r.e,null);if(ov){toast('Déjà pris par '+(ov[2].t||cat(ov[2].c).name)+' à cette heure'+(rs.length>1?' ('+(r.t||'')+')':'')+'. Ajoute une autre heure, ex. 18h');$('qa').focus();return}}
 snap();let nid,r=rs[0];rs.forEach((x,i)=>{const id=uid();if(!i)nid=id;st.ev.push({id,date:x.date,s:x.s,e:x.e,c:x.c,t:x.t,n:'',links:[],rem:st.defRem||0,rep:x.rep,ex:[],more:x.more&&x.more.length?x.more:undefined})});save();
 const d=pd(r.date);if(!days().some(x=>dkey(x)===r.date)){dir=d>anchor?1:-1;anchor=d}render();$('qa').value='';qaPreview();if(MOB()){document.body.classList.remove('qa-open');$('qa').blur()}chime('bulle');toast(rs.length>1?rs.length+' moments posés':r.more&&r.more.length?'Posé du '+d.getDate()+' au '+pd(r.more.at(-1)).getDate()+' '+MN[pd(r.more.at(-1)).getMonth()]:'Posé '+DN[wd(d)]+' à '+fm(r.s),'',true);requestAnimationFrame(()=>{const el=document.querySelector(`.ev[data-id="${nid}"]`);el&&el.classList.add('flash')})}

/* Journal des connexions (admin) */
function authLog(){const EV={'ouverture':['Ouvre l’app','#e6f4ec','#2f7a4e'],'connectée':['Connectée','#e6f4ec','#2f7a4e'],'inscrite':['Inscrite','#efe8ff','#5b3fa0'],'code':['Code envoyé','#eef2fb','#3a5a9a'],
  'mauvais code':['Mauvais code','#fdeceb','#a53c3c'],'refus':['Refusée','#fdeceb','#a53c3c'],'non membre':['Sans parrainage','#fdeceb','#a53c3c'],'inconnu':['Adresse inconnue','#fff3e3','#94602a'],'limite':['Trop d’essais','#fff3e3','#94602a']};
 sheet(`<h3>Journal des connexions</h3><div id="alL" class="alog"><div class="wsk"><i></i><i></i><i></i></div></div><div class="acts"><button class="btn" id="alX">Fermer</button></div>`,async sh=>{sh.querySelector('#alX').onclick=close;const L=sh.querySelector('#alL');
  try{const d=await wCall('/admin/log',{});const rows=d.log||[];if(!rows.length){L.innerHTML='<p class="hint">Rien pour l’instant.</p>';return}
   let last='',h='';for(const r of rows){const t=new Date(r.at),k=t.toDateString();if(k!==last){last=k;h+=`<p class="alday">${esc(cap(t.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})))}</p>`}
    const e=EV[r.ev]||[r.ev,'var(--soft)','var(--mut)'];h+=`<div class="alr"><small>${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}</small><b>${esc(r.email||'')}</b><span style="background:${e[1]};color:${e[2]}">${esc(e[0])}${r.x?' · '+esc(r.x):''}</span></div>`}
   L.innerHTML=h}catch(x){L.innerHTML=`<p class="hint">${x&&/forbidden|auth/.test(x.message||'')?'Réservé à l’admin.':'Journal indisponible. Le serveur doit être mis à jour.'}</p>`}})}
/* Plume m’écoute : j’écris ou je dicte, Plume prépare, je valide */
function listen(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,on=false;
 sheet(`<h3>Dis‑le à Plume</h3><p class="hint" style="margin:-4px 0 12px">Par exemple « Sport jeudi 18h ».</p>
 <div class="lsn"><textarea id="lsT" rows="2" placeholder="Ce que tu veux poser…"></textarea>${SR?'<button class="lsm" id="lsM" aria-label="Dicter">'+WI.mic+'</button>':''}</div>${SR?'':'<p class="hint lsk">Pour dicter, touche le micro de ton clavier.</p>'}
 <div class="lsp" id="lsP"></div>
 <div class="acts"><button class="btn" id="lsX">Annuler</button><button class="btn pri" id="lsOk" disabled>Valider</button></div>`,sh=>{
  const T=sh.querySelector('#lsT'),P=sh.querySelector('#lsP'),OK=sh.querySelector('#lsOk'),M=sh.querySelector('#lsM');let force=false;
  const show=()=>{const v=T.value.trim();force=false;if(!v){P.innerHTML='';OK.disabled=true;OK.textContent='Valider';return}
   const rs=qSplit(v).map(parseQuick),H=rs.length===1?qaHelp(rs[0],v):{msg:[],bad:false};
   P.innerHTML=rs.map(r=>{const c=cat(r.c),d=pd(r.date),ov=overlaps(r.date,r.s,r.e,null);return `<div class="lsc"><span class="dot" style="background:${bg(c)}"></span><div><b>${esc(r.t||c.name)}</b><small>${cap(DN[wd(d)])} ${d.getDate()} ${MN[d.getMonth()]} · ${fm(r.s)} à ${fm(r.e)}${r.rep?' · '+esc(repText(r.rep,r.date).toLowerCase()):''}</small>${ov?`<em>Déjà pris par ${esc(ov[2].t||cat(ov[2].c).name)}</em>`:''}</div></div>`}).join('')+(H.msg.length?`<p class="qmsg">${H.msg.join(' ')}</p>`:'');
   OK.disabled=rs.some(r=>overlaps(r.date,r.s,r.e,null));OK.textContent=rs.length>1?'Valider les '+rs.length+' moments':'Valider';force=H.bad};
  T.oninput=show;setTimeout(()=>T.focus(),250);
  if(M&&SR){M.onclick=()=>{if(on){rec&&rec.stop();return}try{rec=new SR();rec.lang=({fr:'fr-FR',en:'en-US',es:'es-ES',de:'de-DE'})[LANG]||'fr-FR';rec.interimResults=true;rec.continuous=false;
    const base=T.value.trim();rec.onresult=e=>{let x='';for(const r of e.results)x+=r[0].transcript;T.value=(base?base+' ':'')+x;show()};rec.onend=()=>{on=false;M.classList.remove('on')};rec.onerror=ev=>{on=false;M.classList.remove('on');if(ev.error==='not-allowed')toast('Autorise le micro pour dicter.')};
    rec.start();on=true;M.classList.add('on')}catch(x){toast('La dictée n’est pas disponible ici, utilise le micro du clavier.')}}}
  sh.querySelector('#lsX').onclick=()=>{try{rec&&rec.abort()}catch(x){}close()};
  OK.onclick=()=>{const v=T.value.trim();if(!v)return;try{rec&&rec.abort()}catch(x){}close();$('qa').value=v;qaBad=force?v:'';qaAdd()}})}
/* minuteur de concentration */
let FO=null;
function focusStart(o,min){const total=min*60;FO={title:o.t||cat(o.c).name,col:bg(cat(o.c)),total,left:total,run:true,last:Date.now()};
 let el=$('focus');if(!el){el=document.createElement('div');el.id='focus';el.className='focus';document.body.appendChild(el)}
 el.innerHTML=`<div class="fring"><svg viewBox="0 0 60 60"><circle class="bgc" cx="30" cy="30" r="25"/><circle class="fg" id="fArc" cx="30" cy="30" r="25" stroke-dasharray="${2*Math.PI*25}"/></svg><span class="dot" style="background:${FO.col}"></span></div><div style="min-width:0"><b>${esc(FO.title)}</b><span id="fT"></span></div><button class="tb" id="fP" aria-label="Pause"></button><button class="tb" id="fX" aria-label="Arrêter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
 el.classList.add('show');$('fP').onclick=()=>{FO.run=!FO.run;FO.last=Date.now();fdraw()};$('fX').onclick=()=>focusEnd(false);chime('harpe');fdraw()}
function fdraw(){if(!FO)return;const m=Math.floor(FO.left/60),s=FO.left%60,C=2*Math.PI*25;$('fT').textContent=(FO.run?'':'En pause, ')+m+':'+pad(s)+' restantes';$('fArc').style.strokeDashoffset=C*(1-FO.left/FO.total);
 $('fP').innerHTML=FO.run?'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10-6.5z"/></svg>';document.title=(FO.run?'◷ ':'❚❚ ')+m+':'+pad(s)+' · '+FO.title}
function focusEnd(done){const el=$('focus');if(el)el.classList.remove('show');if(done){chime('carillon');setTimeout(()=>chime('carillon'),1600);remind('Bravo',FO.title+', c’est terminé')}FO=null;document.title=TITLE}
const TITLE=document.title;
setInterval(()=>{if(!FO||!FO.run)return;const n=Date.now(),dt=Math.floor((n-FO.last)/1000);if(dt<1)return;FO.last+=dt*1000;FO.left=Math.max(0,FO.left-dt);fdraw();if(!FO.left)focusEnd(true)},500);

$('fileBk').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.cats||!o.ev)throw 0;snap();st=o;norm();save();close();render();toast('Agenda remis','',true)}catch(x){toast('Ce fichier n’est pas une sauvegarde')}};r.readAsText(f);e.target.value=''};
/* mon espace, interactions */
function goalDlg(g){const isNew=!g;g=g?JSON.parse(JSON.stringify(g)):{id:uid(),txt:'',type:'steps',mode:'list',steps:[],n:2,per:'w',col:''};g.steps=g.steps||[];g.mode=g.mode||'list';g.n=g.n||2;g.per=g.per||'w';
 const row=x=>`<li data-s="${x.id}" class="${x.done?'on':''}"><button class="sck" data-a="tick" aria-label="Cocher">${x.done?'<svg viewBox="0 0 24 24" width="13" height="13"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button><input type="text" maxlength="80" value="${esc(x.t)}" aria-label="Étape"><button class="sx" data-a="rm" aria-label="Retirer">✕</button></li>`;
 const draw=()=>sheet(`<h3>${isNew?'Nouvel objectif':'Mon objectif'}</h3>
 <div class="f"><label for="gTx">Ce que je veux atteindre</label><input type="text" id="gTx" maxlength="90" value="${esc(g.txt)}" placeholder="${g.mode==='serie'?'Ex. Faire du sport':'Ex. Lancer ma boutique'}"></div>
 <div class="gmode" id="gMo"><button data-m="list" class="${g.mode==='list'?'on':''}"><b>Une liste</b><small>Je coche chaque étape une fois</small></button><button data-m="serie" class="${g.mode==='serie'?'on':''}"><b>Une série</b><small>Je coche chaque fois que je le fais</small></button></div>
 ${g.mode==='list'?`<div class="f"><label>Mes étapes</label><ul class="steps edit" id="gSt">${g.steps.map(row).join('')}<li class="sadd"><span class="sck"></span><input type="text" id="gNew" maxlength="80" placeholder="Ajoute une étape puis Entrée"></li></ul></div>`
 :`<div class="f"><label>Combien de fois</label><div class="gser"><div class="stp" id="gNn"><button data-d="-1" aria-label="Moins">−</button><b>${g.n} fois</b><button data-d="1" aria-label="Plus">+</button></div><div class="themes" id="gPe">${[['w','par semaine'],['m','par mois'],['t','au total']].map(([k,v])=>`<button data-p="${k}" class="${g.per===k?'on':''}">${v}</button>`).join('')}</div></div><p class="hint" style="margin-top:8px">${g.per==='t'?'Tu coches jusqu’à atteindre ton total.':'Tes cases se vident toutes seules '+(g.per==='m'?'chaque mois':'chaque lundi')+'.'}</p></div>`}
 <div class="f"><label>Couleur</label><div class="accs" id="gCol">${['',...ACCS.map(a=>a[0])].map(c=>`<button data-c="${c}" class="${(g.col||'')===c?'on':''}" style="background:${c||'conic-gradient(var(--acc) 0 50%,var(--soft) 0)'}" aria-label="${c?'Couleur':'Couleur de l’app'}"></button>`).join('')}</div></div>
 <div class="acts">${isNew?'':'<button class="btn danger l" id="gDel">Supprimer</button>'}<button class="btn" id="gNo">Annuler</button><button class="btn pri" id="gOk">${isNew?'Créer':'Enregistrer'}</button></div>`,sh=>{
  const ul=sh.querySelector('#gSt'),nw=sh.querySelector('#gNew');
  const sync=()=>{g.txt=sh.querySelector('#gTx').value;if(ul)ul.querySelectorAll('li[data-s]').forEach(li=>{const x=g.steps.find(y=>y.id===li.dataset.s);if(x)x.t=li.querySelector('input').value.trim()})};
  const addStep=()=>{if(!nw)return false;const v=nw.value.trim();if(!v)return false;const x={id:uid(),t:v,done:false};g.steps.push(x);nw.closest('li').insertAdjacentHTML('beforebegin',row(x));nw.value='';nw.focus();return true};
  if(nw)nw.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addStep()}});
  if(ul)ul.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const li=b.closest('[data-s]'),x=g.steps.find(y=>y.id===li.dataset.s);if(!x)return;
   if(b.dataset.a==='rm'){g.steps=g.steps.filter(y=>y!==x);li.remove()}else{x.done=!x.done;li.outerHTML=row(x)}};
  sh.querySelector('#gMo').onclick=e=>{const b=e.target.closest('[data-m]');if(!b||b.dataset.m===g.mode)return;sync();addStep();g.mode=b.dataset.m;draw()};
  const nn=sh.querySelector('#gNn');if(nn)nn.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;g.n=Math.max(1,Math.min(30,g.n+ +b.dataset.d));nn.querySelector('b').textContent=g.n+' fois'};
  const pe=sh.querySelector('#gPe');if(pe)pe.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;sync();g.per=b.dataset.p;draw()};
  sh.querySelector('#gTx').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();nw&&nw.focus()}});
  sh.querySelector('#gCol').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;g.col=b.dataset.c;sh.querySelectorAll('#gCol button').forEach(x=>x.classList.toggle('on',x===b))};
  sh.querySelector('#gNo').onclick=close;
  sh.querySelector('#gOk').onclick=()=>{sync();addStep();g.txt=g.txt.trim();if(!g.txt){sh.querySelector('#gTx').focus();return}g.steps=g.steps.filter(x=>x.t);snap();const i=st.goals.findIndex(x=>x.id===g.id);if(i<0)st.goals.push(g);else st.goals[i]={...st.goals[i],...g};save();close();space();toast(isNew?'Objectif créé':'Objectif modifié')};
  const d=sh.querySelector('#gDel');if(d)d.onclick=()=>{snap();st.goals=st.goals.filter(x=>x.id!==g.id);save();close();space();toast('Objectif supprimé','',true)};
  if(isNew&&!g.txt)setTimeout(()=>sh.querySelector('#gTx').focus(),60)});
 draw()}
$('gAdd').onclick=()=>goalDlg(null);
$('goal').addEventListener('click',e=>{const b=e.target.closest('[data-a]'),w=e.target.closest('[data-g]');if(!b||!w||b.tagName==='INPUT')return;const g=st.goals.find(x=>x.id===w.dataset.g);if(!g)return;
 if(b.dataset.a==='edit')return goalDlg(g);
 if(b.dataset.a==='ser'){const k=perKey(g.per||'w'),n=Math.max(1,g.n||1);g.ticks=g.ticks||{};const c=g.ticks[k]||0,j=+b.dataset.j;g.ticks[k]=j<c?j:Math.min(n,c+1);save();if(g.ticks[k]>c){chime('bulle');if(g.ticks[k]>=n)toast('Fait, bravo')}space();return}
 const li=b.closest('[data-s]'),x=li&&g.steps.find(y=>y.id===li.dataset.s);if(!x)return;
 if(b.dataset.a==='tick'){x.done=!x.done;save();if(x.done){chime('bulle');if(g.steps.every(y=>y.done))toast('Objectif atteint, bravo')}space()}
 else if(b.dataset.a==='rm'){snap();g.steps=g.steps.filter(y=>y!==x);save();space();toast('Étape retirée','',true)}});
$('goal').addEventListener('keydown',e=>{const i=e.target.closest('input[data-a=add]');if(!i||e.key!=='Enter'||e.isComposing)return;const v=i.value.trim();if(!v)return;const g=st.goals.find(x=>x.id===i.closest('[data-g]').dataset.g);g.steps=g.steps||[];g.steps.push({id:uid(),t:v,done:false});save();space();const ni=$('goal').querySelector(`[data-g="${g.id}"] input[data-a=add]`);ni&&ni.focus()});
$('energy').addEventListener('click',e=>{const d=e.target.closest('[data-k]'),v=e.target.closest('[data-v]');
 if(d){enPick=d.dataset.k;space();return}
 if(v&&enPick){st.energy[enPick]=+v.dataset.v;enPick=null;save();space()}});
$('addG').onclick=()=>sheet(`<h3>Ajouter à ma cagnotte</h3><div class="two"><div class="f"><label for="aA">Montant</label><input type="text" inputmode="decimal" id="aA" placeholder="50"></div><div class="f"><label for="aD">Date</label><input type="date" id="aD" value="${dkey(new Date())}"></div></div><div class="f"><label for="aN">Pour quoi</label><input type="text" id="aN" maxlength="50" placeholder="Set de press‑on, tirage photo…"></div><div class="acts"><button class="btn" id="aNo">Annuler</button><button class="btn acc" id="aOk">Ajouter</button></div>`,sh=>{
 sh.querySelector('#aNo').onclick=close;sh.querySelector('#aOk').onclick=()=>{const a=parseFloat($('aA').value.replace(',','.'));if(!(a>0)){$('aA').focus();return}st.gains.push({id:uid(),amt:Math.round(a*100)/100,date:$('aD').value||dkey(new Date()),note:$('aN').value.trim()});save();close();space();chime('bulle');toast('Ajouté à ta cagnotte')}});
$('gains').addEventListener('click',e=>{const x=e.target.closest('[data-g]');if(!x)return;snap();toast('Retiré de ta cagnotte','',true);st.gains=st.gains.filter(g=>g.id!==x.dataset.g);save();space()});
/* liens */
$('addL').onclick=()=>linkForm({},l=>{if(l){st.links.push(l);save();space()}close()},'Nouveau lien');
$('links').addEventListener('click',e=>{const x=e.target.closest('[data-l]');if(!x)return;e.preventDefault();st.links=st.links.filter(l=>l.id!==x.dataset.l);save();space()});

/* couleurs */
function catsDlg(only){let L=st.cats.map(c=>({...c,pat:patOf(c)})),open=null;
 const icD='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
 const icT='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
 const icCar='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M6 17v2M18 17v2M4 13l2-5a2 2 0 0 1 2-1h8a2 2 0 0 1 2 1l2 5v4H4z"/><circle cx="8" cy="14" r=".8" fill="currentColor"/><circle cx="16" cy="14" r=".8" fill="currentColor"/></svg>';
 const draw=sh=>{const box=sh.querySelector('#cl');box.innerHTML=L.filter(c=>!only||c.id===only).map((c,i)=>`<div class="crow${open===c.id?' open':''}" data-id="${c.id}">
   <div class="chead"><button class="cdot" data-a="tog" style="background:${bg(c)}" aria-label="Changer la couleur de ${esc(c.name)||'cette couleur'}"></button><input type="text" maxlength="30" value="${esc(c.name)}" placeholder="Nom, ex. Sport" data-a="name">
   <button class="cic${c.trip?' on':''}" data-a="trip" title="Ajouter ${st.travel} min de trajet avant et après" aria-label="Trajet" aria-pressed="${!!c.trip}">${icCar}</button><button class="cic" data-a="dup" title="Dupliquer" aria-label="Dupliquer">${icD}</button><button class="cic del" data-a="del" title="Supprimer" aria-label="Supprimer">${icT}</button></div>
   <label class="cloc">${icPin}<input type="text" maxlength="120" value="${esc(c.place||'')}" placeholder="Lieu habituel, facultatif (ex. 12 rue des Lilas, Strasbourg)" data-a="place"></label>
   ${open===c.id?`<div class="cedit"><div class="cpal">${PASTELS.map(h=>`<button data-a="col" data-c="${h}" class="${c.col.toLowerCase()===h?'on':''}" style="background:${h}" aria-label="Couleur ${h}"></button>`).join('')}<label class="cplus" title="Ma couleur à moi" aria-label="Ma couleur à moi"><input type="color" value="${c.col}" data-a="pick"><span>+</span></label></div>
   <div class="cpat">${[['','Uni'],['dots','Pointillés'],['stripes','Rayures']].map(([k,v])=>`<button data-a="pat" data-p="${k}" class="${(c.pat||'')===k?'on':''}"><i style="background:${bg({...c,pat:k,dot:''})}"></i>${v}</button>`).join('')}</div></div>`:''}</div>`).join('')||'<p class="hint">Aucune couleur pour l’instant.</p>'};
 sheet(`<h3>${only?'Modifier cette couleur':'Mes couleurs'}</h3><p class="hint" style="margin:-4px 0 14px">${only?'Change son nom, sa teinte, son motif. Tous ses moments suivent.':'Touche un rond pour choisir sa teinte et son motif. Ajoute un lieu pour ouvrir l’itinéraire en un geste. La petite voiture ajoute '+st.travel+' min de trajet avant et après.'}</p><div id="cl" class="clist"></div>${only?'':'<button class="btn" id="cAdd">+ Nouvelle couleur</button>'}<div class="acts"><button class="btn" id="cNo">Annuler</button><button class="btn pri" id="cOk">Enregistrer</button></div>`,sh=>{
  draw(sh);const box=sh.querySelector('#cl');
  box.addEventListener('input',e=>{const r=e.target.closest('[data-id]');if(!r)return;const c=L.find(x=>x.id===r.dataset.id);if(e.target.dataset.a==='name')c.name=e.target.value;if(e.target.dataset.a==='place')c.place=e.target.value;if(e.target.dataset.a==='pick'){c.col=e.target.value;c.dot='';r.querySelector('.cdot').style.background=bg(c)}});
  box.addEventListener('change',e=>{if(e.target.dataset.a==='pick')draw(sh)});
  box.onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.tagName==='INPUT')return;const r=b.closest('[data-id]'),c=L.find(x=>x.id===r.dataset.id),a=b.dataset.a;
   if(a==='tog')open=open===c.id?null:c.id;
   else if(a==='trip')c.trip=!c.trip;
   else if(a==='dup'){const n={...c,id:uid(),name:(c.name||'Couleur')+' 2'};L.splice(L.indexOf(c)+1,0,n);open=null;if(only)only=n.id}
   else if(a==='del'){const used=st.ev.filter(x=>x.c===c.id).length;if(used&&!b.classList.contains('sure')){b.classList.add('sure');b.title='Touche encore, '+used+' moment'+(used>1?'s':'')+' partira'+(used>1?'ont':'');toast(used+' moment'+(used>1?'s':'')+' utilise'+(used>1?'nt':'')+' cette couleur. Touche encore pour supprimer.');return}L=L.filter(x=>x!==c);if(only){sh.querySelector('#cOk').click();return}}
   else if(a==='col'){c.col=b.dataset.c;c.dot=''}
   else if(a==='pat'){c.pat=b.dataset.p;c.dot=''}
   draw(sh)};
  if(!only)sh.querySelector('#cAdd').onclick=()=>{const used=new Set(L.map(c=>c.col));const col=PASTELS.find(h=>!used.has(h))||PASTELS[0];const n={id:uid(),name:'',col,pat:'',trip:false};L.push(n);open=null;draw(sh);box.querySelector(`[data-id="${n.id}"] input[type=text]`).focus()};
  sh.querySelector('#cNo').onclick=close;
  sh.querySelector('#cOk').onclick=()=>{snap();const next=L.map(c=>({id:c.id,name:(c.name||'').trim()||'Sans nom',col:c.col,pat:c.pat||'',dot:c.dot||'',trip:!!c.trip,place:(c.place||'').trim()}));
   const ids=new Set(next.map(c=>c.id)),lost=x=>x.c!=null&&!ids.has(x.c),gone=st.ev.filter(lost).length;st.ev=st.ev.filter(x=>!lost(x));st.cats=next;if(!ids.has(st.cur))st.cur=next[0]?next[0].id:null;save();close();render();if(gone)toast(gone+' moment'+(gone>1?'s':'')+' retiré'+(gone>1?'s':''),'',true)}})}

/* sons doux, générés sur place */
let AC=null;
const SOUNDS={plume:'Plume',goutte:'Goutte',cristal:'Cristal',carillon:'Carillon',bulle:'Bulle',harpe:'Harpe',aucun:'Silence'};
try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',e=>{const d=e.data||{};if(d.type!=='plume-push')return;if(document.visibilityState==='visible'){chime();toast((d.title&&d.title!=='Plume'?d.title+' · ':'')+(d.body||'Rappel'))}})}catch(e){}
function chime(name=st.sound){if(name==='aucun')return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const t=AC.currentTime,V=(st.vol??.6)*.32;
 const note=(f,at,dur,type='sine',g=1,f2)=>{const o=AC.createOscillator(),a=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t+at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+at+dur*.6);a.gain.setValueAtTime(0,t+at);a.gain.linearRampToValueAtTime(V*g,t+at+.015);a.gain.exponentialRampToValueAtTime(.0001,t+at+dur);o.connect(a).connect(AC.destination);o.start(t+at);o.stop(t+at+dur+.05)};
 ({goutte:()=>{note(1046,0,.5,'sine',1,784);note(1568,.08,.45,'sine',.35)},
  cristal:()=>{note(1760,0,1.1,'triangle',.7);note(2637,.06,1,'sine',.35);note(2093,.18,1.2,'sine',.4)},
  carillon:()=>{[784,988,1175].forEach((f,i)=>note(f,i*.16,1.2,'sine',.8));note(1568,.5,1.4,'sine',.3)},
  bulle:()=>{note(520,0,.22,'sine',.9,980);note(880,.14,.3,'sine',.5,1320)},
  harpe:()=>{[523,659,784,1046,1318].forEach((f,i)=>note(f,i*.09,1.1,'triangle',.55))},
  plume:()=>{note(698,0,.9,'sine',.7,1047);note(1397,.12,.8,'sine',.3);note(880,.32,1.1,'sine',.55);note(1760,.4,.9,'sine',.18)}})[name]()}catch(e){}}

/* profil */
let IDB=null;(async()=>{try{const C=window.claude;if(!C||!C.use)return;const[d,u]=await Promise.all([C.use('db'),C.use('user')]);if(!d||!u)return;const id=await u.id();if(id)IDB=d.doc('ideas/'+id)}catch(e){}})();
function ideasUI(sh){let pic='';const L=st.ideas||(st.ideas=[]);
 const list=()=>{const el=sh.querySelector('#idL');el.innerHTML=L.length?'<div class="sec2">Mes idées envoyées</div>'+L.slice().reverse().map(x=>`<div class="idc">${x.img?`<img alt="" src="${x.img}">`:''}<div><p></p><small>${new Date(x.at).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})} · ${x.sent?'reçue':'en attente d’envoi'}</small></div></div>`).join(''):'';
  el.querySelectorAll('.idc p').forEach((p,i)=>p.textContent=L[L.length-1-i].t)};
 list();
 const ia=sh.querySelector('#idAll');if(ia)ia.onclick=async()=>{ia.disabled=true;ia.textContent='Chargement…';try{const docs=await window.PLUME_IDEAS();const el=sh.querySelector('#idAllL');const all=[];docs.forEach(d=>(d.list||[]).forEach(x=>all.push({...x,who:d.who||'Quelqu’un'})));all.sort((a,b)=>b.at-a.at);
  el.innerHTML=all.length?all.map(x=>`<div class="idc">${x.img&&x.img.startsWith('data:image/')?`<img alt="" src="${x.img}">`:''}<div><p></p><small></small></div></div>`).join(''):'<p class="hint">Aucune idée pour l’instant.</p>';
  el.querySelectorAll('.idc').forEach((c,i)=>{c.querySelector('p').textContent=all[i].t;c.querySelector('small').textContent=all[i].who+' · '+new Date(all[i].at).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})});ia.textContent='Actualiser'}catch(e){ia.textContent='Impossible de charger'}ia.disabled=false};
 sh.querySelector('#idPic').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{pic=await shrink(f,900);const im=sh.querySelector('#idPrev');im.src=pic;im.hidden=false;sh.querySelector('#idPicL span').textContent='Changer la capture'}catch(x){toast('Image illisible')}};
 sh.querySelector('#idGo').onclick=async()=>{const t=sh.querySelector('#idT').value.trim();if(!t&&!pic){sh.querySelector('#idT').focus();return}
  const it={t,img:pic,at:Date.now(),sent:false};L.push(it);if(L.length>12)L.splice(0,L.length-12);save();sh.querySelector('#idT').value='';pic='';const im=sh.querySelector('#idPrev');im.hidden=true;sh.querySelector('#idPicL span').textContent='Ajouter une capture';
  const ok=await sendIdeas();list();toast(ok?'Merci, ton idée est envoyée':'Idée gardée, elle partira dès que possible')}}
async function sendIdeas(){if(!IDB||!navigator.onLine)return false;try{const L=st.ideas||[];await IDB.set({who:st.name||'',list:L.slice(-12).map(x=>({t:x.t,img:x.img||'',at:x.at})),at:Date.now()});L.forEach(x=>x.sent=true);save();return true}catch(e){return false}}
addEventListener('online',()=>setTimeout(sendIdeas,1500));
function profile(sec){const synced=!!ref&&$('cloud').classList.contains('on'),u=st.ui;
 const seg=(id,opts,cur)=>`<div class="themes" id="${id}">${opts.map(([k,v])=>`<button data-v="${k}" class="${String(cur)===String(k)?'on':''}">${v}</button>`).join('')}</div>`;
 const tog=(id,on,label,hint)=>`<div class="row"><span><b>${label}</b>${hint?`<br><span class="hint">${hint}</span>`:''}</span><button class="sw3${on?' on':''}" id="${id}" role="switch" aria-checked="${on}"><i></i></button></div>`;
 const H=Array.from({length:13},(_,i)=>i+5);
 sheet(`<div class="shd"><button class="ib sback" id="sBack" aria-label="Retour aux paramètres"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button><h3 id="sTitle">Paramètres</h3></div><nav class="smenu" id="snav"><button data-s="p"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></span><span class="mt"><b>Profil</b><small>Prénom, photo, compte</small></span><span class="mc">›</span></button><button data-s="i"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.6 0-1.2-1-1.4-1-2.4 0-.9.7-1.5 1.6-1.5H16a5 5 0 0 0 5-5c0-4-4-7.5-9-7.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></svg></span><span class="mt"><b>Apparence</b><small>Thème, couleur, texte, animations</small></span><span class="mc">›</span></button><button data-s="a"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="4"/><path d="M8 3v4M16 3v4M3 10h18"/></svg></span><span class="mt"><b>Agenda</b><small>Vue, journée, trajets, fériés, couleurs, courses</small></span><span class="mc">›</span></button><button data-s="r"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg></span><span class="mt"><b>Rappels et sons</b><small>Son, volume, alertes</small></span><span class="mc">›</span></button><button data-s="d"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z"/></svg></span><span class="mt"><b>Données</b><small>Sauvegarde, export, installation</small></span><span class="mc">›</span></button><button data-s="h"><span class="mi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></span><span class="mt"><b>Idées et aide</b><small>Proposer une idée, tutoriel</small></span><span class="mc">›</span></button><p class="appv">Plume · version ${APPVER.n} · ${APPVER.d}</p></nav>
 <section id="S-p" class="sset">
 <div class="prof"><button class="av" id="pAv" aria-label="Changer ma photo">${st.avatar?`<img alt="" src="${st.avatar}">`:esc((st.name||'?')[0].toUpperCase())}</button><div style="flex:1"><div class="f" style="margin:0"><label for="sN">Prénom</label><input type="text" id="sN" maxlength="30" value="${esc(st.name)}"></div></div></div>
 ${st.avatar?'<div style="display:flex;gap:6px;justify-content:center;margin-bottom:6px"><button class="btn" id="pAvC">Recadrer</button><button class="btn danger" id="pAvX">Retirer ma photo</button></div>':''}
 ${window.PLUME_ACCOUNT?`<div class="row"><span><b>Mon compte</b><br><span class="hint">${esc(window.PLUME_ACCOUNT)}</span></span><button class="btn" id="pOut">Se déconnecter</button></div>`:''}
 ${wOK()?'<div class="row pinv" id="pInv" hidden><span><b>Mon code de parrainage</b><br><span class="hint">À donner à une amie pour qu’elle s’inscrive.</span></span><button class="btn pcode" id="pInvB"></button></div>'+(localStorage.getItem('plume-admin')?'<div class="row"><span><b>Journal des connexions</b><br><span class="hint">Qui se connecte, sur 30 jours.</span></span><button class="btn" id="pLog">Voir</button></div>':'')+'':''}
 <p class="hint">${window.PLUME_ACCOUNT?'Sauvegardé partout, même hors ligne.':synced?'Connectée à ton compte, tout te suit sur tes appareils.':'Tout est gardé sur cet appareil. Connecte‑toi à ton compte Claude pour retrouver ton agenda partout.'}</p></section>
 <section id="S-i" class="sset">
 <div class="f"><label>Langue</label><div class="themes" id="lngL">${LANGS.map(([k,v])=>`<button data-l="${k}" class="${LANG===k?'on':''}" data-nt>${v}</button>`).join('')}</div><p class="hint" style="margin-top:6px">La langue de l’app sur cet appareil.</p></div>
 <div class="f"><label>Thème</label><div class="themes" id="thm">${[['auto','Comme mon appareil'],['light','Clair'],['dark','Sombre']].map(([k,v])=>`<button data-m="${k}" class="${(st.theme||'auto')===k?'on':''}">${v}</button>`).join('')}</div></div>
 <div class="f"><label>Couleur de l’app</label><div class="accs" id="acc">${[['','Neutre'],...ACCS].map(([c,n])=>`<button data-a="${c}" class="${baseAcc()===c?'on':''}" style="background:${c||'conic-gradient(from 200deg,#ece7e2,#cdc4ca,#ece7e2)'}" aria-label="${n}" title="${n}"></button>`).join('')}<input type="color" id="accC" value="${baseAcc()||'#8a7f8c'}" aria-label="Autre couleur"></div><p class="hint" style="margin-top:6px">Ou choisis une humeur, en haut.</p></div>
 <div class="f"><label>Icône de l’app</label><div class="icos" id="icoL">${ICONS.map(([k,n,a,b,f])=>`<button data-i="${k}" class="${(st.ui.icon||'rose')===k?'on':''}" aria-label="${n}" title="${n}">${icoSvg(a,b,f)}<small>${n}</small></button>`).join('')}</div><p class="hint" style="margin-top:6px">Sur iPhone, l’icône change quand tu ajoutes à nouveau Plume à l’écran d’accueil.</p></div>
 <div class="f"><label>Zoom du calendrier</label>${seg('uFs',ZOOMS,u.fs)}<p class="hint" style="margin-top:6px">Agrandit les heures en vue Jour et Semaine.</p></div>
 <div class="f"><label>Matière</label>${seg('uSkin',[['verre','Verre liquide'],['plein','Classique']],u.skin||'plein')}</div>
 <div class="f"><label>Police</label>${seg('uFont',[['rounded','Arrondie'],['classic','Classique'],['serif','Élégante']],u.font)}</div>
 ${tog('uSc',u.smartCol!==false,'Couleurs assorties','L’app prend une teinte de ta couleur.')}
 ${tog('uMo',u.motion,'Animations','Les petits mouvements doux de l’app.')}
 ${tog('uFit',st.fit!==false,'Journée entière à l’écran','Sinon, des heures plus hautes et un défilement.')}
 ${tog('uTt',!!u.tripTime,'Heure de départ sur les trajets','Sinon, seulement la durée. L’heure reste visible en touchant le trajet.')}
 ${tog('uOv',!!u.widget,'Mini fenêtre flottante','Ton moment en cours, toujours visible.')}</section>
 <section id="S-a" class="sset">
 <div class="f"><label>Vue à l’ouverture</label>${seg('uDv',[['last','La dernière'],['auto','Selon l’écran'],['day','Jour'],['week','Semaine']],u.defView)}</div>
 <div class="f"><label>La semaine commence le</label>${seg('uWs',[[1,'Lundi'],[0,'Dimanche']],u.ws)}</div>
 ${tog('uWe',u.we,'Afficher le week‑end')}
 ${tog('uWn',u.wn,'Numéro de la semaine')}
 <div class="two"><div class="f"><label for="uSt">Début de journée</label><select id="uSt">${H.filter(h=>h<=12).map(h=>`<option value="${h}"${u.start===h?' selected':''}>${h}h</option>`).join('')}</select></div><div class="f"><label for="uEn">Fin de journée</label><select id="uEn">${[18,19,20,21,22,23,24].map(h=>`<option value="${h}"${u.end===h?' selected':''}>${h===24?'Minuit':h+'h'}</option>`).join('')}</select></div></div>
 <div class="two"><div class="f"><label for="uDu">Durée d’un nouveau moment</label><select id="uDu">${[15,30,45,60,90,120].map(v=>`<option value="${v}"${u.dur===v?' selected':''}>${fd(v)}</option>`).join('')}</select></div><div class="f"><label for="uSn">Précision du glisser</label><select id="uSn">${[5,10,15,30].map(v=>`<option value="${v}"${u.snap===v?' selected':''}>${v} min</option>`).join('')}</select></div></div>
 <div class="f"><label for="sT">Temps de trajet autour du travail</label><select id="sT">${[0,10,15,20,30,40,45,60].map(v=>`<option value="${v}"${+st.travel===v?' selected':''}>${v?v+' min':'Pas de trajet'}</option>`).join('')}</select></div>
 <div class="f"><label>Dans l’agenda</label><div class="themes" id="holT"><button data-h="on" class="${st.hol.on?'on':''}">Jours fériés</button><button data-h="am" class="${st.hol.am?'on':''}">Alsace‑Moselle</button><button data-h="key" class="${st.hol.key?'on':''}">Dates clés de l’année</button></div></div>
 <div class="row"><span><b>Mes courses</b><br><span class="hint">Ton panier et son total, dans Mon espace.</span></span><button class="btn" id="pShop">${shopOn()?'Masquer':'Afficher'}</button></div>
 <div class="row"><span><b>Extension Plume pour Chrome</b><br><span class="hint">Ajoute un produit d’un site en un clic.</span></span><button class="btn" id="pExt">Installer</button></div>
 <div class="row"><span><b>Mes couleurs</b><br><span class="hint">Renommer, changer, ajouter, supprimer.</span></span><button class="btn" id="pCats">Ouvrir</button></div></section>
 <section id="S-r" class="sset">
 <div class="f"><label>Son</label><div class="snd" id="snd">${Object.entries(SOUNDS).map(([k,v])=>`<button data-s="${k}" class="${st.sound===k?'on':''}">${v}</button>`).join('')}</div></div>
 <div class="two"><div class="f"><label for="sV">Volume</label><input type="range" id="sV" min="0.1" max="1" step="0.1" value="${st.vol??.6}" style="accent-color:var(--acc)"></div><div class="f"><label for="sR">Rappel par défaut</label><select id="sR">${[[0,'Aucun'],[10,'10 min avant'],[30,'30 min avant'],[60,'1 h avant']].map(([v,l])=>`<option value="${v}"${(st.defRem||0)==v?' selected':''}>${l}</option>`).join('')}</select></div></div>
 <div class="row"><span><b>Alertes sur l’écran</b><br><span class="hint" id="nSt">${notifState()}</span></span><button class="btn" id="nOn">${notifOK()?(PUSH?'Tester':'Activées'):'Autoriser'}</button></div></section>
 <section id="S-d" class="sset">
 <div class="row"><span><b>Calendrier Apple</b><br><span class="hint">Tes moments à venir, dans Calendrier.</span></span><button class="btn acc" id="pIcs">Exporter</button></div>
 <div class="row"><span><b>Sauvegardes automatiques</b><br><span class="hint">Une copie chaque jour, gardée 7 jours en ligne.</span></span><button class="btn acc" id="bkA">Voir</button></div>
 <div class="row"><span><b>Sauvegarde dans un fichier</b><br><span class="hint">Tout ton agenda, dans un fichier.</span></span><span style="display:flex;gap:6px"><button class="btn" id="bkS">Sauvegarder</button><button class="btn" id="bkR">Remettre</button></span></div>
 <div class="row" id="instRow" hidden><span><b>App sur ton Mac</b><br><span class="hint">Dans le Dock, avec de vraies notifications.</span></span><button class="btn" id="pInst">Installer</button></div>
 <div class="row"><span><b>Doublons</b><br><span class="hint">Fusionne les moments identiques posés deux fois.</span></span><button class="btn" id="ddp">Nettoyer</button></div>
 <div class="row"><span><b>Réinitialiser l’app</b><br><span class="hint">Tout effacer et repartir comme au premier jour.</span></span><button class="btn danger" id="rst">Réinitialiser</button></div></section>
 <section id="S-h" class="sset">
 <div class="f"><label for="idT">Une idée pour améliorer Plume ?</label><textarea id="idT" rows="4" maxlength="1200" placeholder="Ce que tu aimerais, ce qui te gêne, ce qui manque…"></textarea></div>
 <div class="idrow"><label class="btn" id="idPicL"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/></svg><span>Ajouter une capture</span><input type="file" id="idPic" accept="image/*" hidden></label><img id="idPrev" alt="" hidden><span class="sp"></span><button class="btn acc" id="idGo">Envoyer</button></div>
 <p class="hint" id="idSt" style="margin-top:8px">On la lit pour la prochaine mise à jour.</p>
 <div id="idL" class="idl"></div>${window.PLUME_ADMIN?'<button class="btn" id="idAll" style="margin-top:10px">Voir toute la boîte à idées</button><div id="idAllL" class="idl" style="margin-top:8px"></div>':''}
 <div class="row" style="margin-top:14px"><span><b>Tutoriel</b><br><span class="hint">Revoir comment tout marche, pas à pas.</span></span><button class="btn" id="pTut">Revoir</button></div>
 <div class="row"><span><b>Raccourcis clavier</b><br><span class="hint">⌘ ou Ctrl + Z revenir · ⌘ ou Ctrl + Maj + Z avancer · Ctrl + Y avancer · ⌘ ou Ctrl + Alt + plus ou moins zoomer · ⌘ ou Ctrl + K ajouter vite · ⌘ ou Ctrl + , paramètres · V flèche · P crayon · D dupliquer · E gomme · Suppr effacer · Échap fermer · ← → semaine</span></span></div></section>
 <div class="acts sfoot"><button class="btn pri" id="sOk">Terminé</button></div>`,sh=>{
  {const W=$('sheet');W.classList.add('setw');const T={p:'Profil',i:'Apparence',a:'Agenda',r:'Rappels et sons',d:'Données',h:'Idées et aide'};
   const show=k=>{W.dataset.sec=k||'';sh.querySelector('#sTitle').textContent=k?T[k]:'Paramètres';W.scrollTop=0;const sc=W.querySelector('.sheet-in')||W;sc.scrollTop=0};
   sh.querySelector('#snav').onclick=e=>{const b=e.target.closest('[data-s]');if(b)show(b.dataset.s)};sh.querySelector('#sBack').onclick=()=>show('');show(sec==='i'?'i':sec||'');ideasUI(sh)}

  const live=()=>{save();render()};
  const segOn=(id,fn)=>{sh.querySelector('#'+id).onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;sh.querySelectorAll('#'+id+' button').forEach(y=>y.classList.toggle('on',y===b));fn(b.dataset.v);live()}};
  segOn('uFs',v=>u.fs=+v);segOn('uFont',v=>u.font=v);segOn('uSkin',v=>u.skin=v);segOn('uDv',v=>u.defView=v);segOn('uWs',v=>u.ws=+v);
  const togOn=(id,fn)=>{const b=sh.querySelector('#'+id);b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-checked',on);fn(on);live()}};
  togOn('uMo',v=>u.motion=v);togOn('uSc',v=>u.smartCol=v);togOn('uTt',v=>u.tripTime=v);{const b=sh.querySelector('#uOv');b.onclick=()=>{close();widget(true)}}togOn('uFit',v=>st.fit=v);togOn('uWe',v=>u.we=v);togOn('uWn',v=>u.wn=v);
  ['uSt','uEn','uDu','uSn'].forEach(id=>sh.querySelector('#'+id).onchange=e=>{u[{uSt:'start',uEn:'end',uDu:'dur',uSn:'snap'}[id]]=+e.target.value;live()});
  sh.querySelector('#sT').onchange=e=>{st.travel=+e.target.value;live()};
  sh.querySelector('#sR').onchange=e=>{st.defRem=+e.target.value;save()};
  sh.querySelector('#sN').onchange=e=>{st.name=e.target.value.trim();save();header()};
  sh.querySelector('#pCats').onclick=()=>catsDlg();
  sh.querySelector('#pExt').onclick=()=>{close();setTimeout(shopExt,60)};
  sh.querySelector('#pShop').onclick=e=>{const S=shopSt();S.on=!shopOn();if(S.on)shopSeed(S);save();e.target.textContent=S.on?'Masquer':'Afficher';shopUI();toast(S.on?'Courses ajoutées dans Mon espace':'Courses masquées, rien n’est effacé')};
  (async()=>{try{const d=desk||(window.claude&&await window.claude.use('desktop'));if(!d||d.window)return;const s=await d.install.state();if(s==='available'||(s==='installed'&&d.install.open)){const r=sh.querySelector('#instRow');r.hidden=false;const b=sh.querySelector('#pInst');if(s==='installed')b.textContent='Ouvrir';b.onclick=()=>d.install[s==='installed'?'open':'request']().catch(()=>{})}}catch(e){}})();
  sh.querySelector('#pAv').onclick=()=>$('fileAv').click();(async()=>{const w=sh.querySelector('#pInv');if(!w)return;try{const d=await wCall('/member',{});if(d&&d.code){const b=w.querySelector('#pInvB');b.textContent=d.code.slice(0,3)+' '+d.code.slice(3)+'  ⧉';w.hidden=false;b.onclick=async()=>{const t='Rejoins‑moi sur Plume 🪶 plume-note.web.app · mon code de parrainage : '+d.code;try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);toast('Code copié')}catch(e){toast(d.code)}}}}catch(e){}})();{const b=sh.querySelector('#pLog');if(b)b.onclick=authLog}
{const o=sh.querySelector('#pOut');if(o)o.onclick=()=>window.PLUME_SIGNOUT&&window.PLUME_SIGNOUT()}
  sh.querySelector('#lngL').onclick=e=>{const b=e.target.closest('[data-l]');if(b&&b.dataset.l!==LANG)setLang(b.dataset.l)};
  sh.querySelector('#thm').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;st.theme=b.dataset.m;sh.querySelectorAll('#thm button').forEach(y=>y.classList.toggle('on',y===b));applyTheme();save()};
  {const il=sh.querySelector('#icoL');if(il)il.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;st.ui.icon=b.dataset.i;save();il.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));applyIcon(st.ui.icon);toast('Icône '+b.title.toLowerCase()+' choisie')}}
  const setAcc=c=>{st.accent=c;st.mood='';sh.querySelectorAll('#acc button').forEach(y=>y.classList.toggle('on',y.dataset.a===c));applyTheme();save()};
  sh.querySelector('#acc').onclick=e=>{const b=e.target.closest('[data-a]');if(b)setAcc(b.dataset.a)};
  sh.querySelector('#accC').oninput=e=>setAcc(e.target.value);
  {const c=sh.querySelector('#pAvC');if(c)c.onclick=async()=>{const cr=await cropSquare(st.avatar);if(cr){st.avatar=cr;save();header();profile('p')}}}
  const x=sh.querySelector('#pAvX');if(x)x.onclick=()=>{st.avatar='';save();header();profile('p')};
  sh.querySelector('#snd').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;st.sound=b.dataset.s;sh.querySelectorAll('#snd button').forEach(y=>y.classList.toggle('on',y===b));chime();save()};
  sh.querySelector('#sV').onchange=e=>{st.vol=+e.target.value;chime();save()};
  sh.querySelector('#nOn').onclick=async()=>{if(notifOK()&&PUSH){$('nSt').textContent='Envoi d’un test…';$('nOn').disabled=true;const ok=(await pushSync(true))&&(await pushTest());$('nOn').disabled=false;$('nSt').textContent=ok?'Une notification arrive dans 5 secondes.':'Le test n’est pas parti. Vérifie le réseau et réessaie.';if(ok)toast('Notification dans 5 secondes 🔔');return}askNotif(true)};
  sh.querySelector('#pIcs').onclick=()=>exportIcs();{const a=sh.querySelector('#bkA');if(a)a.onclick=()=>bkDlg()}
  sh.querySelector('#pTut').onclick=()=>{close();st.tutSpace=false;setTimeout(agendaTour,300)};
  sh.querySelector('#holT').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;st.hol[b.dataset.h]=!st.hol[b.dataset.h];b.classList.toggle('on',st.hol[b.dataset.h]);live()};
  sh.querySelector('#bkS').onclick=async()=>{const t=JSON.stringify(st);try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:'sauvegarde-agenda-'+dkey(new Date())+'.json',data:t});toast('Sauvegarde prête');return}}catch(e){if(e&&e.code==='declined')return}try{await navigator.clipboard.writeText(t);toast('Sauvegarde copiée')}catch(e){toast('Sauvegarde impossible ici')}};
  sh.querySelector('#ddp').onclick=()=>{snap();const n=dedupe();save();render();toast(n?n+' doublon'+(n>1?'s':'')+' nettoyé'+(n>1?'s':''):'Aucun doublon','',!!n)};
  sh.querySelector('#bkR').onclick=()=>$('fileBk').click();
  let armed=false;sh.querySelector('#rst').onclick=e=>{const b=e.currentTarget;if(!armed){armed=true;b.textContent='Sûre ? Touche encore';setTimeout(()=>{armed=false;b.textContent='Réinitialiser'},3000);return}snap();try{localStorage.removeItem(KEY)}catch(x){}st=fresh();save();close();location.reload()};
  sh.querySelector('#sOk').onclick=()=>{close();$('sheet').classList.remove('wide')}})}
function notifState(){if(IOS&&!STANDALONE())return 'Sur iPhone, ajoute d’abord Plume à l’écran d’accueil.';try{const p=window.Notification&&Notification.permission;return p==='granted'?(pushOn()?'Activées, même quand Plume est fermée.':'Activées quand Plume est ouverte.'):p==='denied'?'Bloquées dans ton navigateur.':'Avec un son doux, tant que l’app est ouverte.'}catch(e){return'Avec un son doux, tant que l’app est ouverte.'}}
$('av').onclick=()=>profile('p');$('gear').onclick=()=>profile();


/* tutoriel */
const TUT=[
 {t:'Bienvenue dans Plume',p:'Toute ta semaine, au même endroit.',ill:`<div class="mini" style="background:#fff;left:22%;top:26px;font-size:20px;padding:12px 16px">Bonjour</div><div class="mini" style="background:#f9c9cf;right:18%;bottom:24px;animation-delay:.6s">Boutique<br>14h à 20h</div>`,bg:'linear-gradient(135deg,#ffe3ec,#e8e3ff)'},
 {t:'Pose un moment',p:'Le crayon pose un moment. La flèche le déplace.',ill:`<div class="mini" style="background:#d6f0e2;left:20%;top:30px;width:60%;height:84px">Photo<br>9h à 11h</div>`,bg:'#f6f1eb'},
 {t:'Modifie‑le comme tu veux',p:'Touche pour ouvrir. Glisse pour déplacer. Étire pour changer l’heure.',ill:`<div class="mini" style="background:#e6dcfb;left:24%;top:22px;width:52%;height:96px">Créer<br>14h à 16h</div><div class="mini" style="background:#2b2232;color:#fff;right:10%;top:56px;animation-delay:.5s">↕ étirer</div>`,bg:'#f6f1eb'},
 {t:'Ce qui revient, posé une fois',p:'Chaque jour, chaque semaine, chaque mois.',ill:`<div class="mini" style="background:repeating-linear-gradient(135deg,#efe7dc 0 6px,#f8f3ec 6px 12px);left:24%;top:16px;width:52%;color:#a2917f">Trajet 30 min</div><div class="mini" style="background:#f9c9cf;left:24%;top:50px;width:52%;height:70px;animation-delay:.3s">Boutique · chaque semaine</div>`,bg:'#fff7f9'},
 {t:'Tes tâches en post‑its',p:'Écris, coche. Ajoute une heure pour un rappel.',ill:`<div class="mini" style="background:#fff3a8;left:16%;top:24px;font:700 20px Caveat,cursive;transform:rotate(-3deg)">Envoyer mes dispos</div><div class="mini" style="background:#ffd6e3;right:14%;bottom:20px;font:700 20px Caveat,cursive;transform:rotate(2deg);animation-delay:.6s">✓ Appeler la banque</div>`,bg:'#f6f1eb'},
 {t:'Ajoute en une phrase',p:'Écris « Musée jeudi 10h », c’est posé.',ill:`<div class="mini" style="background:#fff;left:10%;top:36px;width:80%;font-size:14px">＋ Musée jeudi 10h 18h</div><div class="mini" style="background:#e4eefc;left:22%;top:84px;animation-delay:.5s">Jeudi, 10h à 18h</div>`,bg:'#f6f1eb'},

 {t:'Des rappels tout doux',p:'Le son, le volume, le rappel par défaut.',ill:`<div class="mini" style="background:#2b2232;color:#fff;left:18%;top:46px;font-size:14px;padding:10px 14px"><svg style="width:15px;height:15px;vertical-align:-2px;margin-right:6px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/></svg>Boutique, à 14h</div>`,bg:'linear-gradient(135deg,#e8e3ff,#ffe3ec)'},
 {t:'Mon espace',p:'Tes objectifs, ton sommeil, ton carnet.',ill:`<div class="mini" style="background:#fff;left:16%;top:26px">Mon objectif · 3h sur 4h</div><div class="mini" style="background:#fff;right:16%;bottom:26px;animation-delay:.5s">Ce que je retiens</div>`,bg:'#f6f1eb'},
 {t:'Ton style',p:'Clair, sombre, et tes couleurs.',ill:`<div class="mini" style="background:#fbf7f2;left:16%;top:30px;width:30%;height:88px">Clair</div><div class="mini" style="background:#1e1922;color:#f4edf6;right:16%;top:30px;width:30%;height:88px;animation-delay:.5s">Sombre</div>`,bg:'linear-gradient(135deg,#ffe3ec,#2a2643)'},
 {t:'Calendrier Apple',p:'Ouvre le fichier, puis « Tout ajouter ».',ill:`<div class="mini" style="background:#fff;left:30%;top:30px;width:40%;height:90px;text-align:center"><span style="display:block;background:#e2557a;color:#fff;border-radius:8px;margin:-6px -9px 6px">déc.</span><span style="font-size:34px">${new Date().getDate()}</span></div>`,bg:'#fff7f9'},
 {t:'Tous tes réglages',p:'Touche la roue en haut pour les retrouver.',list:['Ta photo et ton prénom','Le thème clair, sombre ou comme ton appareil','La couleur de l’app','Le son, le volume et le rappel par défaut','Les alertes sur l’écran','Tes heures de réveil et de coucher','Le temps de trajet','Les jours fériés, ceux d’Alsace‑Moselle et les dates clés','Tes couleurs, avec le bouton +','La vue Jour ou Semaine','L’export vers Calendrier Apple','L’app sur ton Mac','La taille du texte, la police et les animations','La mini fenêtre flottante','Le début et la fin de la journée, le week‑end, le numéro de semaine','La sauvegarde de ton agenda','Revoir ce tutoriel'],bg:'#f6f1eb'}
];

/* ===== accueil guidé : premiers pas ===== */
const SUGG=[['Travail','#f9c6d9'],['Cours','#cfe0ff'],['Sport','#c9efd9'],['Créer','#e3d9ff'],['Rendez‑vous','#ffe1c2'],['Famille','#ffd6e0'],['Repos','#d9eefc'],['Perso','#fff0a8']];
const PAST=['#f9c6d9','#cfe0ff','#c9efd9','#e3d9ff','#ffe1c2','#fff0a8','#d9eefc','#ffd6e0','#e8e0d4'];
let PNAME='';(async()=>{try{const u=await window.claude?.use?.('user');if(!u)return;const me=await u.me();const id=me&&(me.id||me);let n='';if(me&&me.name)n=me.name;else if(u.profiles&&id){const ps=await u.profiles([id]);n=(ps&&ps[id]&&ps[id].name)||''}PNAME=(n||'').trim().split(/\s+/)[0]||'';if(PNAME&&!st.name&&window.onbRedraw&&onbStep===0)onbRedraw()}catch(e){}})();
let onbStep=0;window.onbRedraw=null;
const onbHead=(i,n)=>`<div class="obar">${Array.from({length:n},(_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>`;
function onboarding(){onbStep=0;const N=3;
 const draw=()=>{window.onbRedraw=draw;
  if(onbStep===0)sheet(`${onbHead(0,N)}<div class="obig">👋</div><h3>Bienvenue dans Plume</h3><p class="hint" style="margin:-4px 0 16px">Trois étapes, et c’est prêt.</p>
   <div class="prof"><button class="av" id="oAv" aria-label="Ajouter ma photo">${st.avatar?`<img alt="" src="${st.avatar}">`:'+'}</button><div style="flex:1"><div class="f" style="margin:0"><label for="oN">Ton prénom</label><input type="text" id="oN" maxlength="30" value="${esc(st.name||PNAME)}" placeholder="Ton prénom"></div></div></div>
   <p class="hint" style="margin-top:8px">Ta photo est facultative.</p>
   <div class="acts"><button class="btn acc" id="oGo">Continuer</button></div>`,sh=>{
    sh.querySelector('#oAv').onclick=()=>{const n=sh.querySelector('#oN').value.trim();if(n)st.name=n;$('fileAv').click()};
    const go=()=>{const n=sh.querySelector('#oN').value.trim();if(!n){sh.querySelector('#oN').focus();return}st.name=n;save();header();onbStep=1;draw()};
    sh.querySelector('#oGo').onclick=go;sh.querySelector('#oN').onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>sh.querySelector('#oN').focus(),80)});
  else if(onbStep===1){const has=n=>st.cats.some(c=>c.name===n);
   sheet(`${onbHead(1,N)}<h3>Tes couleurs</h3><p class="hint" style="margin:-4px 0 14px">Une couleur pour chaque partie de ta vie.</p>
   <div class="ochips" id="oC">${SUGG.map(([n,c])=>`<button data-n="${n}" data-c="${c}" class="${has(n)?'on':''}"><span class="dot" style="background:${c}"></span>${n}</button>`).join('')}${st.cats.filter(c=>!SUGG.some(x=>x[0]===c.name)).map(c=>`<button data-n="${esc(c.name)}" class="on"><span class="dot" style="background:${c.col}"></span>${esc(c.name)}</button>`).join('')}</div>
   <div class="oadd"><input type="text" id="oNew" maxlength="24" placeholder="Une autre, ex. Musée, Boutique…"><button class="btn" id="oAdd">Ajouter</button></div>
   <div class="acts"><button class="btn" id="oBack">Retour</button><button class="btn acc" id="oGo"${st.cats.length?'':' disabled'}>Continuer</button></div>`,sh=>{
    sh.querySelector('#oC').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n,i=st.cats.findIndex(c=>c.name===n);
     if(i>=0){if(st.ev.some(x=>x.c===st.cats[i].id))return toast('Cette couleur sert déjà dans ton agenda');st.cats.splice(i,1)}else st.cats.push({id:uid(),name:n,col:b.dataset.c||PAST[st.cats.length%PAST.length],trip:false});save();draw()};
    const add=()=>{const v=sh.querySelector('#oNew').value.trim();if(!v)return;if(!st.cats.some(c=>c.name===v))st.cats.push({id:uid(),name:v,col:PAST[st.cats.length%PAST.length],trip:false});save();draw();setTimeout(()=>{const x=$('oNew');x&&x.focus()},60)};
    sh.querySelector('#oAdd').onclick=add;sh.querySelector('#oNew').onkeydown=e=>{if(e.key==='Enter')add()};
    sh.querySelector('#oBack').onclick=()=>{onbStep=0;draw()};
    sh.querySelector('#oGo').onclick=()=>{if(!st.cats.length)return;st.cur=st.cats[0].id;onbStep=2;draw()}})}
  else{sheet(`${onbHead(2,N)}<h3>Ton rythme</h3><p class="hint" style="margin:-4px 0 6px">Glisse la lune et le soleil.</p><div id="oD"></div>
   <div class="acts"><button class="btn l" id="oSkip">Plus tard</button><button class="btn" id="oBack">Retour</button><button class="btn acc" id="oGo">Terminer</button></div>`,sh=>{
    let b=st.sleep.bed,w=st.sleep.wk;dial(sh.querySelector('#oD'),{bed:b,wake:w,onInput:(nb,nw)=>{b=nb;w=nw},onChange:(nb,nw)=>{b=nb;w=nw}});
    const fin=on=>{if(on){st.sleep.bed=b;st.sleep.wk=w;st.sleep.we=w;st.ui.sleepCal=true}st.onboarded=true;window.onbRedraw=null;save();close();render();setTimeout(agendaTour,350)};
    sh.querySelector('#oGo').onclick=()=>fin(true);sh.querySelector('#oSkip').onclick=()=>fin(false);sh.querySelector('#oBack').onclick=()=>{onbStep=1;draw()}})}};
 draw()}

/* bulles qui guident, posées sur l’app elle‑même */
let COACH=null;
function coach(steps,done){if(COACH)COACH.end(true);let i=0,poll=null,tgt=null,shown=0;
 const el=document.createElement('div');el.className='coach';el.setAttribute('role','dialog');const ring=document.createElement('div');ring.className='cring';document.body.append(ring,el);
 const vis=x=>x&&x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden';
 const find=s=>typeof s.sel==='function'?s.sel():document.querySelector(s.sel);
 const place=()=>{if(!tgt||!vis(tgt))return;const r=tgt.getBoundingClientRect(),p=8;
  ring.style.cssText=`left:${r.left-p}px;top:${r.top-p}px;width:${r.width+2*p}px;height:${r.height+2*p}px`;
  const bw=el.offsetWidth,bh=el.offsetHeight;let x=Math.min(Math.max(12,r.left+r.width/2-bw/2),innerWidth-bw-12),y;
  if(r.bottom+p+12+bh<innerHeight)y=r.bottom+p+12;else if(r.top-p-12-bh>0)y=r.top-p-12-bh;else{y=Math.min(Math.max(80,r.top),innerHeight-bh-16);if(r.right+p+16+bw<innerWidth)x=r.right+p+16;else if(r.left-p-16-bw>0)x=r.left-p-16-bw;else y=innerHeight-bh-16}
  el.style.left=x+'px';el.style.top=y+'px'};
 const draw=()=>{const s=steps[i];s.before&&s.before();tgt=find(s);if(!vis(tgt)){return next()}
  shown++;el.innerHTML=`<div class="cnum">${steps.length>8?'Étape '+shown:shown+' / '+steps.length}</div><b>${s.t}</b><p>${s.p}</p>${s.extra?s.extra():''}<div class="cacts"><button class="btn cskip">Passer le guide</button>${s.wait?`<span class="cwait">${s.waitTxt||'À toi de jouer'}</span>`:`<button class="btn pri cnext">${i===steps.length-1?'Terminé':'Suivant'}</button>`}</div>`;
  el.classList.remove('in');void el.offsetWidth;el.classList.add('in');
  el.querySelector('.cskip').onclick=()=>end();const n=el.querySelector('.cnext');if(n)n.onclick=next;s.bind&&s.bind(el);
  clearInterval(poll);if(s.wait)poll=setInterval(()=>{if(s.wait())next()},300);
  const r=tgt.getBoundingClientRect(),bh=el.offsetHeight,room=r.bottom+bh+40<innerHeight||r.top-bh-40>0;
  if(!room||r.top<70||r.bottom>innerHeight-40){{const T=document.querySelector('.top'),h=tgt.closest('.dlg')||!T?16:T.getBoundingClientRect().bottom+16;tgt.style.scrollMarginTop=h+'px'}tgt.scrollIntoView({block:!room||r.height>innerHeight*.6?'start':'center',behavior:'smooth'})}
  requestAnimationFrame(place);setTimeout(place,350)};
 const next=()=>{clearInterval(poll);i++;if(i>=steps.length)end();else draw()};
 const end=(silent)=>{clearInterval(poll);el.remove();ring.remove();removeEventListener('resize',place);removeEventListener('scroll',place,true);COACH=null;if(!silent)done&&done()};
 addEventListener('resize',place);addEventListener('scroll',place,true);COACH={end,place};draw()}
function goTab(t){const b=document.querySelector(`#tabs [data-t="${t}"]`);b&&b.click()}
function agendaTour(){goTab('agenda');const n0=st.ev.length,vis=x=>x&&x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden',inEd=()=>$('dlg').classList.contains('open')&&$('eT');
 const ic=t=>{const b=document.querySelector(`#pal [data-t="${t}"] svg`);return b?b.outerHTML:''};
 const leg=L=>`<div class="cleg">${L.map(([i,t,d])=>`<div><span>${i}</span><p><b>${t}</b>${d}</p></div>`).join('')}</div>`;
 const blur=()=>{const a=document.activeElement;if(a&&a.blur)a.blur()};
 coach([
  {sel:'#toolsB',t:'Ta boîte à outils',p:'Tout part d’ici. Touche ce bouton pour l’ouvrir.',wait:()=>document.body.classList.contains('tools-open'),waitTxt:'Touche le bouton'},
  {sel:'#pal',t:'Tes 4 outils',p:'Prends le <b>crayon</b> pour poser ton premier moment.',
   extra:()=>leg([[ic('sel'),'Flèche','ouvre et déplace'],[ic('pen'),'Crayon','dessine un moment'],[ic('dup'),'Dupliquer','copie un moment'],[ic('erase'),'Gomme','efface']]),
   wait:()=>tool==='pen',waitTxt:'Touche le crayon'},
  {sel:'.cols-w',t:'Ta couleur',p:'Le crayon dessine avec la couleur choisie.',
   extra:()=>leg([['<i class="cdot cfree"></i>','Éphémère','sans groupe'],[`<i class="cdot" style="background:${st.cats[0]?bg(st.cats[0]):'var(--acc)'}"></i>`,esc(st.cats[0]?st.cats[0].name:'Tes couleurs'),'touche 2 fois pour modifier'],['<i class="cdot cplus">+</i>','Nouvelle couleur','Sport, Cours…']])},
  {sel:()=>document.querySelector('.col.today')||document.querySelector('.col'),t:'Dessine ton moment',p:'Pose le doigt à l’heure de début, puis glisse jusqu’à l’heure de fin.',
   extra:()=>`<div class="cdemo" aria-hidden="true"><span>9h</span><span>10h</span><span>11h</span><i class="cdb"></i><i class="cdf">👆</i></div>`,
   wait:()=>st.ev.length>n0,waitTxt:'Glisse dans la colonne'},
  {sel:()=>inEd()?null:document.querySelector('.ev.flash')||[...document.querySelectorAll('.ev')].pop(),before:()=>{if(!inEd()){tool='sel';pal();header()}},t:'Ouvre ton moment',p:'Touche‑le pour voir ses réglages.',wait:()=>inEd(),waitTxt:'Touche ton moment'},
  {sel:'.fold[data-fid=cp]',before:blur,t:'Ses réglages',p:'Voici chaque réglage, un par un. D’abord le <b>groupe</b> et sa couleur.'},
  {sel:'#eT',before:blur,t:'Son nom',p:'Écris ce que tu fais, par exemple <b>Cours de tennis</b>.'},
  {sel:'#eL',before:blur,t:'Le lieu',p:'Facultatif. Plume t’ouvre l’itinéraire en un toucher.'},
  {sel:()=>{const e=$('eD');return e&&e.closest('.f')},before:blur,t:'Le jour',p:'Change la date ici si besoin.'},
  {sel:()=>{const e=$('eS');return e&&e.closest('.two')},before:blur,t:'L’heure',p:'Le début et la fin. Tu peux aussi étirer le moment dans l’agenda.'},
  {sel:()=>document.querySelector('.fold[data-fid=eRc]')||$('repBox'),before:blur,t:'Rappels et répétition',p:'Quand te prévenir, et quand ça revient.'},
  {sel:'#eN',before:blur,t:'Une note',p:'Ce que tu veux retenir.'},
  {sel:'#eOk',before:blur,t:'Enregistre',p:'Tu pourras tout changer plus tard.',wait:()=>!inEd(),waitTxt:'Touche Enregistrer'},
  {sel:()=>inEd()?null:document.querySelector('.ev.flash')||[...document.querySelectorAll('.ev')].pop(),before:()=>{tool='sel';pal();header()},t:'Bravo',p:'Avec la <b>flèche</b>, glisse ton moment pour le déplacer, étire‑le par le haut ou par le bas. Touche‑le pour le rouvrir.'},
  {sel:()=>vis(document.querySelector('.qrow .qa'))?document.querySelector('.qrow .qa'):$('qaB'),t:'Encore plus vite',p:'Touche ✨ et écris par exemple <b>Sport jeudi 18h</b>. Plume le place tout seul.'},
  {sel:()=>vis($('addP'))?$('addP'):document.querySelector('#tabs [data-t="tasks"]'),t:'Tes tâches',p:'Tes post‑it à cocher quand c’est fait. Le petit + en ajoute un.'},
  {sel:'#tabs [data-t="space"]',t:'Ton espace',p:'Tes objectifs, ton sommeil, ton carnet.',wait:()=>document.body.dataset.tab==='space',waitTxt:'Touche Mon espace'}
 ],()=>{st.tut=true;save();setTimeout(notifInvite,900)});
}
const GEX=[['Faire 2 séances de sport par semaine',{mode:'serie',n:2,per:'w'}],['Finaliser 2 modules de formation',{mode:'list',steps:['Module 1','Module 2']}],['Lire 1 livre ce mois‑ci',{mode:'list',steps:['Choisir le livre','Lire la moitié','Le finir']}],['Vendre mes 3 premières créations',{mode:'serie',n:3,per:'t'}]];
function spaceTour(){if(COACH&&COACH.space)return;if($('dlg').classList.contains('open')||document.querySelector('.ninv,.notifinv')){clearTimeout(spaceTour.t);spaceTour.t=setTimeout(()=>{if(document.body.dataset.tab==='space'&&!st.tutSpace)spaceTour()},900);return}if(COACH)COACH.end(true);if(document.body.dataset.tab!=='space')goTab('space');
 coach([
  {sel:'.goal',t:'Tes objectifs',p:'Deux façons de cocher. <b>Une liste</b>, chaque étape une fois, comme les modules d’une formation. <b>Une série</b>, à cocher chaque fois que tu le fais, comme 2 séances de sport par semaine. Touche un exemple pour l’essayer.',
   extra:()=>`<div class="ochips sm">${GEX.map(([t],j)=>`<button data-x="${j}" class="${st.goals.some(g=>g.txt===t)?'on':''}">${t}</button>`).join('')}</div>`,
   bind:el=>{el.querySelector('.ochips').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const[t,o]=GEX[+b.dataset.x],i=st.goals.findIndex(g=>g.txt===t);
    if(i>=0)st.goals.splice(i,1);else st.goals.push({id:uid(),txt:t,type:'steps',mode:o.mode,n:o.n||2,per:o.per||'w',ticks:{},steps:(o.steps||[]).map(x=>({id:uid(),t:x,done:false})),col:''});save();space();b.classList.toggle('on');COACH&&setTimeout(COACH.place,30)}}},
  {sel:'.goal',t:'Coche, avance',p:'Touche un rond pour cocher. Ça repart à zéro chaque lundi.'},
  {sel:()=>$('slp').closest('.card'),t:'Ton sommeil',p:'Glisse la lune et le soleil. L’arc vert, c’est l’heure idéale.'},
  {sel:'#slHab',t:'Un rythme stable',p:'Coche chaque matin à l’heure.'},
  {sel:'#slInfo',t:'En savoir plus',p:'Le (i), c’est ce que dit la science.'},
  {sel:'#carnet',t:'Mon carnet',p:'Une phrase par jour, une photo si tu veux. Glisse pour feuilleter.'}
 ],()=>{st.tutSpace=true;save();toast('Tout est prêt, à toi de jouer')});
 if(COACH)COACH.space=true;
}

/* bienvenue */
function welcome(){sheet(`<h3>Bienvenue</h3><p style="margin-bottom:14px">Ton prénom, ta photo.</p>
 <div class="prof"><button class="av" id="wAv" aria-label="Ajouter ma photo">${st.avatar?`<img alt="" src="${st.avatar}">`:'+'}</button><div style="flex:1"><div class="f" style="margin:0"><label for="wN">Prénom</label><input type="text" id="wN" maxlength="30" value="${esc(st.name)}"></div></div></div>
 <div class="f"><label>Son de tes rappels</label><div class="snd" id="wS">${Object.entries(SOUNDS).map(([k,v])=>`<button data-s="${k}" class="${st.sound===k?'on':''}">${v}</button>`).join('')}</div></div>
 <div class="acts"><button class="btn acc" id="wOk">C’est parti</button></div>`,sh=>{
  sh.querySelector('#wAv').onclick=()=>$('fileAv').click();
  sh.querySelector('#wS').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;st.sound=b.dataset.s;sh.querySelectorAll('#wS button').forEach(y=>y.classList.toggle('on',y===b));chime()};
  sh.querySelector('#wOk').onclick=()=>{st.name=$('wN').value.trim()||st.name;st.onboarded=true;save();close();render()}})}

/* Calendrier Apple (.ics) */
const icsD=(k,m)=>k.replace(/-/g,'')+'T'+pad(Math.floor(m/60)%24)+pad(m%60)+'00';
const icsE=t=>String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
async function exportIcs(){const today=dkey(new Date()),list=st.ev.filter(e=>isRec(e)?!(e.rep.until&&e.rep.until<today):e.date>=today);
 const n=new Date(),stamp=n.getUTCFullYear()+pad(n.getUTCMonth()+1)+pad(n.getUTCDate())+'T'+pad(n.getUTCHours())+pad(n.getUTCMinutes())+'00Z';
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Agenda//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+icsE('Agenda '+(st.name||''))];
 list.forEach(e=>{const c=cat(e.c),end=e.e>=1440?icsD(dkey(addD(pd(e.date),1)),0):icsD(e.date,e.e);
  L.push('BEGIN:VEVENT','UID:'+e.id+'@agenda','DTSTAMP:'+stamp,'DTSTART:'+icsD(e.date,e.s),'DTEND:'+end,'SUMMARY:'+icsE(e.t||c.name));
  const desc=[e.n,...(e.links||[]).map(l=>(l.t?l.t+' ':'')+l.u)].filter(Boolean).join('\n');if(desc)L.push('DESCRIPTION:'+icsE(desc));
  if((e.links||[])[0]&&okUrl(e.links[0].u))L.push('URL:'+e.links[0].u);
  (e.more||[]).forEach(x=>L.push('RDATE:'+icsD(x,e.s)));
  if(hasPat(e)){const r=e.rep,BD=['MO','TU','WE','TH','FR','SA','SU'];let R='RRULE:FREQ='+{d:'DAILY',wd:'WEEKLY',w:'WEEKLY',m:'MONTHLY',y:'YEARLY'}[r.f];
   if((r.i||1)>1)R+=';INTERVAL='+r.i;if(r.f==='wd')R+=';BYDAY=MO,TU,WE,TH,FR';if(r.f==='w')R+=';BYDAY='+(r.days&&r.days.length?r.days:[wd(pd(e.date))]).slice().sort().map(i=>BD[i]).join(',');
   if(r.until)R+=';UNTIL='+r.until.replace(/-/g,'')+'T235900';else if(r.count)R+=';COUNT='+r.count;L.push(R);(e.ex||[]).forEach(x=>L.push('EXDATE:'+icsD(x,e.s)))}
  remsOf(e).forEach(r=>L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsE(e.t||c.name),'TRIGGER:-PT'+r+'M','END:VALARM'));
  L.push('END:VEVENT')});
 st.posts.filter(p=>p.due&&!p.done&&p.txt).forEach(p=>{L.push('BEGIN:VTODO','UID:'+p.id+'@agenda','DTSTAMP:'+stamp,'SUMMARY:'+icsE(p.txt),p.time?'DUE:'+icsD(p.due,fromT(p.time)):'DUE;VALUE=DATE:'+p.due.replace(/-/g,''));if(p.time)L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsE(p.txt),'TRIGGER:PT0M','END:VALARM');L.push('END:VTODO')});
 L.push('END:VCALENDAR');const text=L.map(l=>l.length>74?l.match(/.{1,73}/g).join('\r\n '):l).join('\r\n');
 try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:'agenda-'+(st.name||'moi').toLowerCase()+'.ics',data:text});toast('Ouvre le fichier, puis « Tout ajouter » dans Calendrier');return}}catch(e){if(e&&e.code==='declined')return}
 try{await navigator.clipboard.writeText(text);toast('Copié, colle‑le dans un fichier .ics')}catch(e){toast('Export impossible ici')}}

/* rappels quand l'app est ouverte */
const fired=new Set((()=>{try{return JSON.parse(localStorage.getItem('plume-fired')||'[]')}catch(e){return[]}})());const fire=k=>{fired.add(k);try{localStorage.setItem('plume-fired',JSON.stringify([...fired].slice(-200)))}catch(e){}};
let desk=null;
(async()=>{try{const C=window.claude;if(!C||!C.use)return;desk=await C.use('desktop');
 if(desk&&desk.window){document.body.classList.add('mac');
  desk.window.setOptions(winOpts()).catch(()=>{});
  desk.app.dock.setIcon(drawIcon()).catch(()=>{});badge();tray()}}catch(e){}})();
function drawIcon(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,512,512);g.addColorStop(0,'#fff1f6');g.addColorStop(1,'#ece8ff');x.fillStyle=g;x.beginPath();x.roundRect(16,16,480,480,112);x.fill();
 x.save();x.translate(56,40);x.scale(3.3,3.3);const f=new Path2D('M84 14C52 18 30 44 28 78c0 6 1 12 3 17 6-3 12-8 17-14 4 5 6 10 7 15 22-12 36-36 38-62 1-8-2-16-9-20z');
 const fg=x.createLinearGradient(20,10,100,100);fg.addColorStop(0,'#ff9fc2');fg.addColorStop(1,'#a99cff');x.fillStyle=fg;x.fill(f);x.strokeStyle='#fff';x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.moveTo(78,26);x.bezierCurveTo(62,44,46,66,22,106);x.stroke();x.restore();
 return c.toDataURL('image/png')}
function drawIconOld(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#ffd0e0');g.addColorStop(1,'#d6cdfd');x.fillStyle=g;x.beginPath();x.roundRect(8,8,240,240,56);x.fill();
 x.fillStyle='#fff';x.beginPath();x.roundRect(44,52,168,160,30);x.fill();x.fillStyle='#e2557a';x.beginPath();x.roundRect(44,52,168,44,[30,30,0,0]);x.fill();
 x.fillStyle='#2b2232';x.font='800 84px ui-rounded,-apple-system,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(new Date().getDate()),128,158);
 return c.toDataURL('image/png')}
function trayIcon(){const c=document.createElement('canvas');c.width=c.height=36;const x=c.getContext('2d');x.fillStyle='#000';x.beginPath();x.roundRect(4,7,28,25,6);x.fill();x.globalCompositeOperation='destination-out';x.fillRect(4,14,28,2.5);x.beginPath();x.arc(18,23,4,0,7);x.fill();x.globalCompositeOperation='source-over';x.fillRect(10,3,3,8);x.fillRect(23,3,3,8);return c.toDataURL('image/png')}
let trayIc=null,trayKey='';
async function tray(){try{if(!desk||!desk.tray)return;const n=new Date(),nm=n.getHours()*60+n.getMinutes(),k=dkey(n);
 const today=occ(k),cur=today.find(e=>e.s<=nm&&e.e>nm),nx=today.find(e=>e.s>nm);
 const title=cur?(cur.t||cat(cur.c).name)+' jusqu’à '+fm(cur.e):nx?(nx.t||cat(nx.c).name)+' '+fm(nx.s):'Libre';
 const items=today.map(e=>({label:fm(e.s)+' à '+fm(e.e)+'  '+(e.t||cat(e.c).name),enabled:false}));
 const left=st.posts.filter(p=>!p.done&&p.txt);
 const menu=[...(items.length?items:[{label:'Rien de prévu aujourd’hui',enabled:false}]),{type:'separator'},...(left.length?[{label:left.length+' tâche'+(left.length>1?'s':'')+' à faire',enabled:false}]:[]),{label:'Ouvrir mon agenda',click:()=>desk.window.show().catch(()=>{})}];
 const key=title+JSON.stringify(menu.map(m=>m.label));if(key===trayKey)return;trayKey=key;trayIc=trayIc||trayIcon();
 await desk.tray.set({icon:trayIc,title:title.slice(0,30),toolTip:'Ton prochain moment',menu})}catch(e){}}
function badge(){try{if(desk&&desk.app){const n=st.posts.filter(p=>!p.done&&p.txt).length;desk.app.dock.setBadge(n?String(n):'').catch(()=>{})}}catch(e){}}
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=()=>!!(navigator.standalone||matchMedia('(display-mode: standalone)').matches);
const notifOK=()=>{try{return window.Notification&&Notification.permission==='granted'}catch(e){return false}};
async function showNote(title,body,tag){try{if(desk&&desk.notification){await desk.notification.show({body:title+', '+body});return true}}catch(e){}
 if(!notifOK())return false;const o={body,tag:tag||undefined,icon:'icons/icon-192.png',badge:'icons/icon-192.png',lang:'fr',renotify:!!tag};
 try{if(navigator.serviceWorker&&navigator.serviceWorker.controller){const r=await navigator.serviceWorker.ready;await r.showNotification(title,o);return true}}catch(e){}
 try{new Notification(title,o);return true}catch(e){return false}}
async function askNotif(fromUser){const set=t=>{const x=$('nSt');if(x)x.textContent=t};
 if(desk&&desk.permissions){try{const r=await desk.permissions.request(['notifications']);set(r.notifications==='granted'?'Activées sur ton Mac.':'Refusées. Tu peux les réactiver dans les permissions de l’app.');if(r.notifications==='granted')showNote('C’est prêt','Tes rappels arriveront ici, tout en douceur.')}catch(e){}return}
 if(IOS&&!STANDALONE()){sheet(`<div class="wipe"><div class="wico" style="background:color-mix(in srgb,var(--acc) 14%,transparent);color:var(--acc)">${I.bell}</div><h3>Une étape avant les rappels</h3><p class="hint">Sur iPhone, ajoute d’abord Plume à l’écran d’accueil (Partager, Sur l’écran d’accueil).</p><div class="acts"><button class="btn pri" id="nOk">J’ai compris</button></div></div>`,sh=>sh.querySelector('#nOk').onclick=close);return}
 if(!('Notification' in window)){set('Pas de notifications ici. Exporte vers Calendrier.');return}
 try{const r=await Notification.requestPermission();set(notifState());if(r==='granted'){st.ui.notifAsked=true;save();const ok=await pushSync(true);set(notifState());showNote('C’est prêt',ok?'Tes rappels arriveront ici, même app fermée.':'Tes rappels s’afficheront ici, avec un son doux.')}else if(r==='denied')set(IOS?'Bloquées. Pour les réactiver, va dans Réglages, Notifications, Plume.':'Bloquées. Tu peux les réactiver dans les réglages du site.')}catch(e){set('Ici, ton navigateur ne permet pas les notifications.')}}
/* rappels même app fermée, via le petit service Plume (Cloudflare, gratuit) */
const PUSH=window.PLUME_PUSH&&window.PLUME_PUSH.url?window.PLUME_PUSH:null;
/* ---------- Courses ---------- */
const sEur=n=>n==null||isNaN(n)?'':(Math.round(n*100)/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const SHOPW=PUSH&&PUSH.url?PUSH.url.replace(/\/sync$/,'').replace(/\/$/,''):'';

const SHOP_SITES=[['DM','https://www.dm.de/search?query='],['Lidl','https://www.lidl.fr/q/search?q='],['Leclerc','https://www.e.leclerc/recherche?q='],['Woolworth','https://woolworth.de/prospekt',1],['Penny','https://www.penny.de/angebote',1]];
const STORES=[['dm','DM'],['leclerc','Leclerc'],['lidl','Lidl'],['aldi','Aldi'],['carrefour','Carrefour'],['auchan','Auchan'],['intermarche','Intermarché'],['monoprix','Monoprix'],['action','Action'],['amazon','Amazon'],['rossmann','Rossmann'],['sephora','Sephora']];
let shopF='',shopGotOpen=false;
const SHOP_BASE=[{"n": "dmBio Huile d'olive vierge extra, 750 ml", "p": 6.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1775776295/assets/pas/images/b806c71e-612f-40e2-9e58-e584fb1a3968/dmbio-natives-olivenoel-extra", "u": "https://www.dm.de/p/d/1459848/dmbio-natives-olivenoel-extra"}, {"n": "Dein Bestes Litière agglomérante ultra, 6 l", "p": 3.25, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1785365160/assets/pas/images/c28fd8f7-0936-49e4-ab6a-adf932c949c9/dein-bestes-katzenstreu-klumpstreu-ultra", "u": "https://www.dm.de/p/d/1046431/dein-bestes-katzenstreu-klumpstreu-ultra"}, {"n": "Dein Bestes Croquettes chat sensitive volaille, 750 g", "p": 1.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747453177/assets/pas/images/d1949df3-571f-4f97-b623-01a069c48572/dein-bestes-trockenfutter-katze-sensitive-mit-gefluegel", "u": "https://www.dm.de/p/d/1574820/dein-bestes-trockenfutter-katze-sensitive-mit-gefluegel"}, {"n": "Mouson Crème hydratante, 75 ml", "p": 2.45, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747488738/assets/pas/images/db310fea-777a-4e5f-9797-d8e44b543e49/mouson-feuchtigkeitscreme-mouson", "u": "https://www.dm.de/p/d/1008271/mouson-feuchtigkeitscreme-mouson"}, {"n": "Dontodent Dentifrice Complete Care & Protect, 75 ml", "p": 1.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1774993303/assets/pas/images/582a8471-64d6-4612-8030-3eac32efee37/dontodent-zahnpasta-complete-care-und-protect", "u": "https://www.dm.de/p/d/3126805/dontodent-zahnpasta-complete-care-und-protect"}, {"n": "Oral-B Dentifrice 3D White Luxe Perfection, 75 ml", "p": 3.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1779492629/assets/pas/images/f0262433-15df-4a89-a02d-5ccca0b45e8b/oral-b-zahnpasta-3d-white-luxe-perfection", "u": "https://www.dm.de/p/d/3088278/oral-b-zahnpasta-3d-white-luxe-perfection"}, {"n": "Borotalco Déo spray Soft Flower, 150 ml", "p": 4.45, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747515410/assets/pas/images/1153dba4-4d99-4da3-a931-8a1c8b2050c9/borotalco-deospray-soft-flower", "u": "https://www.dm.de/p/d/1914782/borotalco-deospray-soft-flower"}, {"n": "Jean&Len Gel douche mangue maracuja, 250 ml", "p": 2.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1774309880/assets/pas/images/f9f33234-5d01-4d78-9b9c-18f203483546/jean-und-len-duschgel-mango-maracuja", "u": "https://www.dm.de/p/d/1409914/jean-und-len-duschgel-mango-maracuja"}, {"n": "alverde Eyeliner liquide 10 Black, 2,5 ml", "p": 2.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1747487734/assets/pas/images/2d9b8838-1120-4a59-9d3d-c4581d33098f/alverde-naturkosmetik-liquid-eyeliner-10-black", "u": "https://www.dm.de/p/d/3049864/alverde-naturkosmetik-liquid-eyeliner-10-black"}, {"n": "Zewa Papier toilette Just1 4 plis, 4 rouleaux", "p": 3.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1758499242/assets/pas/images/a0c810f5-707f-4ef7-a43e-0b899a0c664f/zewa-toilettenpapier-just1-4-lagig-4x99-blatt", "u": "https://www.dm.de/p/d/3098293/zewa-toilettenpapier-just1-4-lagig-4x99-blatt"}, {"n": "Saugstark&Sicher Essuie-tout Classic 3 plis, 4 rouleaux", "p": 2.65, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1761689963/assets/pas/images/8abc91bb-da2d-4f4a-827d-c2641a7f318b/saugstark-und-sicher-kuechentuecher-classic-3-lagig-4x64-blatt", "u": "https://www.dm.de/p/d/1556996/saugstark-und-sicher-kuechentuecher-classic-3-lagig-4x64-blatt"}, {"n": "nordesign Éponge vaisselle coco, lot de 2", "p": 2.95, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1772494024/assets/pas/images/decf7068-3dff-4160-8982-e9d9cf7b1c5a/nordesign-geschirrschwamm-kokos", "u": "https://www.dm.de/p/d/1689105/nordesign-geschirrschwamm-kokos"}, {"n": "Denkmit Liquide vaisselle citron, 1 l", "p": 0.85, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1790201068/assets/pas/images/e8514ec5-c34a-4781-81bf-d13d9d36daf0/denkmit-spuelmittel-zitronenfrische", "u": "https://www.dm.de/p/d/3158235/denkmit-spuelmittel-zitronenfrische"}, {"n": "Denkmit Lessive couleurs, 22 lavages", "p": 4.45, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1793666921/assets/pas/images/009a0d11-96de-4a1f-82d8-d8edc1e5a4db/denkmit-colorwaschmittel", "u": "https://www.dm.de/p/d/1586765/denkmit-colorwaschmittel"}, {"n": "Vernel Adoucissant Aromathérapie magnolia, 46 lavages", "p": 2.75, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1776251954/assets/pas/images/0bb28672-789a-4e97-a635-1971564faf2a/vernel-weichspueler-aromatherapie-bezaubernde-magnolie-46wl", "u": "https://www.dm.de/p/d/3119178/vernel-weichspueler-aromatherapie-bezaubernde-magnolie-46wl"}, {"n": "Denkmit Adoucissant Touch of Brazil, 40 lavages", "p": 1.25, "s": "DM", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_300,w_300/v1789083208/assets/pas/images/46526d61-b307-4c60-81c6-9531fb62e64d/denkmit-weichspueler-touch-of-brazil-40wl", "u": "https://www.dm.de/p/d/3146719/denkmit-weichspueler-touch-of-brazil-40wl"}];
function shopSeed(S){if((S.seeded||0)>=SHOP_BASE.length)return;S.seeded=SHOP_BASE.length;const t=Date.now(),gone=S.gone||[];SHOP_BASE.forEach((x,i)=>{if(!gone.includes(x.u)&&!S.items.some(y=>y.u===x.u))S.items.push({id:uid(),...x,q:1,cart:false,got:false,at:t-i})})}
function shopSt(){if(!st.shop)st.shop={items:[],key:''};const S=st.shop;if(!S.items)S.items=[];return S}
const shopOn=()=>{const S=shopSt();return S.on===undefined?(!!window.PLUME_ADMIN||/^marion/i.test((st.name||'').trim())||/marion/i.test(window.PLUME_ACCOUNT||'')):!!S.on};
function shopKey(){const S=shopSt();if(!S.key){const a=crypto.getRandomValues(new Uint8Array(18));S.key='pl'+[...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,30);save()}return S.key}
function shopTotals(){const L=shopSt().items.filter(x=>x.cart);let all=0,left=0,unk=0;const by={};L.forEach(x=>{const v=(x.p||0)*(x.q||1);if(x.p==null&&!x.got)unk++;all+=v;if(!x.got){left+=v;by[x.s||'Autre']=(by[x.s||'Autre']||0)+v}});return{all,left,unk,by,n:L.filter(x=>!x.got).reduce((a,x)=>a+(x.q||1),0)}}
let shopQ='',shopNew=null,shopRank=null;
const shopOrd=(a,b)=>a==='DM'?-1:b==='DM'?1:a.localeCompare(b,'fr');
const APPVER={n:'2.28',d:'30 déc. 2026, 17h22'};
const SIMC=new Map();
const shopPic=x=>x.img?`<img alt="" src="${esc(x.img)}" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('i'),{className:'noimg',textContent:'🛍️'}))">`:'<i class="noimg">🛍️</i>';
function shopRow(x){return `<li class="sitem${x.got?' got':''}${shopNew===x.id?' snew':''}" data-i="${x.id}"><button class="sck" data-a="got" aria-label="${x.got?'Remettre dans le panier':'Marquer acheté'}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button><div class="spic" data-a="edit">${shopPic(x)}</div><div class="sinfo" data-a="edit"><b>${esc(x.n)}</b><small>${x.p!=null?sEur(x.p)+' l’unité':'<span class="sneed" data-a="price">Prix à inscrire</span>'}</small></div><div class="sctl">${x.got?'':`<div class="sqty"><button data-a="minus" aria-label="${(x.q||1)<=1?'Retirer du panier':'Un de moins'}">−</button><span>${x.q||1}</span><button data-a="plus" aria-label="Un de plus">+</button></div>`}<b class="ssum">${x.p!=null?sEur(x.p*(x.q||1)):'–'}</b></div></li>`}
let shopAnc=null;
function shopUI(){const C=$('shopC');if(!C)return;const S=shopSt(),on=shopOn();C.hidden=!on;if(!on)return;if((S.seeded||0)<SHOP_BASE.length){shopSeed(S);save()}
 const ancSel=shopAnc;shopAnc=null;const ancEl=ancSel&&C.querySelector(ancSel),ancY=ancEl?ancEl.getBoundingClientRect().top:0;
 const y=scrollY,foc=document.activeElement&&document.activeElement.id==='shQ',ss=foc?[$('shQ').selectionStart,$('shQ').selectionEnd]:null;
 const T=shopTotals(),stores=[...new Set(S.items.map(x=>x.s||'Autre'))].sort(shopOrd);if(shopF&&!stores.includes(shopF))shopF='';
 const F=x=>!shopF||(x.s||'Autre')===shopF,q=strip(shopQ.trim()),Q=x=>!q||strip(x.n+' '+(x.s||'')).includes(q);
 const cart=S.items.filter(x=>x.cart&&!x.got&&F(x)),got=S.items.filter(x=>x.cart&&x.got&&F(x)),lib=S.items.filter(x=>F(x)&&Q(x));if(!shopRank){shopRank=new Map([...S.items].sort((a,b)=>(b.used||0)-(a.used||0)||b.at-a.at).map((x,i)=>[x.id,i]))}lib.sort((a,b)=>(shopRank.has(a.id)?shopRank.get(a.id):-1-a.at/1e13)-(shopRank.has(b.id)?shopRank.get(b.id):-1-b.at/1e13));
 const groups={};cart.forEach(x=>(groups[x.s||'Autre']=groups[x.s||'Autre']||[]).push(x));const gk=Object.keys(groups).sort(shopOrd);
 const allGot=!cart.length&&got.length;
 C.innerHTML=`<h2>Mes courses <span class="sp"></span><button class="ib" id="shExt" aria-label="Ajouter depuis Chrome" title="Ajouter depuis Chrome"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></button><button class="btn" id="shAdd" style="min-height:34px;padding:6px 12px;background:var(--glass)">+ Article</button></h2>
 ${T.n||allGot?`<div class="stot${T.n?'':' z'}"><div class="stl"><small>${allGot?'Tout est acheté':'Mon panier'}</small><b>${sEur(allGot?T.all:T.left)}</b></div><div class="str"><small>${T.n?T.n+' article'+(T.n>1?'s':''):allGot?got.length+' produit'+(got.length>1?'s':'')+' achetés':'vide'}${T.unk?' · '+T.unk+' sans prix':''}</small>${T.all>T.left&&!allGot?`<small>${sEur(T.all-T.left)} déjà dans le sac</small>`:''}</div>${gk.length>1||Object.keys(T.by).length>1?`<div class="sby">${Object.entries(T.by).sort((a,b)=>shopOrd(a[0],b[0])).map(([k,v])=>`<span>${esc(k)} ${sEur(v)}</span>`).join('')}</div>`:''}</div>`:''}
 ${T.n?`<button class="btn slivego" id="shLive"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20.5" r="1"/><circle cx="17" cy="20.5" r="1"/></svg>Mode magasin, je coche en direct</button>`:''}
 ${shopListsHTML(S)}
 ${cart.length?gk.map(k=>`${gk.length>1?`<h4 class="sgh">${esc(k)}<small>${groups[k].reduce((a,x)=>a+(x.q||1),0)} · ${sEur(groups[k].reduce((a,x)=>a+(x.p||0)*(x.q||1),0))}</small></h4>`:''}<ul class="slist">${groups[k].map(shopRow).join('')}</ul>`).join(''):allGot?'':`<p class="sempty">Panier vide. Touche un produit plus bas pour l’ajouter.</p>`}
 ${got.length?`<details class="sgot"${shopGotOpen||allGot?' open':''}><summary>Dans le sac <span>${got.length}</span></summary><ul class="slist">${got.map(shopRow).join('')}</ul></details>`:''}
 ${S.items.some(x=>x.cart)?`<button class="btn sdone${allGot?' fin':''}" id="shDone">${allGot?'Courses terminées ✓':'Vider le panier'}</button>`:''}
 <div class="slibw"><h3 class="slibh">Mes produits <small>${S.items.length}</small></h3>
 <form class="sdm" id="shDm" role="search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" id="shQ" value="${esc(shopQ)}" placeholder="Chercher un produit" enterkeyhint="search" autocomplete="off"></form>
 <div class="ssites"><small>${shopQ.trim()?'Chercher « '+esc(shopQ.trim())+' » sur':'Sites'}</small>${SHOP_SITES.map(([n,u,pr])=>`<a class="ssite" href="${pr?u:u+encodeURIComponent(shopQ.trim())}" target="_blank" rel="noopener"${pr?' title="Prospekt, pas de recherche en ligne"':''}>${n}${pr?' <i>prospekt</i>':''} ↗</a>`).join('')}</div>
 ${stores.length>1?`<div class="sstores">${['',...stores].map(s=>`<button data-f="${esc(s)}" class="${shopF===s?'on':''}">${s?esc(s):'Tous'}</button>`).join('')}</div>`:''}
 ${lib.length?`<div class="slib">${lib.map(x=>`<button class="stile${x.cart&&!x.got?' inc':''}" data-i="${x.id}" aria-label="${x.cart&&!x.got?'Enlever '+esc(x.n)+' du panier':'Mettre '+esc(x.n)+' au panier'}">${shopPic(x)}<i class="splus">${x.cart&&!x.got?'✓'+((x.q||1)>1?' ×'+x.q:''):'+'}</i><span>${esc(x.n)}</span><small>${x.p!=null?sEur(x.p):''}${x.p!=null&&stores.length>1?' · ':''}${stores.length>1?esc(x.s||''):''}</small></button>`).join('')}</div><p class="hint stip">Touche pour ajouter. Appui long pour modifier.</p>`:q?`<p class="sempty">Rien de tel dans tes produits. Cherche‑le sur un site ci‑dessus, ou <button class="lnkb" id="shAddQ">ajoute‑le</button>.</p>`:`<p class="sempty">Ajoute ton premier produit avec + Article.</p>`}</div>`;
 C.querySelectorAll('img[src]').forEach(im=>{const k=(im.closest('.sitem')?'r':'t')+im.getAttribute('src'),o=SIMC.get(k);if(o&&o!==im&&!o.isConnected&&o.complete&&o.naturalWidth){im.replaceWith(o)}else SIMC.set(k,im)});
 shopNew=null;if(foc){const i=$('shQ');i.focus({preventScroll:true});try{i.setSelectionRange(ss[0],ss[1])}catch(e){}}
 if(Math.abs(scrollY-y)>1)scrollTo({top:y,behavior:'instant'});const a2=ancSel&&C.querySelector(ancSel);if(a2){const d=a2.getBoundingClientRect().top-ancY;if(Math.abs(d)>1)scrollTo({top:scrollY+d,behavior:'instant'})}}
function shopListsHTML(S){const L=S.lists||[];const tot=l=>l.items.reduce((a,r)=>{const x=S.items.find(i=>i.id===r.id);return a+(x&&x.p!=null?x.p*r.q:0)},0);
 return `<div class="slists"><div class="slh"><small>Mes listes</small></div><div class="slrow">${L.map(l=>{const n=l.items.filter(r=>S.items.some(i=>i.id===r.id)).length;return `<div class="slst" data-l="${l.id}"><button class="slgo" data-a="lgo"><b>${esc(l.n)}</b><small>${n} produit${n>1?'s':''} · ${sEur(tot(l))}</small><i>Au panier</i></button><button class="sled" data-a="led" aria-label="Modifier la liste ${esc(l.n)}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></div>`}).join('')}<button class="slst snewl" id="shList"><b>+ Nouvelle liste</b><small>ex. Courses du mois</small></button></div></div>`}
function shopListAdd(l){const S=shopSt();snap();let n=0;l.items.forEach(r=>{const x=S.items.find(i=>i.id===r.id);if(!x)return;if(x.cart&&!x.got)x.q=Math.max(x.q||1,r.q);else{x.cart=true;x.got=false;x.q=r.q}x.used=(x.used||0)+1;n++});save();shopUI();chime('bulle');toast(n?l.n+' au panier, '+n+' produit'+(n>1?'s':''):'Cette liste est vide','',!!n)}
function shopListEdit(l){const S=shopSt(),isNew=!l;l=l?JSON.parse(JSON.stringify(l)):{id:uid(),n:'',items:[]};const sel=new Map(l.items.map(r=>[r.id,r.q]));
 const all=[...S.items].sort((a,b)=>shopOrd(a.s||'Autre',b.s||'Autre')||a.n.localeCompare(b.n,'fr'));
 const rows=()=>all.map(x=>{const q=sel.get(x.id)||0;return `<li class="lpk${q?' on':''}" data-i="${x.id}"><button class="lpc" data-a="tog" aria-label="${q?'Retirer':'Ajouter'}">${q?'✓':''}</button><span class="spic">${shopPic(x)}</span><span class="lpn" data-a="tog"><b>${esc(x.n)}</b><small>${esc(x.s||'')}${x.p!=null?' · '+sEur(x.p):''}</small></span>${q?`<span class="sqty"><button data-a="m">−</button><span>${q}</span><button data-a="p">+</button></span>`:''}</li>`}).join('');
 const sum=()=>{let t=0,c=0;sel.forEach((q,id)=>{const x=S.items.find(i=>i.id===id);if(x){c++;if(x.p!=null)t+=x.p*q}});return c+' produit'+(c>1?'s':'')+' · '+sEur(t)};
 sheet(`<h3>${isNew?'Nouvelle liste':'Modifier la liste'}</h3><div class="f"><label for="lN">Nom</label><input type="text" id="lN" maxlength="40" value="${esc(l.n)}" placeholder="Courses du mois"></div>
 <div class="lpbar"><small id="lSum">${sum()}</small>${S.items.some(x=>x.cart&&!x.got)?'<button class="lnkb" id="lCart">Prendre mon panier actuel</button>':''}</div>
 <ul class="lpl" id="lPk">${rows()}</ul>
 <div class="acts">${isNew?'':'<button class="btn danger l" id="lDel">Supprimer</button>'}<button class="btn pri" id="lOk">Enregistrer</button></div>`,sh=>{
  const pk=sh.querySelector('#lPk'),re=()=>{const y=pk.scrollTop;pk.innerHTML=rows();pk.scrollTop=y;sh.querySelector('#lSum').textContent=sum()};
  pk.onclick=e=>{const li=e.target.closest('.lpk'),a=e.target.closest('[data-a]');if(!li||!a)return;const id=li.dataset.i,q=sel.get(id)||0;
   if(a.dataset.a==='tog'){if(q)sel.delete(id);else sel.set(id,1)}if(a.dataset.a==='p')sel.set(id,Math.min(99,q+1));if(a.dataset.a==='m'){if(q<=1)sel.delete(id);else sel.set(id,q-1)}re()};
  const lc=sh.querySelector('#lCart');if(lc)lc.onclick=()=>{S.items.filter(x=>x.cart&&!x.got).forEach(x=>sel.set(x.id,x.q||1));re()};
  sh.querySelector('#lOk').onclick=()=>{const n=sh.querySelector('#lN').value.trim();if(!n){sh.querySelector('#lN').focus();return}if(!sel.size){toast('Choisis au moins un produit');return}
   snap();l.n=n;l.items=[...sel].map(([id,q])=>({id,q}));S.lists=S.lists||[];const i=S.lists.findIndex(x=>x.id===l.id);if(i>=0)S.lists[i]=l;else S.lists.push(l);save();close();shopUI();toast(isNew?'Liste « '+n+' » créée':'Liste enregistrée')};
  if(!isNew)sh.querySelector('#lDel').onclick=()=>{snap();S.lists=(S.lists||[]).filter(x=>x.id!==l.id);save();close();shopUI();toast('Liste supprimée','',true)};
  if(isNew)setTimeout(()=>sh.querySelector('#lN').focus(),60)})}
let shopLiveF='',wakeL=null;
async function shopWake(on){try{if(on&&'wakeLock' in navigator&&!wakeL){wakeL=await navigator.wakeLock.request('screen');wakeL.addEventListener('release',()=>wakeL=null)}if(!on&&wakeL){await wakeL.release();wakeL=null}}catch(e){}}
function shopLive(){let L=$('shopLive');if(!L){L=document.createElement('div');L.id='shopLive';L.setAttribute('role','dialog');L.setAttribute('aria-label','Mode magasin');document.body.appendChild(L);
  L.addEventListener('click',e=>{const S=shopSt(),t=e.target;
   if(t.closest('#lvX')){shopLiveClose();return}
   if(t.closest('#lvFin')){snap();S.items.forEach(x=>{if(x.cart){x.cart=false;x.got=false;x.q=1}});save();shopLiveClose();shopUI();chime('bulle');toast('Courses terminées, bravo','',true);return}
   const f=t.closest('[data-lf]');if(f){shopLiveF=f.dataset.lf;shopLiveDraw();return}
   const r=t.closest('.lvi');if(r){const x=S.items.find(i=>i.id===r.dataset.i);if(!x)return;snap();x.got=!x.got;if(x.got){x.used=(x.used||0)+1;chime('bulle')}try{navigator.vibrate&&navigator.vibrate(x.got?[10,40,10]:8)}catch(_){}save();r.classList.add(x.got?'pop':'unpop');setTimeout(()=>{shopLiveDraw();shopUI()},x.got?260:0)}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('shopLive')&&$('shopLive').classList.contains('on'))shopWake(true)})}
 shopLiveDraw();L.classList.add('on');document.body.classList.add('live-on');shopWake(true);history.pushState({live:1},'');}
function shopLiveClose(){const L=$('shopLive');if(!L)return;L.classList.remove('on');document.body.classList.remove('live-on');shopWake(false);if(history.state&&history.state.live)history.back()}
addEventListener('popstate',()=>{const L=$('shopLive');if(L&&L.classList.contains('on')){L.classList.remove('on');document.body.classList.remove('live-on');shopWake(false)}});
function shopLiveDraw(){const L=$('shopLive');if(!L)return;const S=shopSt(),all=S.items.filter(x=>x.cart),stores=[...new Set(all.map(x=>x.s||'Autre'))].sort(shopOrd);if(shopLiveF&&!stores.includes(shopLiveF))shopLiveF='';
 const F=x=>!shopLiveF||(x.s||'Autre')===shopLiveF,todo=all.filter(x=>!x.got&&F(x)),done=all.filter(x=>x.got&&F(x));
 const left=all.filter(x=>!x.got).reduce((a,x)=>a+(x.p||0)*(x.q||1),0),paid=all.filter(x=>x.got).reduce((a,x)=>a+(x.p||0)*(x.q||1),0),n=all.length,k=all.filter(x=>x.got).length;
 const row=x=>`<li class="lvi${x.got?' got':''}" data-i="${x.id}"><span class="lvck"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span class="spic">${shopPic(x)}</span><span class="lvt"><b>${esc(x.n)}</b><small>${(x.q||1)>1?'<em>× '+x.q+'</em> ':''}${x.p!=null?sEur(x.p*(x.q||1)):''}${stores.length>1&&!shopLiveF?' · '+esc(x.s||''):''}</small></span></li>`;
 L.innerHTML=`<div class="lvh"><button class="ib" id="lvX" aria-label="Fermer le mode magasin"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="lvtt"><small>En magasin</small><b>${k} / ${n} dans le sac</b></div><div class="lvsum"><small>Reste</small><b>${sEur(left)}</b></div></div>
 <div class="lvbar"><i style="width:${n?Math.round(k/n*100):0}%"></i></div>
 ${stores.length>1?`<div class="lvst">${['',...stores].map(s=>`<button data-lf="${esc(s)}" class="${shopLiveF===s?'on':''}">${s?esc(s):'Tout'}</button>`).join('')}</div>`:''}
 <div class="lvbody"><ul class="lvl">${todo.map(row).join('')}</ul>${!todo.length?`<div class="lvdone"><b>${k===n?'Tout est dans le sac 🎉':'Rien ici'}</b><small>${k===n?'Total payé '+sEur(paid):''}</small>${k===n?'<button class="btn pri" id="lvFin">Courses terminées</button>':''}</div>`:''}${done.length?`<p class="lvdh">Dans le sac · ${done.length}</p><ul class="lvl">${done.map(row).join('')}</ul>`:''}</div>
 <p class="lvtip">Touche pour cocher. L’écran reste allumé.</p>`}
/* photo glissée ou collée : fichier, image copiée, ou lien d'image d'un autre site */
async function imgFrom(dt){if(!dt)return null;try{
 const fs=[...(dt.files||[])].filter(f=>/^image\//.test(f.type));if(fs[0])return await shrink(fs[0],240);
 for(const it of [...(dt.items||[])]){if(it.kind==='file'&&/^image\//.test(it.type)){const f=it.getAsFile();if(f)return await shrink(f,240)}}
 const h=dt.getData&&dt.getData('text/html');if(h){const m=h.match(/<img[^>]+src=["']([^"']+)["']/i);if(m&&/^https:\/\//.test(m[1]))return m[1].replace(/&amp;/g,'&')}
 const u=((dt.getData&&(dt.getData('text/uri-list')||dt.getData('text/plain')))||'').split(/\s+/).find(x=>/^https:\/\/\S+$/.test(x));if(u)return u}catch(e){}return null}
async function imgClip(){try{if(!navigator.clipboard||!navigator.clipboard.read)return null;const L=await navigator.clipboard.read();
 for(const it of L){const t=it.types.find(y=>/^image\//.test(y));if(t){const b=await it.getType(t);return await shrink(new File([b],'p',{type:t}),240)}
  if(it.types.includes('text/plain')){const u=(await (await it.getType('text/plain')).text()).trim();if(/^https:\/\/\S+$/.test(u))return u}}}catch(e){}return null}
function shopEdit(x,pre,fromCart,preImg,focP){const isNew=!x;x=x||{id:uid(),n:pre||'',p:null,s:shopF||'DM',img:'',u:'',q:1,cart:true,got:false,at:Date.now()};if(preImg)x={...x,img:preImg};
 const opts=[...new Set(['DM','Lidl','Leclerc','Woolworth','Penny',...shopSt().items.map(i=>i.s).filter(Boolean)])];
 sheet(`<div id="sEdW"><h3>${isNew?'Nouvel article':'Modifier'}</h3><div class="sedp"><button type="button" class="sedi" id="sPic" aria-label="Changer la photo">${x.img?`<img alt="" src="${esc(x.img)}" referrerpolicy="no-referrer">`:'<i class="noimg">📷</i>'}</button><div class="f" style="flex:1;margin:0"><label for="sN">Produit</label><textarea id="sN" rows="2" maxlength="120" placeholder="Ex. Balea shampoing">${esc(x.n)}</textarea></div></div><p class="sedh">Glisse ou colle une photo ici. <button type="button" class="lnkb" id="sPaste">Coller</button></p>
 <div class="two"><div class="f"><label for="sP">Prix (€)</label><input type="text" id="sP" inputmode="decimal" value="${x.p!=null?String(x.p).replace('.',','):''}" placeholder="À inscrire"${x.p==null&&!isNew?' class="need"':''}></div><div class="f"><label>Magasin</label><input type="text" id="sS" maxlength="40" value="${esc(x.s||'')}" autocomplete="off"></div></div>
 <div class="schips" id="sSc">${opts.map(o=>`<button type="button" data-s="${esc(o)}" class="${(x.s||'')===o?'on':''}">${esc(o)}</button>`).join('')}</div>
 <div class="f"><label for="sU">Lien du produit <span class="hint">facultatif</span></label><input type="url" id="sU" value="${esc(x.u||'')}" placeholder="https://"></div>
 <div class="acts">${isNew?'':fromCart&&x.cart?'<button class="btn l" id="sOut">Retirer du panier</button>':'<button class="btn danger l" id="sDel">Supprimer de mes produits</button>'}${x.u?'<a class="btn" href="'+esc(x.u)+'" target="_blank" rel="noopener">Voir ↗</a>':''}<button class="btn pri" id="sOk">${isNew?'Ajouter au panier':'Enregistrer'}</button></div></div>`,sh=>{
  let img=x.img;const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.onchange=async()=>{const f=fi.files[0];if(!f)return;try{img=await shrink(f,240);sh.querySelector('#sPic').innerHTML=`<img alt="" src="${img}">`}catch(e){toast('Image illisible')}};
  sh.querySelector('#sPic').onclick=()=>fi.click();
  const setI=v=>{if(!v){toast('Pas de photo à coller');return}img=v;sh.querySelector('#sPic').innerHTML=`<img alt="" src="${esc(v)}" referrerpolicy="no-referrer">`;toast('Photo ajoutée')};
  sh.querySelector('#sPaste').onclick=async()=>setI(await imgClip());
  const W=sh.querySelector('#sEdW');W.addEventListener('paste',async e=>{const dt=e.clipboardData;if(!dt)return;const hasImg=[...(dt.items||[])].some(i=>i.kind==='file'&&/^image\//.test(i.type));const t=(dt.getData('text/plain')||'').trim();
   if(!hasImg&&!(e.target.id!=='sU'&&/^https:\/\/\S+\.(jpe?g|png|webp|gif|avif)(\?\S*)?$/i.test(t)))return;e.preventDefault();setI(await imgFrom(dt))});
  W.addEventListener('dragover',e=>{e.preventDefault();W.classList.add('sdrop')});W.addEventListener('dragleave',e=>{if(!W.contains(e.relatedTarget))W.classList.remove('sdrop')});
  W.addEventListener('drop',async e=>{e.preventDefault();W.classList.remove('sdrop');setI(await imgFrom(e.dataTransfer))});
  sh.querySelector('#sSc').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;sh.querySelector('#sS').value=b.dataset.s;sh.querySelectorAll('#sSc button').forEach(y=>y.classList.toggle('on',y===b))};
  sh.querySelector('#sS').oninput=e=>sh.querySelectorAll('#sSc button').forEach(y=>y.classList.toggle('on',y.dataset.s===e.target.value.trim()));
  sh.querySelector('#sN').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();sh.querySelector('#sP').focus()}};
  sh.querySelector('#sOk').onclick=()=>{const n=sh.querySelector('#sN').value.replace(/\s+/g,' ').trim();if(!n){sh.querySelector('#sN').focus();return}const pv=sh.querySelector('#sP').value.replace(/[^\d,.]/g,'').replace(',','.');
   snap();Object.assign(x,{n,p:pv===''||isNaN(+pv)?null:Math.round(+pv*100)/100,s:sh.querySelector('#sS').value.trim()||'Autre',u:/^https?:\/\//.test(sh.querySelector('#sU').value.trim())?sh.querySelector('#sU').value.trim():'',img});if(isNew){shopSt().items.unshift(x);shopNew=x.id;shopQ=''}save();close();shopUI();if(isNew){chime('bulle');toast('Ajouté au panier')}};
  const so=sh.querySelector('#sOut');if(so)so.onclick=()=>{snap();x.cart=false;x.got=false;x.q=1;save();close();shopUI();toast(x.n.split(',')[0]+' retiré du panier, il reste dans Mes produits','',true)};
  if(!isNew&&sh.querySelector('#sDel'))sh.querySelector('#sDel').onclick=()=>{snap();const S=shopSt();if(x.u){S.gone=S.gone||[];if(!S.gone.includes(x.u))S.gone.push(x.u)}S.items=S.items.filter(i=>i!==x);save();close();shopUI();toast('Supprimé de Mes produits','',true)};
  if(focP)setTimeout(()=>sh.querySelector('#sP').focus(),80);else if(isNew)setTimeout(()=>sh.querySelector('#sN').focus(),60)})}
let shopOs=/Mac|iPhone|iPad/.test((navigator.platform||'')+' '+navigator.userAgent)?'mac':'pc';
function shopExt(){const k=shopKey();
 sheet(`<h3>Ajouter depuis Chrome</h3><p class="hint">Un clic sur n’importe quel site, et le produit arrive dans Mes produits.</p>
 <div class="seg sos" id="sOs"><button data-os="pc"${shopOs==='pc'?' class="on"':''}>PC Windows</button><button data-os="mac"${shopOs==='mac'?' class="on"':''}>Mac</button></div>
 <ol class="sext">${shopOs==='mac'?`<li>Télécharge l’extension. Le Mac la décompresse tout seul dans Téléchargements (sinon double‑clique sur le fichier .zip).</li><li>Ouvre Chrome, Brave ou Edge et tape <b>chrome://extensions</b> dans la barre d’adresse (sur Edge, <b>edge://extensions</b>).</li><li>Active <b>Mode développeur</b> en haut à droite, clique sur <b>Charger l’extension non empaquetée</b> et choisis le dossier <b>plume-extension</b>.</li><li>Épingle l’icône Plume (la pièce de puzzle en haut à droite), clique dessus et colle ta clé une seule fois.</li>`:`<li>Télécharge l’extension. Dans Téléchargements, fais un clic droit sur le fichier .zip puis <b>Extraire tout</b>.</li><li>Ouvre Chrome, Brave ou Edge et tape <b>chrome://extensions</b> dans la barre d’adresse (sur Edge, <b>edge://extensions</b>).</li><li>Active <b>Mode développeur</b> en haut à droite, clique sur <b>Charger l’extension non empaquetée</b> et choisis le dossier <b>plume-extension</b>.</li><li>Épingle l’icône Plume (la pièce de puzzle en haut à droite), clique dessus et colle ta clé une seule fois.</li>`}</ol>
 <p class="hint">Marche avec Chrome, Brave et Edge, sur Mac comme sur PC. Safari n’est pas pris en charge.</p>
 <div class="f"><label>Ta clé Plume</label><div class="skey"><input type="text" readonly value="${k}" id="sKey"><button class="btn" id="sKc">Copier</button></div><span class="hint">Garde‑la pour toi.</span></div>
 ${SHOPW?'':'<p class="qmsg">Les articles de l’extension arrivent dans l’app Plume (plume-note.web.app), pas dans cette version.</p>'}
 <div class="acts"><button class="btn l" id="sKn">Nouvelle clé</button><a class="btn acc" href="https://plume-note.web.app/plume-extension.zip" download>Télécharger</a><button class="btn pri" id="sKo">Fermer</button></div>`,sh=>{
  sh.querySelector('#sKc').onclick=async()=>{try{await navigator.clipboard.writeText(k);toast('Clé copiée')}catch(e){sh.querySelector('#sKey').select()}};
  sh.querySelector('#sOs').onclick=e=>{const b=e.target.closest('[data-os]');if(!b||b.dataset.os===shopOs)return;shopOs=b.dataset.os;close();setTimeout(shopExt,0)};
  sh.querySelector('#sKo').onclick=close;sh.querySelector('#sKn').onclick=()=>{shopSt().key='';shopKey();shopExt();toast('Nouvelle clé, recolle‑la dans l’extension')};shopPull()})}
let shopBusy=false;
async function shopPull(){const S=st.shop;if(!S||!shopOn()||!S.key||!SHOPW||shopBusy||!navigator.onLine)return;shopBusy=true;
 try{const r=await fetch(SHOPW+'/shop/take',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k:S.key})});const d=await r.json();
  if(d&&Array.isArray(d.items)&&d.items.length){let n=0;d.items.forEach(it=>{if(!it||!it.n)return;const same=S.items.find(x=>(it.u&&x.u===it.u)||(x.n===it.n&&(x.s||'')===(it.s||'')));
    if(same){Object.assign(same,{img:it.img||same.img,p:it.p??same.p,u:it.u||same.u})}else S.items.unshift({id:uid(),n:String(it.n).slice(0,120),p:typeof it.p==='number'?it.p:null,s:it.s||'Autre',img:it.img||'',u:it.u||'',q:1,cart:false,got:false,at:Date.now()});if(it.u&&S.gone)S.gone=S.gone.filter(u=>u!==it.u);n++});
   if(n){save();shopUI();chime('bulle');toast(n>1?n+' produits ajoutés à Mes produits':'Produit ajouté à Mes produits')}}}catch(e){}shopBusy=false}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)shopPull()});setInterval(()=>{if(!document.hidden)shopPull()},45000);setTimeout(shopPull,2500);
(()=>{const C=$('shopC');if(!C)return;C.style.overflowAnchor='none';
 const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
 C.addEventListener('click',e=>{const S=shopSt(),t=e.target;
  if(t.closest('#shLive'))return shopLive();
  if(t.closest('#shAdd'))return shopEdit();if(t.closest('#shList'))return shopListEdit();
  const ls=t.closest('.slst[data-l]');if(ls){const l=(S.lists||[]).find(x=>x.id===ls.dataset.l);if(!l)return;if(t.closest('[data-a=led]'))return shopListEdit(l);return shopListAdd(l)}if(t.closest('#shExt'))return shopExt();if(t.closest('#shAddQ'))return shopEdit(null,shopQ.trim());
  if(t.closest('#shDone')){snap();const fin=!S.items.some(x=>x.cart&&!x.got);S.items.forEach(x=>{if(x.cart){x.cart=false;x.got=false;x.q=1}});save();shopUI();chime('bulle');toast(fin?'Courses terminées, bravo':'Panier vidé','',true);return}
  const f=t.closest('[data-f]');if(f){shopF=f.dataset.f;shopUI();return}
  const tile=t.closest('.stile');if(tile){if(lpDone){lpDone=false;return}const x=S.items.find(i=>i.id===tile.dataset.i);if(x){snap();const was=x.cart&&!x.got;if(was){x.cart=false;x.got=false;x.q=1}else{x.cart=true;x.got=false;x.q=1;x.used=(x.used||0)+1;shopNew=x.id;chime('bulle')}save();buzz();shopAnc='.stile[data-i="'+x.id+'"]';shopUI();toast(was?x.n.split(',')[0]+' enlevé du panier':x.n.split(',')[0]+' au panier','',true)}return}
  const li=t.closest('.sitem'),a=t.closest('[data-a]');if(!li||!a)return;const x=S.items.find(i=>i.id===li.dataset.i);if(!x)return;
  if(a.dataset.a==='price')return shopEdit(x,'',true,null,true);
  if(a.dataset.a==='edit')return shopEdit(x,'',true);
  snap();shopAnc=a.dataset.a==='got'||(a.dataset.a==='minus'&&(x.q||1)<=1)?'.stot':'.sitem[data-i="'+x.id+'"]';
  if(a.dataset.a==='plus'){x.q=Math.min(99,(x.q||1)+1);buzz()}
  if(a.dataset.a==='minus'){if((x.q||1)<=1){x.cart=false;x.got=false;toast(x.n.split(',')[0]+' retiré du panier','',true)}else x.q--;buzz()}
  if(a.dataset.a==='got'){x.got=!x.got;if(x.got){x.used=(x.used||0)+1;chime('bulle')}buzz()}
  save();shopUI()});
 C.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('sgot'))shopGotOpen=e.target.open},true);
 C.addEventListener('input',e=>{if(e.target.id==='shQ'){shopQ=e.target.value;shopUI()}});
 C.addEventListener('submit',e=>{e.preventDefault();const i=$('shQ');if(i)i.blur()});
 let lp=null,lpDone=false,lx=0,ly=0;C.addEventListener('pointerdown',e=>{const tile=e.target.closest('.stile');if(!tile)return;lx=e.clientX;ly=e.clientY;clearTimeout(lp);lp=setTimeout(()=>{lpDone=true;buzz();const x=shopSt().items.find(i=>i.id===tile.dataset.i);if(x)shopEdit(x)},520)});
 C.addEventListener('pointermove',e=>{if(lp&&Math.hypot(e.clientX-lx,e.clientY-ly)>8){clearTimeout(lp);lp=null}});
 ['pointerup','pointercancel'].forEach(k=>C.addEventListener(k,()=>{clearTimeout(lp);lp=null}));
 C.addEventListener('contextmenu',e=>{if(e.target.closest('.stile'))e.preventDefault()});
 let dropT=null;const dk=e=>e.target.closest&&e.target.closest('.stile,.sitem'),mark=el=>{if(dropT===el)return;if(dropT)dropT.classList.remove('sdrop');dropT=el;if(el)el.classList.add('sdrop')};
 C.addEventListener('dragover',e=>{const d=e.dataTransfer;if(!d||![...d.types].some(t=>t==='Files'||t==='text/uri-list'||t==='text/html'))return;e.preventDefault();mark(dk(e));C.classList.add('sdz')});
 C.addEventListener('dragleave',e=>{if(!C.contains(e.relatedTarget)){mark(null);C.classList.remove('sdz')}});
 C.addEventListener('drop',async e=>{const d=e.dataTransfer;if(!d)return;e.preventDefault();const el=dk(e);mark(null);C.classList.remove('sdz');const v=await imgFrom(d);if(!v){toast('Je n’ai pas pu lire cette photo');return}
  const x=el&&shopSt().items.find(i=>i.id===el.dataset.i);if(x){snap();x.img=v;save();shopUI();toast('Photo mise sur '+x.n.split(',')[0])}else shopEdit(null,'',false,v)})})();
const pushSt=()=>{try{return JSON.parse(localStorage.getItem('plume-push')||'{}')}catch(e){return{}}};
const pushSet=o=>{try{localStorage.setItem('plume-push',JSON.stringify({...pushSt(),...o}))}catch(e){}};
const pushOn=()=>!!(PUSH&&pushSt().on&&notifOK());
const rid=()=>{const a=crypto.getRandomValues(new Uint8Array(24));return btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const u8=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function pushSub(){if(!PUSH||!notifOK()||!('serviceWorker' in navigator))return null;const reg=await navigator.serviceWorker.ready;if(!reg.pushManager)return null;
 if(!PUSH.key){try{PUSH.key=(await (await fetch(PUSH.url.replace(/\/$/,''))).json()).key}catch(e){}if(!PUSH.key)return null}
 let sub=await reg.pushManager.getSubscription();const key=u8(PUSH.key);
 if(sub&&sub.options&&sub.options.applicationServerKey){const k=new Uint8Array(sub.options.applicationServerKey);if(k.length!==key.length||k.some((x,i)=>x!==key[i])){await sub.unsubscribe();sub=null}}
 if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});return sub}
function pushItems(){const now=Date.now(),out=[];for(let i=0;i<15;i++){const dk=dkey(addD(new Date(),i));occ(dk).forEach(e=>{remsOf(e).forEach(r=>{const at=pd(dk).getTime()+(e.s-r)*60000;if(at>now-30000)out.push({k:(e.id+'-'+dk+'-'+r).slice(0,80),at,title:e.t||cat(e.c).name,body:'à '+fm(e.s)+' · '+(r>=1440?(r===1440?'demain':'dans '+r/1440+' jours'):'dans '+(r>=60?fd(r):r+' min'))})})})}
 if(st.focus&&$('focusZ')){const at=st.focus.s+st.focus.d*60000;if(at>now)out.push({k:'focus',at,title:'Concentration terminée 🌳',body:(st.focus.t?st.focus.t+' · ':'')+st.focus.d+' min, bravo !'})}
 st.posts.forEach(p=>{if(!p.due||!p.time||p.done)return;const at=pd(p.due).getTime()+fromT(p.time)*60000;if(at>now-30000&&at<now+15*86400000)out.push({k:'t-'+p.id,at,title:'Tâche',body:p.txt||'à faire'})});
 return out.sort((a,b)=>a.at-b.at).slice(0,300)}
let pushTm=null;function pushSoon(){if(!pushOn())return;clearTimeout(pushTm);pushTm=setTimeout(()=>pushSync(false),1500)}
async function pushSync(force){try{if(!PUSH||!notifOK())return false;const sub=await pushSub();if(!sub)return false;let ps=pushSt();if(!ps.id)pushSet({id:rid(),secret:rid()}),ps=pushSt();
 const items=pushItems(),body={id:ps.id,secret:ps.secret,sub:sub.toJSON(),items},h=JSON.stringify([body.sub.endpoint,items]);if(!force&&ps.on&&ps.h===h)return true;
 const r=await fetch(PUSH.url.replace(/\/$/,'')+'/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(r.status===403){pushSet({id:rid(),secret:rid(),h:''});return pushSync(true)}
 if(r.ok){pushSet({on:true,h});return true}}catch(e){}return false}
async function pushTest(){const ps=pushSt();if(!ps.id)return false;try{const r=await fetch(PUSH.url.replace(/\/$/,'')+'/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:ps.id,secret:ps.secret,delay:5})});return r.ok&&(await r.json()).ok}catch(e){return false}}
function notifInvite(){if(st.ui.notifAsked||notifOK()||desk)return;try{if(!('Notification' in window)||Notification.permission==='denied')return}catch(e){return}if(IOS&&!STANDALONE())return;
 st.ui.notifAsked=true;save();sheet(`<div class="wipe"><div class="wico" style="background:color-mix(in srgb,var(--acc) 14%,transparent);color:var(--acc)">${I.bell}</div><h3>Active tes rappels</h3><p class="hint">Une notification douce avant chaque moment.</p><div class="acts"><button class="btn" id="nLater">Plus tard</button><button class="btn pri" id="nYes">Autoriser</button></div></div>`,sh=>{sh.querySelector('#nLater').onclick=close;sh.querySelector('#nYes').onclick=()=>{close();askNotif(true)}})}
function remind(title,body){chime();try{if(desk&&desk.notification)desk.notification.show({body:title+', '+body}).catch(()=>{})}catch(e){}toast(title+' · '+body,'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/></svg>');if(!(desk&&desk.notification)&&!pushOn())showNote(title,body,title+body)}
function tick(){const n=new Date(),now=n.getTime();
 [0,1].forEach(i=>{const dk=dkey(addD(n,i));occ(dk).forEach(e=>{remsOf(e).forEach(r=>{const at=pd(dk).getTime()+(e.s-r)*60000,key=e.id+dk+(r===(e.rem||0)&&!Array.isArray(e.rems)?'':'-'+r);if(now>=at&&now<at+1800000&&!fired.has(key)){fire(key);remind(e.t||cat(e.c).name,'à '+fm(e.s))}})})});
 st.posts.forEach(p=>{if(!p.due||!p.time||p.done)return;const at=pd(p.due).getTime()+fromT(p.time)*60000;if(now>=at&&now<at+1800000&&!fired.has(p.id)){fire(p.id);remind('Tâche',p.txt||'à faire')}});
 if(!drag&&!$('dlg').classList.contains('open')){cal();side();header()}wDraw();tray()}
setInterval(tick,30000);
{const n=dedupe();if(n){save()}}
if(st.ui&&st.ui.widget)document.body.classList.add('widget');
render();wDraw();
{const sp=$('splash'),quick=!st.ui.motion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{sp.classList.add('out');document.querySelector('.app').classList.add('enter');setTimeout(()=>sp.remove(),700)},quick?0:1650)}
const T0=(!st.ui.motion?300:2100);
setTimeout(()=>READY.then(()=>{if(!st.onboarded)onboarding();else if(!st.tut)agendaTour();else if(localStorage.getItem(EDK))edRestore();else setTimeout(notifInvite,1200)}),T0);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&typeof tick==='function'){tick();pushSoon();checkUpd()}});
/* nouvelle version en ligne : petit bandeau pour recharger */
let updShown=false;async function checkUpd(){if(!window.PLUME_APPV||updShown)return;try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});const v=(await r.json()).v;if(v&&v!==window.PLUME_APPV){updShown=true;const b=document.createElement('button');b.className='updb';b.innerHTML='<b>Nouvelle version de Plume</b><span>Touche pour recharger</span>';b.onclick=()=>location.reload();document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('show'))}}catch(e){}}
setTimeout(checkUpd,8000);setInterval(checkUpd,10*60000);
READY.then(()=>setTimeout(()=>{if(PUSH&&notifOK())pushSync(false)},2500));
/* iPhone : le son ne joue qu'après un premier toucher */
addEventListener('pointerdown',function un(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const b=AC.createBuffer(1,1,22050),n=AC.createBufferSource();n.buffer=b;n.connect(AC.destination);n.start(0)}catch(e){}removeEventListener('pointerdown',un)},{once:true});
}
