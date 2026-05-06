# Eurêka · SEO local & architecture

> Plan SEO actionnable pour un site vitrine artisan basé sur Marseille. Document de référence pour l'équipe dev, content et marketing local. Cible primaire : requêtes commerciales locales (Marseille, Bouches-du-Rhône) sur les trois pôles, plus longue traîne aides et certifications. Voice & tone : posé, précis, vouvoiement, jamais commercial agressif (cf. `01-brand-strategy.md`).

## Sommaire

1. Audit technique de la home actuelle
2. Recherche de mots-clés locale
3. Architecture URL et maillage interne
4. Données structurées Schema.org (JSON-LD prêt à coller)
5. Optimisation des balises de la home
6. Stratégie Google Business Profile
7. Pages prioritaires à créer
8. Quick wins immédiats
9. Limitation SPA Vite et mitigations

---

## 1. Audit technique de la home actuelle

État au 6 mai 2026, sur la base de `index.html` et `src/App.tsx`.

### Ce qui existe

| Élément | Présent | Valeur actuelle |
|---|---|---|
| `lang` | oui | `fr` |
| `<title>` | oui | « Eureka, La maîtrise du climat » |
| `meta description` | oui | « Eureka, La maîtrise du climat. Pompe à chaleur, climatisation et photovoltaïque. Une expertise, un devis, une installation. » |
| `<h1>` unique | oui | « Le climat se maîtrise. L'art aussi. » |
| Hiérarchie h2 / h3 | oui, propre | h2 par section, h3 dans cartes |
| `alt` photos hero, chantiers | oui, descriptifs | OK |
| `aria-label` sur logo, nav | oui | OK |
| `figcaption` | oui | OK |
| Balise `<main>` | oui | OK |
| `<header>` et `<footer>` sémantiques | oui | OK |

### Ce qui manque (critique)

- **Aucune mention de Marseille** dans `<title>`, `<meta description>`, `h1`, `h2`. Le site est invisible sur la requête commerciale principale.
- Le titre affiche **« Eureka »** sans accent circonflexe. La marque est **« Eurêka »**. À uniformiser pour cohérence et reconnaissance.
- **Pas de canonical** (`<link rel="canonical">`).
- **Pas de balises Open Graph** (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale`).
- **Pas de Twitter Card** (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`).
- **Pas de données structurées JSON-LD** (LocalBusiness, Service, FAQ, BreadcrumbList).
- **Pas de `sitemap.xml`** ni de `robots.txt` dans `/public/`.
- **Pas de favicon multi-formats** (manque apple-touch-icon, manifest, theme-color).
- **Le logo dans `<header>` a un `alt=""`** (image décorative décidée), mais le wrapper porte `aria-label="Eurêka, accueil"`. C'est cohérent pour le screen reader, mais pour le SEO image, il pourrait porter `alt="Eurêka, artisan rénovation énergétique Marseille"` afin de référencer le logo dans Google Images.
- **Pas de `<picture>` ni de `loading="lazy"`** sur les images sous la ligne de flottaison (chantiers, salle de bain), ce qui pèse sur le LCP et indirectement sur le SEO via Core Web Vitals.
- **Aucune URL réelle implémentée** côté React : tous les `href` (`/pompe-a-chaleur`, `/climatisation`, `/atelier`, `/contact`) pointent vers des routes non encore existantes. Risque 404 si Vercel n'a pas de fallback.
- **SPA Vite sans pré-rendu** : le HTML servi est une coquille `<div id="root"></div>`. Googlebot rend désormais le JS, mais c'est plus lent et plus fragile que du HTML statique. Voir section 9.
- **Pas de balise `<meta name="author">`, ni `<meta name="geo.region">`, ni `<meta name="geo.placename">`** (utiles en bonus local).
- **Le `<head>` ne précise pas la langue régionale** : `lang="fr"` est correct, mais on peut renforcer avec `<meta property="og:locale" content="fr_FR">`.

### Ce qui est correct mais peut être renforcé

