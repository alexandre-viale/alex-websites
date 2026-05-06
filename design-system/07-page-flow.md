# Eurêka — Page flow & narrative order (home)

> Document d'architecture de l'information pour la home. Sert de base aux équipes layout (doc 05) et CRO (doc 06). On ne touche ni à la marque, ni au visuel : on s'occupe de la **séquence**, du **découpage** et de la **sémantique** de chaque bloc.

---

## 1. Lecture critique de l'ordre actuel

### Rappel de la séquence en place

1. Hero (manifesto)
2. Notre expertise (3 stats : 7 ans, 5+ marques, formations annuelles)
3. Nos qualifications (4 cartes : QualiPV, QualiPAC, CAP Chauffagiste, BP Froid)
4. Nos pôles (3 cartes : PAC, Climatisation, Photovoltaïque)
5. Notre méthode (3 étapes)
6. Chantiers signés (3 photos)
7. CTA band
8. Footer

### Ce qui marche

- **Hero manifesto fort** : la promesse de marque est posée d'entrée, alignée doc 01 (le serif, la baseline, l'ornement). C'est un excellent ancrage.
- **Stats juste après le hero** : le visiteur exigeant veut être rassuré vite. Les chiffres concrets (sept ans, marques, formations) répondent à la première friction du secteur (« peut-on lui faire confiance ? »).
- **Méthode en trois temps** : matérialise la promesse « une expertise, un devis, une installation ». Le découpage est lisible.
- **CTA band de clôture** : sobre, double action (étude + appel), aligné voice & tone.

### Ce qui ne marche pas

1. **Qualifications avant les pôles est contre-intuitif.** Le visiteur ne sait pas encore *ce qu'il vient chercher* (PAC ? clim ? PV ?) qu'on lui sert déjà QualiPAC et BP Froid. Les labels n'ont de poids qu'**après** que le besoin métier soit établi. On lui demande de lire un CV avant de connaître le métier.
2. **Densité administrative trop précoce.** Stats + 4 qualifs + 3 pôles + 3 étapes : on enchaîne quatre blocs « grille de cartes » sans rupture de format ni respiration émotionnelle. Le scroll devient une checklist.
3. **Les pôles, qui sont le vrai cœur de l'offre, arrivent en quatrième position.** Pour un site dont le brief positionne explicitement « 3 axes » (CDC), ils devraient être plus haut.
4. **Chantiers signés en avant-dernier.** C'est la preuve la plus puissante et la plus spécifique à la marque (esthétique, intégration, soin du détail, le différenciateur n°1 du doc 01). On la planque presque dans le footer.
5. **Aucun CTA intermédiaire.** Entre le hero et la cta band, l'utilisateur n'a aucune sortie de scroll vers la conversion. Un visiteur convaincu à 60 % du scroll doit redescendre tout en bas pour agir.
6. **L'esthétique, différenciateur n°1 de la marque, n'a pas de section dédiée.** Elle est mentionnée en sous-titre du pôle Clim, et c'est tout. Or c'est ce qui distingue Eurêka du tout-venant.
7. **Aucune section « pour qui ».** Le persona pro du bâtiment et le persona primo-rénovateur n'ont pas de point d'entrée différencié. On parle à un seul public implicite.
8. **Pas de réassurance humaine.** L'artisan n'apparaît jamais : pas de visage, pas de nom, pas d'atelier. Or la promesse « parler à un artisan » du CTA suppose qu'on en ait au moins entrevu un.

---

## 2. Nouvel ordre proposé

```
1. Hero (manifesto)
2. Pôles — les trois métiers                              [DÉPLACÉ ↑]
3. Signature esthétique — l'intégration soignée           [NOUVEAU]
4. Chantiers signés — preuve par l'image                  [DÉPLACÉ ↑]
5. Méthode en trois temps                                 (inchangé de position relative)
6. Qualifications condensées + stats fusionnés            [FUSIONNÉ + DÉPLACÉ ↓]
7. L'artisan — qui vous parle                             [NOUVEAU]
8. CTA band
9. Footer
```

### Justification transition par transition

