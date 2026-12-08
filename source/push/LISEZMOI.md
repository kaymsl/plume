# Service de rappels Plume

Petit Worker Cloudflare (plan gratuit, sans carte) qui envoie les rappels en notification même quand l'app est fermée.

* L'app envoie à `/sync` la liste de ses prochains rappels (15 jours) et son abonnement Web Push.
* Chaque minute, le Worker envoie les rappels arrivés à l'heure (chiffrement RFC 8291, signature VAPID RFC 8292).
* Base D1 liée sous le nom `DB`, tables créées toutes seules.
* Secrets du Worker : `VAPID_JWK` (clé privée, jamais dans ce dépôt) et `VAPID_PUB` (clé publique, aussi présente dans index.html).
* Déclencheur cron `* * * * *`.
* Limites gratuites utiles : 100 000 requêtes par jour, 100 000 lignes écrites par jour sur D1, 10 ms de calcul par exécution. Sur le plan gratuit, rien n'est facturé, un dépassement bloque seulement jusqu'au lendemain.