- La hiérarchie h2 / h3 est propre, mais les h2 actuels sont **éditoriaux** (« Un savoir-faire qui s'entretient », « Des labels qui engagent »), donc faibles en mots-clés. À doubler avec des h2 plus explicites ou à enrichir d'un eyebrow référencé.
- Les `alt` des photos sont bons mais ne contiennent pas de marqueur géographique. Ex : « Console Daikin intégrée sous fenêtre cintrée » pourrait devenir « Installation climatisation Daikin à Marseille, console intégrée sous fenêtre cintrée ».

---

## 2. Recherche de mots-clés locale

Volumes indicatifs basés sur l'observation du marché HVAC français et la pratique SEO sectorielle (Google Keyword Planner, Ahrefs, sources métier). À recalibrer avec les données réelles de la Search Console une fois le site indexé.

**Logique de combinaison** : `[service] + [intention] + [géo]`. La géo sur Marseille est dense (15e ville par recherches en France), avec un fort suffixe « 13 » (Bouches-du-Rhône) et des variantes par arrondissement / quartier (Mazargues, Endoume, Bonneveine, Le Rouet, Saint-Giniez, etc.).

> Liste de quartiers à valider avec le client : Marseille a seize arrondissements et plus de cent onze quartiers officiels. On ne crée **pas** une page par quartier sans demande géo ciblée, sous peine de cannibalisation. On vise les arrondissements à fort taux de propriétaires CSP+ : 6e, 7e, 8e, 9e, 12e. Cible exacte à confirmer client.

### Pôle 1 · Pompe à chaleur

| Keyword | Intention | Volume mensuel estimé (Marseille / 13) | Difficulté |
|---|---|---|---|
| installateur pompe à chaleur Marseille | commercial | 200-400 | moyenne |
| pompe à chaleur Marseille | commercial / info | 500-800 | moyenne haute |
| installation pompe à chaleur air eau Marseille | commercial | 50-100 | basse |
| pompe à chaleur Saunier Duval Marseille | commercial | 20-50 | basse |
| pompe à chaleur Vaillant Marseille | commercial | 20-50 | basse |
| entretien pompe à chaleur Marseille | commercial récurrent | 100-200 | basse |
| dépannage pompe à chaleur Marseille | commercial urgent | 50-100 | basse |
| prix pompe à chaleur air eau 100m2 | info / pré-achat | 1000-2000 (national) | haute |
| aides pompe à chaleur 2026 | info | 2000-5000 (national) | haute |
| MaPrimeRénov pompe à chaleur 2026 | info | 1000-3000 (national) | haute |
| pompe à chaleur ou climatisation réversible | info comparatif | 500-1000 | moyenne |
| QualiPAC artisan Marseille | commercial confiance | 10-30 | basse |

### Pôle 2 · Climatisation

| Keyword | Intention | Volume estimé | Difficulté |
|---|---|---|---|
| installateur climatisation Marseille | commercial | 300-600 | moyenne |
| climatisation Marseille | commercial / info | 800-1500 | haute |
| installation climatisation Daikin Marseille | commercial | 50-100 | basse |
| climatisation Mitsubishi Marseille | commercial | 30-80 | basse |
| climatisation réversible Marseille | commercial | 100-300 | moyenne |
| climatisation appartement haussmannien | info / commercial | 50-100 (national) | basse |
| climatisation discrète sans goulotte | info / commercial différenciant | 30-50 | basse |
| installateur clim 13008 / 13009 | commercial hyperlocal | 10-30 par arrondissement | basse |
| entretien climatisation Marseille | commercial récurrent | 200-400 | basse |
| dépannage climatisation Marseille | commercial urgent | 100-200 | basse |
| prix installation climatisation 50m2 | info pré-achat | 500-1000 (national) | haute |
| climatisation multi-split Marseille | commercial | 50-100 | basse |

### Pôle 3 · Photovoltaïque

| Keyword | Intention | Volume estimé | Difficulté |
|---|---|---|---|
| installateur panneaux solaires Marseille | commercial | 300-600 | moyenne |
| panneaux photovoltaïques Marseille | commercial / info | 400-700 | moyenne |
| installateur QualiPV Marseille | commercial confiance | 30-50 | basse |
| panneaux solaires autoconsommation Marseille | commercial | 100-200 | moyenne |
| prime autoconsommation 2026 | info | 1000-2000 (national) | haute |
| panneaux solaires aides 2026 | info | 2000-4000 (national) | haute |
| revente surplus EDF OA Marseille | info | 100-200 | basse |
| FSI French Solar Industrie installateur | commercial niche | 10-30 | basse |
| panneaux solaires villa Bouches-du-Rhône | commercial | 50-100 | basse |
| photovoltaïque copropriété Marseille | commercial B2B | 20-50 | basse |

### Pôle secondaire · Plomberie / rénovation

| Keyword | Intention | Volume estimé | Difficulté |
|---|---|---|---|
| plombier Marseille | commercial | 2000-4000 | très haute (saturée) |
| rénovation salle de bain Marseille | commercial | 500-1000 | haute |
| remplacement chaudière Marseille | commercial | 100-200 | moyenne |
| remplacement cumulus Marseille | commercial urgent | 100-200 | basse |
| dépannage fuite eau Marseille | commercial urgent | 200-400 | moyenne |

> Note : la plomberie pure est saturée à Marseille (Engie, Eyrein, etc.). On ne se positionne pas en pure-player plombier. On mentionne ces services comme **complément naturel** d'un chantier de rénovation énergétique, en évitant les keywords les plus compétitifs.

### Mots-clés transverses (à intégrer dans le contenu)

- artisan rénovation énergétique Marseille
- artisan certifié RGE Marseille
- maîtrise du climat Marseille
- ambassadeur Saunier Duval Provence
- chauffagiste frigoriste Marseille

---

## 3. Architecture URL et maillage interne

### Principes

- URLs **en français, sans accent, sans majuscule, en minuscules-tirets**.
- **Pas de profondeur excessive** : tout est à 2 niveaux maximum (`/pompe-a-chaleur`, `/pompe-a-chaleur/marseille`).
- **Pages piliers** sur chaque pôle, **pages géo dédiées** uniquement quand le volume le justifie (Marseille oui, certains arrondissements peut-être, hors Marseille à confirmer client).
- **Pas de cannibalisation** : une page géo ne reprend pas le contenu d'une page pilier, elle l'**enrichit** d'un angle local (réalisations, retours d'expérience, particularités du bâti).

### Arborescence recommandée

