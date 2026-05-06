# Eurêka, stratégie de conversion (home page)

> Document de référence CRO pour la home. Objectif primaire : **Demander une étude**. Objectif secondaire : **Parler à un artisan** (téléphone). Voice & tone : posé, précis, vouvoiement, jamais agressif (cf. `01-brand-strategy.md` §4).

---

## 1. Audit conversion de l'existant

### Forces

- **CTA primary cohérent** : « Demander une étude » est répété dans le header sticky, le hero et la bande de fin. Le libellé est aligné avec la baseline éditoriale (cf. brand strategy §7) et valorise l'intelligence en amont (« étude » plutôt que « devis gratuit »).
- **Structure narrative claire** : hero promesse, expertise (stats), qualifications, pôles, méthode, chantiers, CTA final. La progression suit un funnel logique qui réduit l'incertitude avant la demande.
- **Trust intrinsèque** : quatre certifications affichées avec statut transparent (« Obtenue », « En cours »), bandeau process en trois temps qui dédramatise l'engagement.
- **Voice & tone tenue** : pas d'exclamations, pas de superlatifs, vouvoiement, formulations posées (« Nous étudions, nous chiffrons, nous installons »).
- **Hero double CTA** : primary + secondary (« Notre savoir-faire ») laisse une porte de sortie pédagogique aux visiteurs froids.

### Faiblesses

1. **Aucun téléphone visible** : le CTA secondaire « Parler à un artisan » est un `tel:` vide. Le persona « propriétaire exigeant » et le « primo-rénovateur en urgence » (panne de chaudière, fuite) doivent pouvoir appeler en un clic depuis n'importe quel scroll. Aucun numéro affiché en clair, aucun bouton téléphone dans le header.
2. **Zéro preuve sociale visible en avant-pli** : la fiche Google est en ligne (cf. brief), mais la note, le nombre d'avis et un extrait ne sont pas remontés. Les avis Google sont le levier de confiance le plus puissant pour un artisan local.
3. **Logos partenaires absents** : Saunier Duval, Vaillant, Daikin, Mitsubishi, Panasonic, FSI sont cités en texte, jamais montrés. Or les logos sont reconnus instantanément par les personas et constituent une preuve d'autorité sans coût cognitif.
4. **Photos avant/après inexistantes** : la section « Chantiers signés » montre trois après. Le différenciateur esthétique (goulottes minimisées) ne se voit que par contraste avec un avant.
5. **Trust signals techniques manqués** : pas de garantie (assurance décennale, RGE), pas de zone d'intervention, pas de promesse de délai de réponse mise en avant graphiquement (le « réponse sous 48 heures » n'apparaît qu'au cta-band, en bas de page).
6. **Hiérarchie des sections** : qualifications passe avant les pôles, ce qui retarde la compréhension de l'offre. Un visiteur qui ne sait pas encore ce qu'Eurêka fait est confronté à des labels avant de savoir si l'entreprise installe ce qu'il cherche.
7. **Friction du formulaire à venir** : aucun principe de design posé. Si le formulaire de la page contact comporte plus de cinq champs, le taux de conversion chutera.
8. **CTA téléphone mal hiérarchisé** : « Parler à un artisan » est traité comme un bouton secondaire neutre. Pour le persona urgence et le persona primo-rénovateur intimidé par un formulaire, l'appel est souvent le premier réflexe.
9. **Aucune réassurance anti-démarchage** : le secteur PAC / photovoltaïque est ravagé par le démarchage agressif (cf. brand strategy §2). Aucune phrase ne rassure : « Nous ne pratiquons pas le démarchage » serait un signal différenciant fort.
10. **CTA-band en fin** : l'utilisateur qui scroll jusqu'en bas est déjà chaud, mais entre le hero et le cta-band il n'y a aucun rappel d'action. Long parcours sans relance.

---

## 2. Stratégie de placement des CTAs

### Principe directeur
Un **CTA primary tous les deux écrans** (sur desktop) et **un CTA téléphone permanent** (sur mobile, en barre flottante basse). Jamais plus d'un primary par bloc visible pour préserver la hiérarchie.