#### Transition 1 → 2 : Hero → Pôles
Le hero pose la promesse abstraite (« le climat se maîtrise, l'art aussi »). La question immédiate du visiteur est : *« concrètement, vous faites quoi ? »*. On répond tout de suite avec les trois métiers. C'est la lecture la plus naturelle pour les trois personas : le propriétaire exigeant identifie son besoin, le pro du bâtiment évalue le périmètre, le primo-rénovateur comprend qu'il est au bon endroit. On respecte aussi le brief CDC qui structure explicitement l'offre en trois axes.

#### Transition 2 → 3 : Pôles → Signature esthétique
Une fois les trois métiers énoncés, la question devient : *« qu'est-ce qui vous rend différents ? »*. La réponse n'est pas « les marques » (le visiteur ne s'en soucie pas encore) mais l'angle propre à Eurêka : **l'esthétique de l'installation**. C'est le différenciateur n°1 du doc 01 (« Une obsession esthétique assumée »), et il faut le revendiquer en clair, pas le laisser en sous-titre du pôle Clim. On peut titrer cette section *« Que la technique se fasse oublier »* (réutilisation d'un fragment du manifesto), avec un visuel parlant et trois mini-preuves textuelles : goulottes minimisées, étude d'intégration dès le 1er RDV, choix neutre des marques selon l'habitat.

#### Transition 3 → 4 : Signature esthétique → Chantiers signés
La signature esthétique est une **promesse**. Les chantiers signés en sont la **démonstration**. L'enchaînement direct « voici notre exigence / voici la preuve » est la mécanique narrative la plus efficace. C'est aussi le bon endroit pour glisser le premier CTA intermédiaire (cf. §4) : un visiteur a vu la promesse, il en a vu la preuve, il est mûr pour basculer.

#### Transition 4 → 5 : Chantiers signés → Méthode
Le visiteur convaincu par l'image se demande maintenant : *« comment ça se passe si je vous appelle ? »*. La méthode en trois temps répond précisément à cette friction (« devis opaques », « délais non tenus » du doc 01). Elle est rassurante parce qu'elle est **finie** : trois étapes, pas dix. Position idéale juste avant la zone de réassurance administrative.

#### Transition 5 → 6 : Méthode → Qualifications + stats fusionnés
Une fois la méthode comprise, le visiteur passe en mode « due diligence » : il veut vérifier que ce n'est pas du vent. C'est *le* moment pour les qualifications et les chiffres d'expérience. On les **fusionne** en une seule section condensée (cf. §3) plutôt que deux blocs grille-de-cartes successifs. Cette section est la « zone notaire » de la page : elle existe pour le persona propriétaire exigeant et le persona pro du bâtiment, elle peut être plus dense et moins narrative.

#### Transition 6 → 7 : Qualifications → L'artisan
Après l'institutionnel, on remet de l'humain. *« Qui va venir chez moi ? »*. Une section courte qui montre l'artisan (visage, prénom, une phrase à la première personne du pluriel respectant la voice & tone). C'est le pré-CTA émotionnel : on rappelle que derrière la maison Eurêka, il y a quelqu'un. Cohérent avec le naming « L'atelier » et avec l'adjectif **chaleureux** du doc 01.

#### Transition 7 → 8 : L'artisan → CTA band
Le CTA final tombe juste après avoir vu l'artisan : « Demander une étude / Parler à un artisan » prend tout son sens à ce moment-là, parce qu'on a un visage à mettre derrière le « parler à ».

---

## 3. Pages dédiées : ce qui sort de la home

La home doit **donner envie**, pas tout dire. Le détail va dans des pages filles, déjà prévues dans le menu et le footer.

| Bloc | Sur la home ? | Page dédiée |
|---|---|---|
| **Pôle Pompe à chaleur** | Carte de teasing | `/pompe-a-chaleur` (détail marques, statut ambassadeur, prestations, FAQ) |
| **Pôle Climatisation** | Carte de teasing | `/climatisation` (multi-marques, esthétique, devis type) |
| **Pôle Photovoltaïque** | Carte de teasing | `/photovoltaique` (FSI, QualiPV, financement, aides) |
| **Plomberie & rénovation** | Mention discrète dans la section pôles ou en footer uniquement | `/plomberie` (cumulus, chaudières, dépannage urgent, salle de bain, rénovation complète) |
| **Contrat de suivi** | **Pas sur la home** | `/contrat-de-suivi` (clim, PAC, PV, fréquences, tarifs indicatifs) |
| **Chantiers** | 3 cartes de teasing avec lien vers la page complète | `/chantiers` (galerie, par typologie de bien, légendes, avant/après si possible) |
| **L'atelier** | Section courte (le visage de l'artisan) | `/atelier` (parcours, qualifications détaillées, philosophie, équipe) |
| **Qualifications complètes** | Bandeau condensé sur la home | Reprises dans `/atelier` |
| **Questions fréquentes** | **Pas sur la home** | `/questions-frequentes` (aides, MaPrimeRénov', délais, marques, SAV) |
| **Contact / étude** | CTA band, pas de formulaire en home | `/contact` (formulaire d'étude, téléphone, email, zone d'intervention) |

### Justifications

- **Plomberie** : sortir de la home évite la dispersion. Le brief CDC la liste en « autres prestations », doc 01 la nomme « plomberie & rénovation ». Elle dilue la promesse principale (rénovation énergétique). Une mention discrète suffit pour la captation longue traîne SEO, et pour le persona primo-rénovateur qui a besoin de tout faire d'un coup.
- **Contrat de suivi** : c'est un argument *post-conversion* (ou en milieu de funnel page produit), pas un argument de home. Le mettre trop tôt dilue le focus installation.
- **FAQ** : un bloc FAQ en home alourdit la page sans servir l'engagement émotionnel. À garder sur les pages produit où la friction est concrète (« combien ça coûte une PAC ? »).
- **Atelier complet** : on garde une mini-section humaine en home, mais le récit long (parcours, formations) part en `/atelier` pour ne pas casser le rythme.

---

## 4. CTA intermédiaires

L'idée : ne pas attendre la fin du scroll pour offrir une porte de sortie vers la conversion. **Trois moments-clés** :

### CTA 1 — après les Pôles (position §2)
- **Format** : lien texte discret sous la grille des pôles, type *« Voir tout notre savoir-faire → »*.
- **Pourquoi ici** : le visiteur qui sait déjà ce qu'il veut (PAC ciblée, par exemple) doit pouvoir filer directement vers la page produit. C'est un CTA de **navigation**, pas de conversion. Les cartes de pôle elles-mêmes sont déjà cliquables, le lien renforce le signal.

### CTA 2 — après les Chantiers signés (position §4)
- **Format** : ligne CTA double, sobre. Lien primaire *« Demander une étude »* + lien secondaire *« Voir tous les chantiers »*.
- **Pourquoi ici** : c'est le **pic émotionnel** de la page. Le visiteur vient de voir la promesse esthétique tenue en image. C'est statistiquement le meilleur moment pour proposer la conversion à un visiteur convaincu, sans qu'il ait à scroller jusqu'en bas. Pour le persona propriétaire exigeant, c'est souvent suffisant pour cliquer.

### CTA 3 — CTA band finale (position §8)
- **Format** : inchangé, double CTA *« Demander une étude »* + *« Parler à un artisan »*.
- **Pourquoi ici** : sortie naturelle de page pour le visiteur qui a tout lu. Le CTA secondaire « Parler à un artisan » trouve sa pertinence parce qu'on vient de présenter l'artisan juste au-dessus.

### Ce qu'on évite
- Pas de CTA flottant collant au scroll (incompatible avec la voix posée et l'esthétique sobre du doc 01).
- Pas de pop-up sortie, pas de chatbot intrusif.
- Pas de CTA entre Hero et Pôles : le visiteur n'a encore rien lu, lui demander d'agir serait prématuré.

---

## 5. Méthode en trois temps : reste sur la home

**Décision : on garde la méthode sur la home, en position §5.**

### Pourquoi la garder
- Elle est **la matérialisation littérale de la baseline** « une expertise, un devis, une installation » (doc 01, RTB n°4).
- Elle adresse directement la friction n°1 du secteur HVAC (devis opaques, délais flous) et rassure les trois personas, en particulier le primo-rénovateur.
- Elle est courte (3 étapes), peu coûteuse en hauteur de page.

### Pourquoi pas en page dédiée
- En page dédiée elle serait sous-utilisée : personne ne va consulter `/methode` spontanément.
- Elle a sa pleine valeur **dans le flow de la home**, juste avant la zone de réassurance administrative.

### Évolution recommandée
- La reformuler comme une **promesse-process** plus que comme un schéma : un titre du type *« Trois rendez-vous, c'est tout »* ou *« De l'étude à la mise en service »* renforce le contraste avec le brouhaha promotionnel du secteur.
- Elle pourra être **reprise telle quelle** sur les pages produit (PAC, clim, PV) : le visiteur d'une page profonde aura aussi besoin de cette boussole.

---

## 6. Personas : à qui parle chaque section ?

| Section | Propriétaire exigeant | Pro du bâtiment | Primo-rénovateur |
|---|---|---|---|
| **Hero** | Émotion, promesse, esthétique | Ton premium = bon recommandable | Rassuré sur le sérieux |
| **Pôles** | Identifie son besoin précis | Vérifie l'étendue | Découvre les options |
| **Signature esthétique** | **Cible principale** | **Cible principale** | Compréhension du soin |
| **Chantiers signés** | **Cible principale** (preuve visuelle) | **Cible principale** (référence à montrer à ses clients) | Inspiration |
| **Méthode** | Confirmation du sérieux | Lecture rapide | **Cible principale** (rassurance) |
| **Qualifications + stats** | Due diligence | **Cible principale** (recommandation interne) | Confiance institutionnelle |
| **L'artisan** | Lien humain, confiance | Validation du « bon interlocuteur » | **Cible principale** (sentiment d'être pris au sérieux) |
| **CTA band** | Demander une étude | Parler à un artisan | Demander une étude |

### Pli mobile (les ~600 px du dessus)

Sur mobile, ce qui est visible avant le premier scroll détermine 80 % de la décision de continuer. La proposition garantit que :

- **Hero condensé** : titre manifesto + une ligne de lead + CTA primaire.
- **Eyebrow visible** : « Artisan certifié · Maîtrise du climat » assure la qualification immédiate du persona pro et du persona exigeant qui scannent.
- **Pas de visuel décoratif lourd** au-dessus du pli mobile : la photo hero passe sous le pli ou s'adapte (cf. layout designer).
- **Premier scroll = pôles** : le visiteur voit immédiatement l'offre métier sans scroller longtemps.

Cette séquence respecte le principe doc 01 : *posé, sobre, confiant, sans crier*. Pas de kiosque promotionnel au-dessus du pli.

---

## 7. Synthèse : avant / après

### Avant
Hero → expertise (stats) → qualifs → pôles → méthode → chantiers → CTA → footer
*Quatre blocs en grille consécutifs, le différenciateur esthétique noyé, les chantiers planqués, aucun CTA intermédiaire, l'artisan absent.*

### Après
Hero → **pôles** → **signature esthétique** → **chantiers** + CTA → méthode → qualifs+stats fusionnés → **l'artisan** → CTA band → footer
*Un récit en trois actes : ce qu'on fait (pôles, esthétique, chantiers) → comment on le fait (méthode) → qui on est (qualifs, artisan) → on se parle.*

---

## 8. Ce qui reste à arbitrer avec les autres rôles

- **Layout (doc 05)** : trouver une rupture visuelle forte sur la section « Signature esthétique » pour casser la suite des grilles. Probablement un grand visuel pleine largeur ou un split asymétrique.
- **CRO (doc 06)** : tester A/B la position du CTA intermédiaire après les chantiers (lien texte vs bouton plein), et mesurer la conversion comparée vs ordre actuel.
- **Édito** : valider les nouveaux titres de section (la signature esthétique, l'artisan) en respectant la voice & tone (vouvoiement, première personne du pluriel, pas d'exclamation).
- **À confirmer brief client** : volume de chantiers réellement disponibles pour alimenter la galerie `/chantiers` (la promesse de la home doit être tenable côté contenu).