```
/                                     home, pilier global
/pompe-a-chaleur                      pilier pôle 1
/pompe-a-chaleur/marseille            page géo prioritaire
/pompe-a-chaleur/saunier-duval        page marque (preuve ambassadeur)
/pompe-a-chaleur/vaillant             page marque
/pompe-a-chaleur/aides-2026           page info, captation longue traîne

/climatisation                        pilier pôle 2
/climatisation/marseille              page géo prioritaire
/climatisation/daikin                 page marque
/climatisation/mitsubishi             page marque
/climatisation/integration-discrete   page différenciant esthétique

/photovoltaique                       pilier pôle 3
/photovoltaique/marseille             page géo prioritaire
/photovoltaique/autoconsommation      page info / commerciale
/photovoltaique/aides-2026            page info

/plomberie-renovation                 pilier secondaire
/plomberie-renovation/salle-de-bain   sous-page projet type
/plomberie-renovation/depannage       sous-page urgence

/contrat-de-suivi                     page maintenance, fidélisation
/atelier                              à propos artisan
/qualifications                       page certifications (QualiPV, QualiPAC, CAP, BP)
/chantiers                            portfolio
/chantiers/[slug]                     fiche chantier individuelle
/methode                              process en trois temps
/aides-renovation-energetique         hub aides (lien vers les sous-pages aides)
/contact                              formulaire d'étude
/mentions-legales
/politique-de-confidentialite

/sitemap.xml
/robots.txt
```

### Maillage interne

- **Header** : navigation par pôles (mégamenu si la liste dépasse cinq items, sinon menu plat).
- **Footer** : tous les piliers, toutes les pages géo prioritaires, mentions légales, contrat de suivi.
- **Home** : trois cards pôles, lien direct vers chaque pilier (déjà en place). À enrichir d'un bloc « zones d'intervention » qui pointe vers `/pompe-a-chaleur/marseille`, `/climatisation/marseille`, etc.
- **Pages piliers** : breadcrumb, lien vers la page géo principale, lien vers pages marques, lien vers la page aides du pôle.
- **Pages géo** : lien retour vers le pilier, lien vers chantiers réalisés dans la zone (`/chantiers?zone=marseille-8e` si filtre, sinon mention textuelle), lien vers contact.
- **Pages aides** : lien vers le pilier service correspondant, lien vers contact pour étude d'éligibilité.

### Priorité de création (par ordre)

1. Home enrichie (Marseille mentionné, JSON-LD LocalBusiness, OG, sitemap, robots).
2. `/pompe-a-chaleur` + `/pompe-a-chaleur/marseille`.
3. `/climatisation` + `/climatisation/marseille`.
4. `/photovoltaique` + `/photovoltaique/marseille`.
5. `/qualifications`, `/atelier`, `/contact`, `/methode`.
6. `/aides-renovation-energetique` (hub) + sous-pages aides par pôle.
7. `/chantiers` + premières fiches.
8. Pages marques (Saunier Duval, Vaillant, Daikin, Mitsubishi).
9. `/plomberie-renovation` + sous-pages.
10. `/contrat-de-suivi`.

---

## 4. Données structurées Schema.org

À placer dans `index.html` (pour la home) et dans le `<head>` de chaque page concernée. Tous les placeholders sont marqués `{À confirmer client}`.

### 4.1 LocalBusiness (home, mentions légales, footer global)

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "@id": "https://{domaine-final}/#localbusiness",
  "name": "Eurêka",
  "alternateName": "Eurêka, la maîtrise du climat",
  "description": "Artisan en rénovation énergétique à Marseille. Pompe à chaleur, climatisation, photovoltaïque. Ambassadeur Saunier Duval et Vaillant. Certifié QualiPV 36.",
  "url": "https://{domaine-final}",
  "logo": "https://{domaine-final}/eureka-logo-navy-gold.png",
  "image": "https://{domaine-final}/og-eureka.jpg",
  "telephone": "{À confirmer client, format +33XXXXXXXXX}",
  "email": "{À confirmer client}",
  "priceRange": "€€€",
  "currenciesAccepted": "EUR",
  "paymentAccepted": "Virement, Chèque, Espèces",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "{À confirmer client}",
    "addressLocality": "Marseille",
    "postalCode": "{À confirmer client, ex 13008}",
    "addressRegion": "Provence-Alpes-Côte d'Azur",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "{À confirmer client, ex 43.2965}",
    "longitude": "{À confirmer client, ex 5.3698}"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Marseille"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Bouches-du-Rhône"
    },
    {
      "@type": "AdministrativeArea",
      "name": "{À confirmer client, ex Var ou Aix-en-Provence}"
    }
  ],
  "serviceArea": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": "{À confirmer client}",
      "longitude": "{À confirmer client}"
    },
    "geoRadius": "{À confirmer client, en mètres, ex 50000}"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "{À confirmer client, ex 08:00}",
      "closes": "{À confirmer client, ex 18:00}"
    }
  ],
  "sameAs": [
    "{URL Google Business Profile, à confirmer client}",
    "{URL Instagram, à confirmer client}",
    "{URL LinkedIn si existant}"
  ],
  "founder": {
    "@type": "Person",
    "name": "{À confirmer client, prénom et nom de l'artisan}",
    "jobTitle": "Artisan chauffagiste frigoriste",
    "alumniOf": "CAP Chauffagiste, BP Froid"
  },
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "name": "QualiPV 36",
      "credentialCategory": "Certification",
      "recognizedBy": {
        "@type": "Organization",
        "name": "CAPEB"
      }
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "QualiPAC",
      "credentialCategory": "Certification, en cours d'obtention"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "CAP Chauffagiste"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "BP Froid"
    }
  ],
  "vatID": "{À confirmer client, n° TVA intracommunautaire}",
  "taxID": "{À confirmer client, SIRET}",
  "knowsAbout": [
    "Pompe à chaleur",
    "Climatisation",
    "Photovoltaïque",
    "Rénovation énergétique",
    "Plomberie",
    "Saunier Duval",
    "Vaillant",
    "Daikin",
    "Mitsubishi",
    "Panasonic",
    "FSI French Solar Industrie"
  ]
}
</script>
```

### 4.2 Service (un par pôle, sur la page pilier correspondante)

Exemple pour `/pompe-a-chaleur` :

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Installation et entretien de pompe à chaleur",
  "name": "Installation de pompe à chaleur à Marseille",
  "description": "Installation, entretien et dépannage de pompes à chaleur Saunier Duval et Vaillant à Marseille et dans les Bouches-du-Rhône. Statut ambassadeur, sept ans d'expérience.",
  "provider": {
    "@id": "https://{domaine-final}/#localbusiness"
  },
  "areaServed": {
    "@type": "City",
    "name": "Marseille"
  },
  "brand": [
    { "@type": "Brand", "name": "Saunier Duval" },
    { "@type": "Brand", "name": "Vaillant" }
  ],
  "category": "Rénovation énergétique",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "EUR",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "description": "Devis personnalisé après étude sur place"
    }
  }
}
</script>
```