### Header sticky
- **Numéro de téléphone cliquable en clair**, à gauche du bouton, format lisible (`04 XX XX XX XX`), précédé d'un picto téléphone discret. Devient prioritaire dès que l'utilisateur scroll au-delà du hero (le bouton se réduit en pictogramme, le téléphone reste).
- **Bouton primary** : « Demander une étude » conservé, avec chevron.
- Sur mobile : remplacer le menu burger seul par **téléphone + menu burger**. Le bouton « Demander une étude » disparaît du header mobile et bascule en barre fixe basse.

### Hero
- Conserver les deux CTA actuels.
- Remplacer « Notre savoir-faire » (secondary) par **« Voir nos chantiers »** : c'est plus engageant pour le persona exigeant qui veut juger sur pièce avant de demander une étude.
- Ajouter sous les boutons une ligne discrète de réassurance : *« Réponse sous quarante-huit heures. Étude offerte, sans engagement. »*
- Ajouter en avant-pli, sous l'éyebrow, **un mini-bandeau « avis Google »** (note + nombre d'avis + lien) si la fiche le permet techniquement.

### Après la section « Pôles » (premier moment de chaleur)
Ajouter une **bande de transition** avec un CTA léger inline, format texte + lien :
> *Un projet en tête ? **Demandez une étude** ou **appelez-nous au 04 XX XX XX XX**.*