À dupliquer pour `Climatisation` (marques Panasonic, Mitsubishi, Daikin, Altech, Midea) et `Photovoltaïque` (marque FSI, mention QualiPV 36).

### 4.3 Person (sur la page `/atelier`)

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "{À confirmer client}",
  "jobTitle": "Artisan chauffagiste frigoriste",
  "worksFor": { "@id": "https://{domaine-final}/#localbusiness" },
  "hasCredential": [
    { "@type": "EducationalOccupationalCredential", "name": "CAP Chauffagiste" },
    { "@type": "EducationalOccupationalCredential", "name": "BP Froid" },
    { "@type": "EducationalOccupationalCredential", "name": "QualiPV 36" }
  ],
  "knowsAbout": ["Pompe à chaleur", "Climatisation", "Photovoltaïque", "Plomberie"],
  "image": "{À confirmer client, URL portrait artisan}"
}
</script>
```

### 4.4 FAQPage (à intégrer en bas de chaque pilier ou sur une page dédiée)

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Intervenez-vous uniquement à Marseille ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nous intervenons à Marseille et dans les communes limitrophes des Bouches-du-Rhône. {Périmètre exact à confirmer client.}"
      }
    },
    {
      "@type": "Question",
      "name": "Quelles aides puis-je obtenir pour une pompe à chaleur en 2026 ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MaPrimeRénov', Certificats d'économies d'énergie (CEE), TVA réduite à cinq virgule cinq pour cent, éco-prêt à taux zéro. L'éligibilité dépend de vos revenus, du logement et du matériel installé. Nous étudions votre dossier lors du premier rendez-vous."
      }
    },
    {
      "@type": "Question",
      "name": "Êtes-vous certifiés ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. CAP Chauffagiste, BP Froid (positif, négatif, industriel), QualiPV 36 obtenue, QualiPAC en cours d'obtention. Nous suivons une formation annuelle pour rester à jour."
      }
    },
    {
      "@type": "Question",
      "name": "Combien de temps entre l'étude et l'installation ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Environ un mois entre la signature du devis et la mise en service. Le calendrier exact dépend des délais d'approvisionnement et de la disponibilité du chantier."
      }
    },
    {
      "@type": "Question",
      "name": "Proposez-vous un contrat d'entretien ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui, un contrat de suivi est disponible pour la climatisation, la pompe à chaleur et le photovoltaïque. Il garantit la longévité de l'installation et la régularité du contrôle."
      }
    }
  ]
}
</script>
```

### 4.5 BreadcrumbList (sur toutes les pages internes)

Exemple sur `/pompe-a-chaleur/marseille` :

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Accueil",
      "item": "https://{domaine-final}/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pompe à chaleur",
      "item": "https://{domaine-final}/pompe-a-chaleur"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Pompe à chaleur Marseille",
      "item": "https://{domaine-final}/pompe-a-chaleur/marseille"
    }
  ]
}
</script>
```

### 4.6 Organization (en complément, sur la home)

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://{domaine-final}/#organization",
  "name": "Eurêka",
  "url": "https://{domaine-final}",
  "logo": "https://{domaine-final}/eureka-logo-navy-gold.png",
  "sameAs": [
    "{URL Google Business Profile}",
    "{URL Instagram}"
  ]
}
</script>
```

> Note : `HVACBusiness` est un sous-type de `LocalBusiness` reconnu par Schema.org, plus précis et plus pertinent que le générique. Si la branche photovoltaïque domine à terme, on peut basculer sur `LocalBusiness` simple plus `Service` multiples.

---

## 5. Optimisation des balises de la home

### Title (50-60 caractères)

> **Eurêka, artisan PAC, climatisation, photovoltaïque à Marseille**
> (62 caractères, légèrement long, à arbitrer)

Variantes :
- `Eurêka, pompe à chaleur et climatisation à Marseille` (52 car)
- `Artisan rénovation énergétique à Marseille, Eurêka` (51 car)
- `Eurêka, maîtrise du climat à Marseille, PAC, clim, solaire` (58 car)

Recommandation : **`Eurêka, pompe à chaleur et climatisation à Marseille`** sur la home, et décliner par pôle sur les pages internes (le photovoltaïque et la rénovation seront déjà couverts par leurs pages dédiées).

### Meta description (150-160 caractères)

> **Artisan certifié à Marseille, Eurêka installe pompes à chaleur, climatisations et panneaux photovoltaïques. Une expertise, un devis, une installation.**
> (155 caractères)

Variante alternative orientée preuve :
> **Ambassadeur Saunier Duval et Vaillant à Marseille, Eurêka conçoit et installe vos pompes à chaleur, climatisations et solutions solaires. Étude sur place.**
> (158 caractères)

### H1 unique