### Après la section « Méthode » (le visiteur a compris le process)
Ajouter une **carte CTA contextuelle** : titre court, deux boutons (primary + tél). Reformulation du primary : **« Lancer mon étude »** (passage à la première personne pour signaler l'engagement).

### Après « Chantiers signés »
Conserver le `e-cta-band` final, mais l'enrichir :
- ajouter sous les boutons une **ligne de trust** (logos partenaires en niveaux de gris ou texte : « Ambassadeur Saunier Duval & Vaillant. Partenaire FSI. ») ;
- afficher la note Google en petit ;
- mentionner la zone d'intervention.

### Footer
- CTA tertiaire texte : *« Une question avant l'étude ? Écrivez-nous. »* lien vers contact.
- Téléphone et email cliquables, horaires d'appel.

### Récapitulatif densité
| Position | Type | Libellé |
|---|---|---|
| Header sticky | Primary + tél | Demander une étude / 04 XX XX XX XX |
| Hero | Primary + secondary | Demander une étude / Voir nos chantiers |
| Inline post-pôles | Lien texte | Demander une étude / Nous appeler |
| Carte post-méthode | Primary + tél | Lancer mon étude / Parler à un artisan |
| CTA-band fin | Primary + tél | Demander une étude / Parler à un artisan |
| Footer | Lien texte | Nous écrire |
| Mobile sticky bottom | Tél + primary | Appeler / Étude |

---

## 3. Trust elements à intégrer ou renforcer

### Déjà présents (à conserver)
- Quatre certifications affichées en cards (QualiPV 36, QualiPAC en cours, CAP Chauffagiste, BP Froid).
- Statut « Ambassadeur Saunier Duval & Vaillant » mentionné dans les stats.
- Méthode en trois temps qui rassure sur le déroulé.

### À intégrer en priorité

1. **Bandeau avis Google** dans le hero (sous le lead ou en éyebrow).
   - Format minimal : note (4,9/5) + nombre d'avis + logo Google + lien vers la fiche.
   - Si l'API Place Details n'est pas disponible, afficher un visuel statique fidèle, mis à jour manuellement chaque trimestre.

2. **Logos partenaires** : créer une bande dédiée juste après le hero, avant les stats.
   - Saunier Duval, Vaillant, Daikin, Mitsubishi, Panasonic, Altech, Midea, FSI.
   - Logos en niveaux de gris ou monochrome navy, en aplat large, séparateur fin.
   - Titre : *« Les marques avec lesquelles nous travaillons. »*
   - Sous-titre : *« Recommandation neutre, adaptée à votre projet. »* (réutilise la promesse multi-marques).

3. **Section « Paroles de clients »** : trois témoignages courts (deux lignes max), nom + ville + projet + note.
   - À placer entre « Méthode » et « Chantiers signés ».
   - Si les témoignages ne sont pas encore collectés : afficher trois extraits d'avis Google identifiés (avec accord), ou commencer par un seul témoignage ancré, plutôt que d'inventer.

4. **Photos avant/après** : transformer une des trois cards de « Chantiers signés » en slider avant/après (ou diptyque côte-à-côte).
   - Le différenciateur esthétique ne se prouve pas autrement.

5. **Bandeau garanties** dans le footer ou en pré-footer :
   - Assurance décennale (mention + numéro de police si possible).
   - Numéro Siret cliquable.
   - Mention RGE quand QualiPAC sera obtenue.
   - Zone d'intervention (« France et Monaco », ou département principal).
   - Délai de réponse : *« Nous répondons sous quarante-huit heures ouvrées. »*

6. **Anti-démarchage explicite** : une ligne courte, posée, dans le hero ou la carte CTA post-méthode :
   > *« Nous ne pratiquons pas le démarchage téléphonique. C'est vous qui nous appelez. »*

### Hiérarchie d'impact (pour priorisation)
1. Avis Google (effet immédiat sur la confiance, déjà disponible).
2. Logos partenaires (haut levier, coût de production faible).
3. Téléphone visible partout (lève la friction du formulaire).
4. Photos avant/après (prouve l'argument esthétique).
5. Témoignages (à construire dans la durée).
6. Garanties / mentions légales (bas de funnel).

---

## 4. Copy des CTAs principaux : six variantes

Le libellé canonique reste **« Demander une étude »** (cf. brand strategy §7). Les variantes ci-dessous sont à utiliser selon le contexte (placement, registre, friction du visiteur). Toutes respectent le vouvoiement, l'absence d'exclamation, l'absence de superlatif.

| # | Libellé | Contexte de placement | Argument |
|---|---|---|---|
| 1 | **Demander une étude** | Header, hero, cta-band final | Canonique. Sobre, valorise la prestation amont (« étude » signale l'expertise et non la simple cotation). |
| 2 | **Lancer mon étude** | Carte CTA post-méthode | Bascule à la première personne après que le visiteur a compris le process. Signal d'engagement, sans être commercial. |
| 3 | **Étudier mon projet** | Page tarif / pôle dédié | Centre sur le projet du client, pas sur l'entreprise. Utile en bas d'une page produit. |
| 4 | **Demander un premier rendez-vous** | Inline texte, milieu de page | Concrétise : on sait à quoi on s'engage (un RDV physique, pas un coup de fil commercial). Lève la peur du démarchage. |
| 5 | **Faire chiffrer mes travaux** | Post-pôles, registre primo-rénovateur | Plus pragmatique, parle au persona tertiaire qui cherche un devis lisible. À utiliser avec parcimonie pour ne pas glisser vers le ton « artisan moyen ». |
| 6 | **Prendre rendez-vous avec l'artisan** | Mobile sticky alternatif, page L'atelier | Humanise, rappelle qu'il n'y a qu'un seul interlocuteur. Renforce l'argument anti-ping-pong. |

### CTA secondaires (téléphone)
| # | Libellé | Contexte |
|---|---|---|
| A | **Parler à un artisan** | Canonique (cf. brand strategy §7). |
| B | **Appeler Eurêka** | Mobile sticky basse, plus court. |
| C | **04 XX XX XX XX** | Header, footer : le numéro lui-même fait CTA, picto téléphone à gauche. |
| D | **Nous joindre maintenant** | Carte urgence (dépannage), si une section dépannage est ajoutée. |

### CTA tertiaires (engagement bas, exploratoires)
- **Voir nos chantiers** (hero secondary).
- **Découvrir nos qualifications** (lien post-stats).
- **Lire notre méthode** (lien depuis pôles).

---

## 5. Friction points à réduire

### Avant-pli (above the fold)
- **Hook visuel rapide** : la photo hero actuelle (console Daikin sous fenêtre cintrée) est forte parce qu'elle prouve l'esthétique en une image. À conserver. S'assurer que le LCP charge sous 1,5 s.
- **Ajouter un signal de confiance avant le scroll** : avis Google + un picto certif (« QualiPV 36 ») dans l'éyebrow ou en surimpression discrète sur la photo.
- **Caption photo enrichie** : ajouter le contexte projet (« Appartement haussmannien, Cannes, 2025 »). Légitime, pas inventé : à compléter avec les vraies données.

### Formulaire (à venir, principes)
- **Maximum cinq champs** sur le premier écran : nom, email, téléphone, ville, type de projet (radio : PAC / Clim / PV / Plomberie / Autre).
- **Zone message optionnelle**, dépliable.
- **Pas de date de RDV imposée** au formulaire : on rappelle pour la fixer (réduit l'engagement perçu).
- **Confirmation immédiate** : message de remerciement avec rappel du délai 48 h, lien vers L'atelier ou Chantiers signés pendant l'attente.
- **Pas de captcha visible** : utiliser honeypot ou hCaptcha invisible.
- **Bouton soumission** : reprendre le libellé de la page (cohérence avec le CTA cliqué).
- **Bandeau RGPD léger** : une phrase, pas une popup.

### Preuve sociale en avant-pli
- Bandeau Google déjà mentionné.
- Logos partenaires juste sous le hero (avant les stats).
- Mention « Ambassadeur Saunier Duval & Vaillant » remontée du bloc stats au hero (ligne en italique sous le lead, par exemple).

### Scan visuel
- **Hiérarchie typographique nette** : déjà bien posée par le design system. Vérifier que les eyebrows soient visuellement plus discrets que les titres pour que le scan H1 → H2 fonctionne.
- **Numéros de section discrets** ou éyebrow numérotés (« 01. Notre expertise », « 02. Nos qualifications ») pour donner un sens de progression au visiteur qui scroll vite.

### Téléphone
- Numéro affiché dès le header, jamais derrière un clic. Format français lisible, espacé.
- Sur mobile, barre flottante basse persistante (téléphone à gauche, étude à droite).

---

## 6. Hiérarchie des frictions secteur : réponse en home

Les quatre frictions identifiées dans la brand strategy §2, traduites en actions concrètes sur la home.

### A. Devis opaques et écarts x3
**Réponse éditoriale** : valoriser le mot **« étude »** (vs « devis »), expliciter qu'elle est offerte et sans engagement.
**Réponse visuelle** :
- Bloc « Méthode en trois temps » déjà en place. Le renforcer avec un quatrième élément discret en pied de section : *« Devis transparent, ligne par ligne. Pas de forfait flou. »*
- Carte CTA post-méthode reprend ce langage : *« Une étude offerte, un devis ligne par ligne, une décision en confiance. »*

### B. Démarchage agressif
**Réponse éditoriale** : phrase courte et nette, posée, pas défensive.
> *« Nous ne pratiquons pas le démarchage. C'est vous qui nous contactez, et nous prenons le temps de vous répondre. »*
**Placement** : dans la carte CTA post-méthode ou en micro-copy sous le formulaire de contact. Une seule mention, pas de répétition (sinon devient suspect).

### C. Esthétique sacrifiée
**Réponse éditoriale** : reprendre les formulations brand strategy §4 (« Une installation pensée pour disparaître », « Nous limitons les goulottes au strict nécessaire »).
**Réponse visuelle** :
- **Photos avant/après** dans Chantiers signés (priorité absolue, c'est le seul moyen de prouver visuellement).
- Caption détaillée sous chaque photo précisant le geste esthétique (« Goulotte intégrée dans la corniche », « Unité extérieure dissimulée derrière haie »).
- Card hero du pôle Climatisation : insister sur « intégration soignée » en sous-titre.

### D. Jargon technique
**Réponse éditoriale** : déjà bien tenue dans la copy actuelle (le mot « kWc » n'apparaît pas, par exemple). À maintenir en règle systématique : pas plus d'un terme technique par paragraphe, toujours suivi d'une glose en langage courant.
**Réponse visuelle** :
- Glossaire dépliable en fin de page (FAQ + glossaire) : *« Trois mots techniques expliqués simplement »* (COP, SCOP, kWc).
- Sur les pôles : éviter les datasheets en home, garder le détail technique pour les pages produit.

### Bonus, friction non listée mais critique : « personne ne me rappelle »
**Réponse éditoriale** : engagement de délai de réponse, mis en avant graphiquement.
> *« Nous répondons à chaque demande sous quarante-huit heures ouvrées. »*
**Placement** : sous chaque CTA primary majeur (hero, carte post-méthode, cta-band).

---

## 7. Recommandations mobile-first

### Ordre des sections en mobile
Le mobile représente la majorité du trafic local artisan. Reordonnancer pour maximiser la conversion sur petit écran.

1. **Hero** : titre, lead, photo (la photo passe **au-dessus** du texte sur mobile, pas en dessous, pour un impact visuel immédiat). Hauteur photo limitée à environ 60 vh. Sous le texte : CTA primary pleine largeur, CTA tél pleine largeur en secondary, ligne réponse 48 h.
2. **Bande avis Google** (note + nombre, format compact, hauteur fine).
3. **Logos partenaires** (carrousel ou grille condensée, scroll horizontal autorisé).
4. **Pôles** (cards empilées, visuel + titre + une phrase + lien). On amène l'offre vite.
5. **Méthode en trois temps** (cards verticales, déroulé naturel).
6. **Carte CTA post-méthode** (primary + tél, anti-démarchage).
7. **Stats / qualifications** (regroupées en une seule section sur mobile, accordéon ou compact).
8. **Chantiers signés** (slider horizontal swipable, avant/après en diptyque vertical).
9. **Témoignages** (carrousel).
10. **CTA-band final**.
11. **Footer** (réduit, contact en haut).

### Barre flottante basse permanente (mobile)
- Apparaît dès le scroll au-delà du hero.
- Deux boutons côte à côte : **« Appeler »** (icône téléphone, fond navy) et **« Étude »** (fond or, libellé court).
- Hauteur 56 px, ombre douce vers le haut, marge safe-area iOS.
- Disparaît en glissement vers le bas (UX moderne, libère l'écran).

### Header mobile
- Logo réduit à gauche.
- Picto téléphone cliquable au centre-droite (numéro masqué visuellement mais cliquable via aria-label complet).
- Burger menu à droite.
- Le bouton « Demander une étude » du header desktop disparaît : remplacé par la barre flottante basse.

### Performance et friction technique
- LCP cible sous 2 s sur 4G (la photo hero doit être servie en AVIF/WebP, lazy sur les autres).
- Tap targets minimum 44 px (Apple HIG).
- Bouton téléphone : `tel:` propre, pas de modale intermédiaire.
- Formulaire mobile : un champ par ligne, clavier adapté (`type="email"`, `inputmode="tel"`), autocomplétion activée.

### Hero mobile spécifique
- Le texte « Le climat se maîtrise. L'art aussi. » reste en deux lignes, l'italique conservé.
- L'ornement en losanges peut être réduit ou supprimé en mobile (gain de hauteur).
- Le lead passe à deux lignes maximum, raccourci si besoin : *« Pompe à chaleur, climatisation, photovoltaïque. Trois métiers, une exigence. »*

---

## 8. Checklist d'implémentation (priorité décroissante)

- [ ] Afficher le numéro de téléphone en clair dans le header (desktop + mobile picto).
- [ ] Intégrer la note et le nombre d'avis Google dans le hero.
- [ ] Créer la bande logos partenaires entre hero et stats.
- [ ] Ajouter une carte CTA contextuelle après la section Méthode.
- [ ] Mettre en place la barre flottante basse mobile (téléphone + étude).
- [ ] Reformuler les CTA secondaires pour distinguer primary, tél, exploration.
- [ ] Ajouter la phrase anti-démarchage et l'engagement délai 48 h sous les CTA majeurs.
- [ ] Produire un diptyque avant/après pour Chantiers signés.
- [ ] Réordonner les sections en mobile (pôles avant qualifications).
- [ ] Préparer la collecte de trois à cinq témoignages clients vérifiables.
- [ ] Définir le formulaire de la page contact avec maximum cinq champs.
- [ ] Ajouter un bandeau garanties (assurance décennale, Siret, zone) en pré-footer.

---

## 9. Indicateurs à suivre après mise en ligne

- **Taux de clic CTA primary hero** (objectif > 8 % du trafic home).
- **Taux de clic téléphone** (segmenter mobile vs desktop ; cible mobile > 5 %).
- **Taux de complétion formulaire** (vs lancement) : cible > 60 %.
- **Scroll depth** : pourcentage atteignant le cta-band final (cible > 35 %).
- **Délai moyen de réponse Eurêka** (interne) : tenir l'engagement 48 h, sinon retirer la promesse.
- **Source des leads qualifiés** : tracker l'origine (formulaire vs téléphone vs email direct) pour ajuster la hiérarchie des CTAs après trois mois.