Conserver le manifesto comme **affichage** (« Le climat se maîtrise. L'art aussi. ») mais rééquilibrer le SEO :

Option A · garder le manifesto en h1, ajouter un sous-titre h2 référencé immédiatement après :
- h1 : « Le climat se maîtrise. L'art aussi. »
- h2 : « Pompe à chaleur, climatisation, photovoltaïque à Marseille »

Option B · inverser, h1 référencé, manifesto en lead :
- h1 : « Pompe à chaleur, climatisation et photovoltaïque à Marseille »
- Lead (en `<p>`) : « Le climat se maîtrise. L'art aussi. »

**Recommandation : option A.** Elle préserve l'identité éditoriale tout en injectant le mot-clé géographique en h2, qui est presque aussi puissant qu'un h1 et nettement mieux qu'aucune mention.

### H2 / H3 hiérarchisés (proposition)

```
h1 · Le climat se maîtrise. L'art aussi.
  h2 · Pompe à chaleur, climatisation, photovoltaïque à Marseille
  h2 · Un savoir-faire qui s'entretient
  h2 · Des labels qui engagent (QualiPV 36, QualiPAC, CAP, BP Froid)
    h3 · QualiPV 36
    h3 · QualiPAC
    h3 · CAP Chauffagiste
    h3 · BP Froid
  h2 · Trois expertises au service de votre confort à Marseille
    h3 · Pompe à chaleur, ambassadeur Saunier Duval et Vaillant
    h3 · Climatisation multi-marques, intégration soignée
    h3 · Photovoltaïque, partenaire FSI
  h2 · Notre méthode en trois temps
    h3 · L'étude
    h3 · Le devis
    h3 · L'installation
  h2 · La preuve par l'installation
  h2 · Une expertise. Un devis. Une installation. (CTA band)
```

Modifications mineures par rapport à l'existant : on injecte « à Marseille » dans deux h2, on enrichit le h2 qualifications avec les noms des labels, on précise les marques dans les h3 des pôles.

### Open Graph

```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="fr_FR" />
<meta property="og:site_name" content="Eurêka" />
<meta property="og:title" content="Eurêka, pompe à chaleur et climatisation à Marseille" />
<meta property="og:description" content="Artisan certifié à Marseille. Pompe à chaleur, climatisation, photovoltaïque. Une expertise, un devis, une installation." />
<meta property="og:url" content="https://{domaine-final}/" />
<meta property="og:image" content="https://{domaine-final}/og-eureka.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Eurêka, artisan rénovation énergétique à Marseille" />
```

### Twitter Card

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Eurêka, pompe à chaleur et climatisation à Marseille" />
<meta name="twitter:description" content="Artisan certifié. Pompe à chaleur, climatisation, photovoltaïque. Une expertise, un devis, une installation." />
<meta name="twitter:image" content="https://{domaine-final}/og-eureka.jpg" />
<meta name="twitter:image:alt" content="Eurêka, artisan rénovation énergétique à Marseille" />
```

> Image OG à produire en 1200 × 630, fond crème, logo navy & or, baseline « La maîtrise du climat à Marseille ». À ajouter dans `/public/og-eureka.jpg`.

### Autres balises `<head>` à ajouter

```html
<link rel="canonical" href="https://{domaine-final}/" />
<meta name="theme-color" content="#191D46" />
<meta name="author" content="Eurêka" />
<meta name="geo.region" content="FR-13" />
<meta name="geo.placename" content="Marseille" />
<meta name="geo.position" content="{lat};{lon}" />
<meta name="ICBM" content="{lat}, {lon}" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
```

---

## 6. Stratégie Google Business Profile

La fiche Google est déjà en ligne. Bien gérée, c'est le levier SEO local **le plus rentable** pour un artisan de proximité, devant le site lui-même sur les requêtes commerciales courtes (« climatisation Marseille », « pompe à chaleur Marseille » déclenchent presque toujours un Local Pack à trois résultats).

### Catégories

- **Catégorie principale** : `Entreprise de chauffage` ou `Installateur de climatisation` (à arbitrer selon le pôle qui apporte le plus de chiffre).
- **Catégories secondaires** (jusqu'à neuf) : `Plombier`, `Installateur de panneaux solaires`, `Service de climatisation`, `Entreprise de pompes à chaleur`, `Entreprise de chauffage et de climatisation`, `Service d'entretien d'appareils ménagers` (pour le pôle dépannage cumulus).

> Le choix de la catégorie principale a un impact très fort sur le ranking local. À tester. Si la PAC est l'angle stratégique prioritaire, mettre `Entreprise de pompes à chaleur` en principal.

### Informations à renseigner et à tenir à jour

- **Nom exact** : « Eurêka » (avec accent), pas « Eureka Climatisation » ni « Eureka Marseille » (Google pénalise le keyword stuffing dans le nom).
- **Adresse** : à confirmer client. Si l'artisan travaille depuis chez lui sans pas-de-porte, masquer l'adresse et activer **« je me déplace chez les clients »** avec zone d'intervention définie.
- **Zone d'intervention** : Marseille + communes limitrophes à valider (Allauch, Plan-de-Cuques, Aubagne, Cassis, La Ciotat, Marignane ? À confirmer client).
- **Horaires** : précis, avec horaires spéciaux jours fériés.
- **Téléphone** : ligne dédiée, pas un mobile personnel partagé.
- **Site web** : URL canonique de la home (avec UTM si on veut tracer : `?utm_source=gbp&utm_medium=organic`).
- **Description (750 caractères)** : reprise du positioning, mention Marseille et certifications. Exemple :
  > « Eurêka est un artisan en rénovation énergétique installé à Marseille. Nous installons et entretenons des pompes à chaleur Saunier Duval et Vaillant, des climatisations Daikin, Mitsubishi, Panasonic, Altech, Midea, et des panneaux photovoltaïques en partenariat avec FSI. Certifiés QualiPV 36, en cours de certification QualiPAC, nous appliquons à chaque chantier la même exigence : que la technique se fasse oublier, et qu'il ne reste que le confort. Une expertise, un devis, une installation. »

### Photos

- **Minimum vingt photos** : extérieur d'unités installées, gros plans intégrations soignées, portrait de l'artisan, logo, intérieurs avec installations discrètes.
- **Renouveler chaque mois** au minimum une photo, idéalement avec géolocalisation EXIF si possible.
- **Pas de photos stock**, jamais. Cf. brand strategy section 5.

### Posts Google

- **Un post toutes les deux semaines** minimum, en alignement avec la voice & tone : présentation d'un chantier récent, info aide MaPrimeRénov', actualité réglementaire, certification obtenue.
- **Pas de promos exclamatives**. Toujours en vouvoiement, posé.
- **Inclure une photo et un CTA** (« En savoir plus » vers la page concernée du site).

### Questions / réponses

- **Pré-remplir** les questions les plus courantes en se posant soi-même les questions depuis un autre compte Google, puis y répondre depuis le compte business : aides, délai, zone d'intervention, marques installées, contrat d'entretien, urgence.

### Avis clients

- **Solliciter systématiquement** un avis Google après chaque chantier livré, par SMS ou email avec le lien direct (`https://g.page/r/{place-id}/review`).
- **Répondre à chaque avis sous 48 heures**, en vouvoiement, sans formules toutes faites.
- **Pour un avis négatif** : ne jamais s'emporter, proposer un échange en privé, factuel.
- **Objectif réaliste pour démarrer** : trente avis à trois mois, soixante à un an, note moyenne supérieure à 4,7.

### Alignement site / GBP (NAP)

**NAP** = Name, Address, Phone. **Strictement identiques** entre :
- Le site (footer, mentions légales, JSON-LD).
- La fiche Google.
- Tous les annuaires (PagesJaunes, Houzz, Travaux.com, etc.).

Toute incohérence dégrade le score local. À auditer avant chaque modification.

---

## 7. Pages prioritaires à créer

Ordre d'attaque recommandé. Chaque ligne précise URL, title, h1, intention, et le contenu minimum à produire.

### P1 · Home enrichie (mise à jour, pas création)

- URL : `/`
- Title : `Eurêka, pompe à chaleur et climatisation à Marseille`
- h1 : `Le climat se maîtrise. L'art aussi.` + h2 SEO immédiatement sous le hero
- Intent : commercial mixte, captation de marque + premier filet géo
- Ajout : mention Marseille en h2, JSON-LD LocalBusiness, OG, sitemap, robots, lien explicite vers les pages géo une fois créées.

### P2 · Pilier `/pompe-a-chaleur`

- URL : `/pompe-a-chaleur`
- Title : `Installation de pompe à chaleur à Marseille, ambassadeur Saunier Duval`
- h1 : `Pompe à chaleur, sept ans d'expérience, statut ambassadeur`
- Intent : commercial + autorité
- Contenu minimum : présentation du pôle, marques (Saunier Duval, Vaillant), types (air-eau, air-air), méthode d'étude, lien vers les aides, CTA étude, FAQ, JSON-LD Service.

### P3 · Géo `/pompe-a-chaleur/marseille`

- URL : `/pompe-a-chaleur/marseille`
- Title : `Installateur de pompe à chaleur à Marseille, Eurêka`
- h1 : `Installation de pompe à chaleur à Marseille et dans les Bouches-du-Rhône`
- Intent : commercial local
- Contenu minimum : spécificités du climat marseillais (besoin de PAC réversible, isolation provençale), zone d'intervention détaillée, deux ou trois chantiers réalisés sur Marseille (avec arrondissement mentionné), CTA étude, breadcrumb JSON-LD.

### P4 · Pilier `/climatisation`

- URL : `/climatisation`
- Title : `Installation de climatisation à Marseille, Daikin, Mitsubishi, Panasonic`
- h1 : `Climatisation multi-marques, intégration soignée`
- Intent : commercial + différenciant esthétique
- Contenu minimum : marques, types (mono-split, multi-split, gainable, console), accent sur le « sans goulotte apparente », CTA, JSON-LD Service.

### P5 · Géo `/climatisation/marseille`

- URL : `/climatisation/marseille`
- Title : `Installateur climatisation à Marseille, Eurêka`
- h1 : `Climatisation à Marseille, intégration discrète et conseil neutre`
- Intent : commercial local
- Contenu minimum : adaptation au bâti marseillais (haussmannien, copropriétés, villas), retour d'expérience, CTA.

### P6 · Pilier `/photovoltaique`

- URL : `/photovoltaique`
- Title : `Installation panneaux photovoltaïques à Marseille, partenaire FSI, QualiPV 36`
- h1 : `Photovoltaïque, partenaire FSI, certification QualiPV 36`
- Intent : commercial + autorité
- Contenu minimum : autoconsommation, revente surplus, partenariat FSI, certification, durée de vie, garanties, CTA, JSON-LD Service.

### P7 · `/qualifications`

- URL : `/qualifications`
- Title : `Nos qualifications, QualiPV, QualiPAC, CAP Chauffagiste, BP Froid`
- h1 : `Nos qualifications`
- Intent : confiance, preuve
- Contenu minimum : détail de chaque certification, organisme délivrant, validité, scans des diplômes (anonymisés si besoin).

### P8 · `/atelier` (à propos)

- URL : `/atelier`
- Title : `L'atelier Eurêka, l'artisan derrière chaque installation`
- h1 : `L'atelier`
- Intent : confiance, marque
- Contenu minimum : portrait de l'artisan, parcours, valeurs, photos en chantier, JSON-LD Person.

### P9 · `/aides-renovation-energetique` (hub)

- URL : `/aides-renovation-energetique`
- Title : `Aides à la rénovation énergétique 2026, MaPrimeRénov, CEE, à Marseille`
- h1 : `Aides à la rénovation énergétique en 2026`
- Intent : informationnel, captation longue traîne très volumique
- Contenu minimum : panorama MaPrimeRénov', CEE, TVA 5,5 %, éco-PTZ, CMU, lien vers sous-pages aides par pôle, FAQ, mise à jour annuelle.

### P10 · `/contact`

- URL : `/contact`
- Title : `Demander une étude, Eurêka, artisan rénovation énergétique à Marseille`
- h1 : `Demander une étude`
- Intent : conversion
- Contenu minimum : formulaire (nom, email, téléphone, type de projet, message, RGPD), coordonnées complètes, plan, horaires, lien GBP.

### P11 et au-delà

- `/methode`, `/chantiers`, fiches chantiers individuelles, pages marques, `/plomberie-renovation`, `/contrat-de-suivi`, `/mentions-legales`, `/politique-de-confidentialite`.

---

## 8. Quick wins immédiats

À appliquer dès aujourd'hui sur la home et `index.html`, sans attendre l'arborescence complète. Tous ces gains sont compatibles avec le stack actuel (Vite + React, sans SSR).

### Quick win 1 · Corriger `index.html` : title, description, OG, accent

Remplacer le bloc `<head>` actuel par :

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>Eurêka, pompe à chaleur et climatisation à Marseille</title>
    <meta
      name="description"
      content="Artisan certifié à Marseille, Eurêka installe pompes à chaleur, climatisations et panneaux photovoltaïques. Une expertise, un devis, une installation."
    />
    <link rel="canonical" href="https://{domaine-final}/" />

    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="#191D46" />

    <meta name="author" content="Eurêka" />
    <meta name="geo.region" content="FR-13" />
    <meta name="geo.placename" content="Marseille" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:site_name" content="Eurêka" />
    <meta property="og:title" content="Eurêka, pompe à chaleur et climatisation à Marseille" />
    <meta property="og:description" content="Artisan certifié à Marseille. Pompe à chaleur, climatisation, photovoltaïque. Une expertise, un devis, une installation." />
    <meta property="og:url" content="https://{domaine-final}/" />
    <meta property="og:image" content="https://{domaine-final}/og-eureka.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Eurêka, artisan rénovation énergétique à Marseille" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Eurêka, pompe à chaleur et climatisation à Marseille" />
    <meta name="twitter:description" content="Artisan certifié. Pompe à chaleur, climatisation, photovoltaïque. Une expertise, un devis, une installation." />
    <meta name="twitter:image" content="https://{domaine-final}/og-eureka.jpg" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Quick win 2 · Injecter le JSON-LD LocalBusiness dans `index.html`

Coller le bloc de la section 4.1 dans le `<head>` de `index.html`. Pré-remplir le maximum (URL, nom, description, marques connues), laisser les placeholders `{À confirmer client}` pour adresse, téléphone, SIRET, GPS, horaires, et compléter dès que le client donne l'info.

### Quick win 3 · Créer `/public/robots.txt` et `/public/sitemap.xml`

`robots.txt` :

```
User-agent: *
Allow: /
Sitemap: https://{domaine-final}/sitemap.xml
```

`sitemap.xml` minimal (à enrichir au fil des créations de pages) :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.w3.org/sitemaps/0.9/">
  <url>
    <loc>https://{domaine-final}/</loc>
    <lastmod>2026-05-06</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

À automatiser plus tard avec `vite-plugin-sitemap` quand le routing sera en place.

### Quick win 4 · Ajouter « Marseille » dans le hero (h2 sous h1)

Dans `src/App.tsx`, après le `h1` du hero, insérer un `h2` discret typographiquement mais référencé. Soit en réutilisant l'eyebrow existant en l'enrichissant : `Artisan certifié à Marseille, maîtrise du climat`, soit en ajoutant une ligne sous le h1 : `<h2 className="e-hero__subtitle">Pompe à chaleur, climatisation, photovoltaïque à Marseille</h2>`.

### Quick win 5 · Enrichir les `alt` des photos avec marqueurs géo et services

Dans `src/App.tsx` :
- Hero : `alt="Installation climatisation Daikin à Marseille, console intégrée sous fenêtre cintrée"`
- Altech : `alt="Installation unité extérieure climatisation Altech à Marseille, fixation soignée"`
- Salle de bain : `alt="Rénovation complète de salle de bain à Marseille, plomberie et carrelage"`

### Quick win 6 · Corriger l'accent et l'`alt` du logo header

Le `alt` actuel du logo est vide. Le rendre référencé :

```jsx
<img src={logoNavyGold} alt="Eurêka, artisan rénovation énergétique à Marseille" />
```

Et garder le `aria-label` du wrapper `<a>` pour la navigation accessible.

### Quick win 7 · Activer le lazy loading sur les images sous la ligne de flottaison

Dans `src/App.tsx`, ajouter `loading="lazy"` et `decoding="async"` sur toutes les `<img>` hors hero, et `fetchpriority="high"` sur l'image hero. Gain direct sur le LCP, indirect sur le SEO via Core Web Vitals.

```jsx
<img src={altechPhoto} alt="..." loading="lazy" decoding="async" />
<img src={heroPhoto} alt="..." fetchpriority="high" />
```

---

## 9. Limitation SPA Vite et mitigations

### Le constat

Le projet est un **SPA Vite + React** : le HTML servi par Vercel est une coquille (`<div id="root"></div>`). Le contenu est généré côté client après exécution du bundle JS.

**Impact SEO** :
- Googlebot **rend désormais le JavaScript** (deuxième passe de rendu, depuis 2019), donc le contenu est indexé. Mais avec un délai (jours à semaines), une consommation de crawl budget plus élevée, et un risque de mauvais rendu si le bundle pèse lourd ou échoue.
- **Bing, DuckDuckGo, Yandex** ont un rendu JS plus aléatoire. À Marseille, Bing est marginal mais Qwant (qui s'appuie sur Bing) capte une part non négligeable des CSP+ francophiles.
- Les **balises `<meta>` dynamiques** (Open Graph par page) sont injectées trop tard pour les crawlers de réseaux sociaux (Facebook, LinkedIn, WhatsApp, qui ne rendent pas le JS). Donc **toute page autre que la home aura des OG vides** si on ne met pas en place du pré-rendu.
- Les **temps de TTFB et LCP** sont dégradés sur réseau mobile lent, ce qui pèse sur les Core Web Vitals.

### Mitigations par ordre de coût

1. **Court terme, peu coûteux** : laisser la home en SPA, mais mettre toutes les balises critiques (`title`, `description`, OG, JSON-LD LocalBusiness) en **statique dans `index.html`**. C'est ce qui est proposé en quick wins. Couvre ~80 % du besoin SEO de la home.

2. **Moyen terme, coût modéré** : passer à **`vite-plugin-ssr`** (devenu Vike) ou à **`vite-ssg`**. Permet de pré-rendre chaque page au build (SSG, Static Site Generation), donc chaque URL livre un HTML complet avec ses propres `<head>` dynamiques. Compatible avec le code React existant moyennant un découpage routes / data fetching propre. Effort estimé : deux à quatre jours dev.

3. **Moyen terme, coût modéré, alternative** : migrer vers **Astro**. Excellente DX, scoring SEO et performance natifs (HTML par défaut, JS uniquement si nécessaire), MDX pour le contenu, intégration React possible pour les îlots interactifs (formulaire de contact, carrousel chantiers). Effort plus élevé (réécriture des pages), mais bénéfices long terme considérables pour un site éditorial / vitrine de cette nature. À évaluer **avant** de créer les pages internes : si on est fixés sur Astro, autant ne pas développer dix pages en SPA pour devoir tout migrer ensuite.

4. **Long terme, coût élevé, surdimensionné** : Next.js avec SSR / ISR. Probablement excessif pour un site vitrine artisan. À écarter sauf si évolution vers e-commerce ou compte client.

### Recommandation

**Court terme** (jusqu'à publication v1) : appliquer les quick wins, garder Vite SPA, accepter la limitation. Les balises critiques de la home sont en statique, le LocalBusiness est servi tel quel, Googlebot indexera correctement.

**Avant de créer les pages internes** (P2 et au-delà) : trancher entre `vite-ssg` et Astro. Mon avis : **Astro** pour ce projet. Site éditorial dominant, peu d'interactivité, fort enjeu SEO, fort enjeu performance Core Web Vitals, image de marque haut de gamme qui mérite des pages qui chargent en moins d'une seconde. Le coût de bascule maintenant (avant que les pages internes existent) est minimal comparé au coût d'une refonte plus tard.

**Si l'on garde Vite** : prévoir au minimum `vite-ssg` pour le pré-rendu statique, et `react-helmet-async` ou équivalent pour les `<head>` par page.

---

## Annexe A · Checklist de mise en production SEO (à valider avant lancement)

- [ ] Domaine final tranché (`eureka-energie.fr` ou `eureka.mc`).
- [ ] HTTPS actif (Vercel par défaut).
- [ ] Redirection `www` vers apex (ou inverse) cohérente.
- [ ] `robots.txt` et `sitemap.xml` accessibles.
- [ ] Search Console configurée et sitemap soumis.
- [ ] Google Analytics 4 ou Plausible installé (RGPD-compliant).
- [ ] Bandeau cookies si analytics non-anonyme.
- [ ] Mentions légales et politique de confidentialité publiées.
- [ ] Balises `<head>` validées par Lighthouse, Rich Results Test, Schema Markup Validator.
- [ ] Open Graph testé sur Facebook Debugger, LinkedIn Post Inspector, WhatsApp.
- [ ] Mobile-friendly test passé.
- [ ] Core Web Vitals : LCP < 2,5 s, CLS < 0,1, INP < 200 ms.
- [ ] Fiche Google Business Profile alignée avec le site (NAP identique).
- [ ] Tous les CTA pointent vers une route existante (pas de 404).

## Annexe B · Outils recommandés (gratuits ou peu coûteux)

- **Google Search Console** : indexation, couverture, requêtes.
- **Google Business Profile Manager** : fiche locale.
- **Google PageSpeed Insights / Lighthouse** : performance, Core Web Vitals.
- **Schema Markup Validator** (`https://validator.schema.org/`) : vérification JSON-LD.
- **Rich Results Test** (Google) : aperçu des rich snippets.
- **Ubersuggest** ou **Ahrefs Webmaster Tools** (gratuit pour son propre site) : suivi de positions, backlinks.
- **Screaming Frog** (gratuit jusqu'à 500 URLs) : audit technique on-page.
- **Plausible** ou **Matomo** : analytics RGPD-friendly.
