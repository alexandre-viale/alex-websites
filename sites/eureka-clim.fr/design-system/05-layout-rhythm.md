# Eurêka, Layout Rhythm, Réorchestration de la Home

> Document de référence pour la cadence visuelle de la home page. Objectif, casser la monotonie de cinq sections successives en grilles de 3 à 4 cards, en variant les patterns sans toucher au contenu dicté par le CDC.

---

## 1. Diagnostic, le problème de cadence

La home actuelle enchaîne, après le hero, **cinq sections au pattern presque identique** :

| Section | Pattern actuel | Densité visuelle |
|---|---|---|
| Notre expertise (3 stats) | Grid 3 colonnes | Moyenne |
| Nos qualifications (4 cards) | Grid 4 colonnes | Moyenne |
| Nos pôles (3 cards) | Grid 3 colonnes | Moyenne |
| Notre méthode (3 étapes) | Grid 3 colonnes | Moyenne |
| Chantiers signés (3 photos) | Grid 3 colonnes | Moyenne |

**Symptôme**, le scroll devient un tapis roulant. L'œil n'a aucun pic, aucun creux, aucune respiration. La section header centrée (eyebrow, titre, sous-titre, filet or) se répète cinq fois et anesthésie.

**Principe directeur**, alterner trois registres d'intensité, avec une cadence type **Moyen, Bas, Haut, Moyen, Haut** (ou similaire), pour produire un battement plutôt qu'un plat.

---

## 2. Vision d'ensemble, la nouvelle cadence

```
Hero                       (Haute, déjà en place)
├── 1. Expertise           Bandeau hairline horizontal           BAS
├── 2. Qualifications      Frise en deux temps, label + détail   MOYEN-BAS
├── 3. Pôles               Mosaïque asymétrique, 1 large + 2     HAUT
├── 4. Méthode             Timeline horizontale ancrée au filet  MOYEN
├── 5. Chantiers           Mosaïque éditoriale 1 + 2 + légende   HAUT
CTA band                   (déjà en place, point d'orgue)
```

Chaque section a un **rôle dans la partition** plutôt qu'une simple fonction de contenu.

---

## 3. Section 1, Notre expertise, **Hairline Strip**

### 3.1. Pattern retenu
**Bandeau horizontal hairline**, les trois stats deviennent une **frise inline séparée par des filets verticaux or**, sur fond ivoire, sans card, sans ombre, sans header centré classique. Un seul intertitre court à gauche.

### 3.2. Pourquoi
- Casse net après le hero, on passe d'une composition riche à une **ligne de chiffres**, presque un colophon de magazine.
- La répétition du grand chiffre serif perdrait son impact si on le sortait dans une troisième card pleine. En frise, chaque chiffre devient un **point d'ancrage typographique**.
- Permet d'**occuper toute la largeur** sans empilement, donc de respirer après le hero plutôt que d'enchaîner un bloc dense.
- Densité voulue, **basse**. C'est une transition, pas une destination.

### 3.3. JSX simplifié

```jsx
<section className="e-strip">
  <div className="e-container e-strip__inner">
    <p className="e-strip__lede">
      <span className="e-strip__eyebrow">Notre expertise</span>
      Un savoir-faire qui s'entretient.
    </p>
    <ul className="e-strip__items">
      {stats.map(({ figure, suffix, label, detail }) => (
        <li key={label} className="e-strip__item">
          <p className="e-strip__figure">
            {figure}<span className="e-strip__suffix">{suffix}</span>
          </p>
          <p className="e-strip__label">{label}</p>
          <p className="e-strip__detail">{detail}</p>
        </li>
      ))}
    </ul>
  </div>
</section>
```

### 3.4. CSS

```css
/* === Strip, bandeau de chiffres en hairline ===
   Pas de card, pas d'ombre, juste une ligne typographique
   séparée par des filets or verticaux. Densité basse, transition. */
.e-strip {
  padding: var(--space-9) 0;
  background-color: var(--color-bg);
  border-block: 1px solid var(--color-border);
}
.e-strip__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  align-items: start;
}
@media (min-width: 1024px) {
  .e-strip__inner { grid-template-columns: 1fr 2.4fr; gap: var(--space-9); }
}
.e-strip__lede {
  font-family: var(--font-serif);
  font-size: var(--fs-h4);
  font-style: italic;
  font-weight: var(--fw-regular);
  color: var(--color-navy);
  margin: 0;
  max-inline-size: var(--measure-sm);
}
.e-strip__eyebrow {
  display: block;
  font-family: var(--font-sans);
  font-style: normal;
  font-size: var(--fs-overline);
  font-weight: var(--fw-semibold);
  letter-spacing: var(--ls-widest);
  text-transform: uppercase;
  color: var(--color-amber);
  margin-bottom: var(--space-3);
}
.e-strip__items {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-7);
}
@media (min-width: 768px) {
  .e-strip__items { grid-template-columns: repeat(3, 1fr); gap: 0; }
  .e-strip__item + .e-strip__item {
    padding-left: var(--space-8);
    border-left: 1px solid var(--color-gold);
  }
}
.e-strip__item {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.e-strip__figure {
  font-family: var(--font-serif);
  font-size: clamp(2.5rem, 1.6rem + 3.5vw, 3.815rem);
  font-weight: var(--fw-medium);
  line-height: 1;
  color: var(--color-navy);
  letter-spacing: var(--ls-tighter);
  margin: 0;
}
.e-strip__suffix {
  font-size: 0.4em;
  font-style: italic;
  color: var(--color-amber);
  margin-left: var(--space-2);
  vertical-align: top;
}
.e-strip__label {
  font-family: var(--font-sans);
  font-size: var(--fs-overline);
  font-weight: var(--fw-semibold);
  letter-spacing: var(--ls-widest);
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin: 0;
}
.e-strip__detail {
  font-family: var(--font-serif);
  font-size: var(--fs-body-sm);
  font-style: italic;
  color: var(--color-text-muted);
  margin: 0;
  max-inline-size: 32ch;
}
```

### 3.5. Rôle dans la cadence
**Intensité basse.** Ouverture sobre après le hero, on tend l'oreille avant d'écouter la pièce.

---

## 4. Section 2, Nos qualifications, **Split Manifesto + Liste tabulaire**

### 4.1. Pattern retenu
**Split 40 / 60**, à gauche un **manifesto court** sur les certifications (rôle éditorial, pourquoi ces labels comptent), à droite une **liste tabulaire en deux temps** (titre, statut, ligne de détail), façon **fiche d'identité** d'atelier. Plus aucune card en grid.

### 4.2. Pourquoi
- Quatre cards égales pour quatre certifications crée un effet « inventaire administratif ». La frise tabulaire **hiérarchise** sans tout aplatir.
- Le split apporte une **respiration latérale** après le bandeau hairline qui prend toute la largeur, donc rupture d'axe.
- L'intertitre sort du flux centré, il devient un **paragraphe d'auteur**, fidèle au ton « cultivé, posé » de la brand strategy.
- La liste tabulaire évoque le **diplôme encadré dans l'atelier**, pas la grille de badges SaaS.
- Densité voulue, **moyenne basse**. On informe, on ne démontre pas.

### 4.3. JSX simplifié

```jsx
<section className="e-section e-section--alt">
  <div className="e-container e-split">
    <div className="e-split__lead">
      <span className="e-section-header__eyebrow">Nos qualifications</span>
      <h2 className="e-split__title">Des labels qui engagent.</h2>
      <p className="e-split__text">
        Quatre certifications qui attestent du sérieux administratif et
        technique de chaque chantier. Nous les renouvelons et nous en
        passons de nouvelles, parce qu'un savoir-faire qui ne s'entretient
        pas se perd.
      </p>
    </div>
    <ol className="e-ledger">
      {qualifications.map(({ title, text, status }) => (
        <li key={title} className="e-ledger__row">
          <div className="e-ledger__head">
            <h3 className="e-ledger__title">{title}</h3>
            <span className={`e-badge ${status === 'En cours'
              ? 'e-badge--muted e-badge--pending'
              : 'e-badge--soft'}`}>{status}</span>
          </div>
          <p className="e-ledger__text">{text}</p>
        </li>
      ))}
    </ol>
  </div>
</section>
```

### 4.4. CSS

```css
/* === Split, colonne éditoriale + ledger tabulaire ===
   Le titre de section sort du flux centré. À droite, une liste
   en lignes séparées par filets, façon fiche d'atelier. */
.e-split {
  display: grid;
  gap: var(--space-9);
  grid-template-columns: 1fr;
  align-items: start;
}
@media (min-width: 1024px) {
  .e-split { grid-template-columns: 0.85fr 1.15fr; gap: var(--space-10); }
}
.e-split__lead {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  position: sticky;
  top: calc(80px + var(--space-7));
  align-self: start;
}
.e-split__title {
  font-size: var(--fs-h2);
  margin: 0;
  text-wrap: balance;
}
.e-split__text {
  font-family: var(--font-serif);
  font-size: var(--fs-body-lg);
  font-style: italic;
  line-height: var(--lh-normal);
  color: var(--color-text-muted);
  margin: 0;
  max-inline-size: var(--measure-sm);
}

/* Ledger, liste tabulaire en lignes hairline */
.e-ledger {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--color-border-strong);
}
.e-ledger__row {
  padding: var(--space-7) 0;
  border-bottom: 1px solid var(--color-border);
  display: grid;
  gap: var(--space-3);
}
.e-ledger__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-5);
}
.e-ledger__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h4);
  font-weight: var(--fw-medium);
  color: var(--color-navy);
  margin: 0;
}
.e-ledger__text {
  font-family: var(--font-serif);
  font-size: var(--fs-body);
  line-height: var(--lh-normal);
  color: var(--color-text-muted);
  margin: 0;
  max-inline-size: var(--measure-md);
}
```

### 4.5. Rôle dans la cadence
**Intensité moyenne basse.** Premier infléchissement de l'axe horizontal vers un split, on commence à reconnaître une variété de compositions.

---

## 5. Section 3, Nos pôles, **Mosaïque asymétrique 1 large + 2**

### 5.1. Pattern retenu
**Mosaïque asymétrique**, le pôle phare (Pompe à chaleur, Saunier Duval / Vaillant, qui porte le statut ambassadeur) prend une **carte verticale plein-pied avec photo de matière**, les deux autres pôles s'empilent à droite en **cards plus compactes sans visuel**. Le bloc large ancre, les deux compagnons rythment.

### 5.2. Pourquoi
- Sort enfin du « 3 cards égales » qui dilue tous les pôles à parts égales. Or la PAC est l'**axe de preuve principal** (sept ans, ambassadeur), elle mérite plus d'espace.
- L'asymétrie est un **marqueur visuel fort** sans gimmick, c'est la composition d'une page de magazine soigné.
- Apporte enfin une **photo de matière** dans le flux, conformément au mood « cuivre, panneau, bois, pierre ».
- Premier vrai pic visuel après deux sections sobres.
- Densité voulue, **haute**.

### 5.3. JSX simplifié

```jsx
<section className="e-section">
  <div className="e-container">
    <header className="e-section-header">
      <span className="e-section-header__eyebrow">Nos pôles</span>
      <h2 className="e-section-header__title">
        Trois expertises, une même exigence.
      </h2>
      <hr className="e-section-header__rule" />
    </header>

    <div className="e-mosaic">
      <article className="e-mosaic__hero">
        <figure className="e-mosaic__media">
          <img src={pacPhoto} alt="Pompe à chaleur Saunier Duval, façade enduite, intégration soignée" />
        </figure>
        <div className="e-mosaic__body">
          <span className="e-section-header__eyebrow">Pôle 1</span>
          <h3 className="e-mosaic__title">Pompe à chaleur</h3>
          <p className="e-mosaic__sub">Saunier Duval &amp; Vaillant</p>
          <p className="e-mosaic__text">
            Sept ans d'expérience, statut ambassadeur. Installation,
            entretien, dépannage.
          </p>
          <a href="/pompe-a-chaleur" className="e-link">Découvrir ce pôle</a>
        </div>
      </article>

      <article className="e-mosaic__side">
        <span className="e-section-header__eyebrow">Pôle 2</span>
        <h3 className="e-mosaic__title">Climatisation</h3>
        <p className="e-mosaic__sub">Multi-marques, intégration soignée</p>
        <p className="e-mosaic__text">
          Panasonic, Mitsubishi, Daikin, Altech, Midea. Goulottes
          minimisées, recommandation neutre selon le projet.
        </p>
        <a href="/climatisation" className="e-link">Découvrir ce pôle</a>
      </article>

      <article className="e-mosaic__side">
        <span className="e-section-header__eyebrow">Pôle 3</span>
        <h3 className="e-mosaic__title">Photovoltaïque</h3>
        <p className="e-mosaic__sub">Partenaire FSI</p>
        <p className="e-mosaic__text">
          Solutions solaires en partenariat avec French Solar Industrie.
          Certification QualiPV 36 obtenue.
        </p>
        <a href="/photovoltaique" className="e-link">Découvrir ce pôle</a>
      </article>
    </div>
  </div>
</section>
```

### 5.4. CSS

```css
/* === Mosaïque asymétrique 1 + 2 ===
   Le pôle phare prend la pleine hauteur à gauche avec photo,
   les deux compagnons s'empilent à droite. Densité haute. */
.e-mosaic {
  display: grid;
  gap: var(--space-6);
  grid-template-columns: 1fr;
}
@media (min-width: 1024px) {
  .e-mosaic {
    grid-template-columns: 1.25fr 1fr;
    grid-template-rows: 1fr 1fr;
  }
  .e-mosaic__hero { grid-column: 1; grid-row: 1 / span 2; }
}

.e-mosaic__hero {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  border-top: 2px solid var(--color-gold);
}
.e-mosaic__media {
  margin: 0;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}
@media (min-width: 1024px) {
  .e-mosaic__media { aspect-ratio: 5 / 4; }
}
.e-mosaic__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.e-mosaic__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-7);
}
.e-mosaic__side {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-7);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  border-left: 2px solid var(--color-gold);
}
.e-mosaic__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: var(--fw-medium);
  color: var(--color-navy);
  margin: 0;
}
.e-mosaic__sub {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: var(--fs-body);
  color: var(--color-amber);
  margin: 0;
}
.e-mosaic__text {
  font-family: var(--font-serif);
  font-size: var(--fs-body-sm);
  line-height: var(--lh-normal);
  color: var(--color-text-muted);
  margin: 0;
  max-inline-size: var(--measure-sm);
}
.e-mosaic__hero .e-mosaic__title { font-size: var(--fs-h2); }
.e-mosaic__hero .e-mosaic__body { padding: var(--space-8); }
```

### 5.5. Rôle dans la cadence
**Intensité haute.** Premier pic, premier souffle visuel large, premier vrai contact avec la matière photographique.

---

## 6. Section 4, Notre méthode, **Timeline horizontale ancrée**

### 6.1. Pattern retenu
**Timeline horizontale**, les trois étapes ne sont plus posées en grid de cards, elles sont alignées sur **un même filet or continu**, avec gros chiffre serif italique au-dessus du filet et titre + texte en dessous. La continuité du trait incarne la promesse « une expertise, un devis, une installation ».

### 6.2. Pourquoi
- Le contenu est intrinsèquement séquentiel, le filet horizontal **traduit littéralement** le parcours, ce que trois cards isolées ne font pas.
- Réutilise le **filet or** déjà signature de la marque, sans en inventer un nouveau.
- Apporte une **respiration verticale** après le pic mosaïque, on revient à du linéaire mais pas à du tabulaire, c'est une variante.
- Sur fond `--neutral-50`, la section reste calme, elle prépare le pic suivant.
- Densité voulue, **moyenne**.

### 6.3. JSX simplifié

```jsx
<section className="e-section e-section--alt">
  <div className="e-container">
    <header className="e-section-header e-section-header--centered">
      <span className="e-section-header__eyebrow">Notre méthode</span>
      <h2 className="e-section-header__title">
        Une expertise. Un devis. Une installation.
      </h2>
      <hr className="e-section-header__rule" />
    </header>

    <ol className="e-timeline">
      {process.map(({ number, title, text }) => (
        <li key={number} className="e-timeline__step">
          <p className="e-timeline__number">{number}</p>
          <span className="e-timeline__node" aria-hidden="true"></span>
          <h3 className="e-timeline__title">{title}</h3>
          <p className="e-timeline__text">{text}</p>
        </li>
      ))}
    </ol>
  </div>
</section>
```

### 6.4. CSS

```css
/* === Timeline, frise horizontale ancrée sur un filet or ===
   Trois étapes alignées sur un même rail, losange or à chaque jalon.
   Densité moyenne, lecture séquentielle. */
.e-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-8);
  grid-template-columns: 1fr;
  position: relative;
}
@media (min-width: 768px) {
  .e-timeline {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-7);
  }
  /* Le rail or qui relie les trois jalons */
  .e-timeline::before {
    content: '';
    position: absolute;
    top: calc(var(--space-7) + 1.6em);
    left: 8%;
    right: 8%;
    height: 1px;
    background: var(--color-gold);
    z-index: 0;
  }
}
.e-timeline__step {
  position: relative;
  display: grid;
  grid-template-rows: auto auto auto auto;
  gap: var(--space-4);
  padding-top: var(--space-2);
  z-index: 1;
}
.e-timeline__number {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(2.5rem, 1.8rem + 2.5vw, 3.052rem);
  font-weight: var(--fw-medium);
  line-height: 1;
  color: var(--color-gold);
  margin: 0;
}
.e-timeline__node {
  display: block;
  width: 10px;
  height: 10px;
  background: var(--color-gold);
  transform: rotate(45deg);
  margin: var(--space-2) 0;
  box-shadow: 0 0 0 4px var(--neutral-50);
}
.e-timeline__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h4);
  font-weight: var(--fw-medium);
  color: var(--color-navy);
  margin: 0;
}
.e-timeline__text {
  font-family: var(--font-serif);
  font-size: var(--fs-body-sm);
  line-height: var(--lh-normal);
  color: var(--color-text-muted);
  margin: 0;
  max-inline-size: var(--measure-sm);
}
```

### 6.5. Rôle dans la cadence
**Intensité moyenne.** Plateau apaisé entre les deux pics visuels (pôles et chantiers). On lit, on se laisse guider.

---

## 7. Section 5, Chantiers signés, **Mosaïque éditoriale 1 + 2 + légende**

### 7.1. Pattern retenu
**Mosaïque éditoriale asymétrique**, une grande photo verticale à gauche (le chantier signature), à droite deux photos plus petites empilées **et un encart de légende italique** qui occupe la quatrième case. Façon double page magazine d'architecture.

### 7.2. Pourquoi
- Trois photos en grid 3 colonnes égales aplatissent la valeur photographique. La mosaïque **hiérarchise un chantier signature** et donne envie d'aller voir la galerie complète.
- La case légende, en italique sur fond ivoire avec filet or à gauche, **éditorialise** la section au lieu de la traiter en simple inventaire.
- Reprend la grammaire de l'asymétrie déjà établie dans la section pôles, ce qui crée une **rime visuelle** entre les deux pics, sans copier (ici, c'est une mosaïque 4 cases, là c'était 3).
- Sert de pont vers le CTA band, dernier pic chromatique navy / or de la page.
- Densité voulue, **haute**.

### 7.3. JSX simplifié

```jsx
<section className="e-section">
  <div className="e-container">
    <header className="e-section-header">
      <span className="e-section-header__eyebrow">Chantiers signés</span>
      <h2 className="e-section-header__title">La preuve par l'installation.</h2>
      <hr className="e-section-header__rule" />
    </header>

    <div className="e-gallery">
      <a href="/chantiers" className="e-gallery__hero">
        <img src={heroPhoto} alt="Console Daikin intégrée sous fenêtre cintrée, vue jardin" />
        <span className="e-gallery__caption">
          Console Daikin, intégration sous fenêtre cintrée
        </span>
      </a>

      <a href="/chantiers" className="e-gallery__tile">
        <img src={altechPhoto} alt="Unité extérieure Altech, fixation soignée" />
        <span className="e-gallery__caption">
          Unité extérieure Altech, fixation soignée
        </span>
      </a>

      <a href="/chantiers" className="e-gallery__tile">
        <img src={bathroomPhoto} alt="Salle de bain rénovée, carrelage clair, robinetterie noire" />
        <span className="e-gallery__caption">
          Rénovation complète de salle de bain
        </span>
      </a>

      <aside className="e-gallery__note">
        <p>
          Trois métiers, une même exigence, que la technique se fasse oublier
          et qu'il ne reste que le confort.
        </p>
        <a href="/chantiers" className="e-link">Voir tous les chantiers</a>
      </aside>
    </div>
  </div>
</section>
```

### 7.4. CSS

```css
/* === Galerie éditoriale, mosaïque 1 + 2 + note ===
   Photo signature à gauche pleine hauteur, deux tuiles à droite,
   et un encart éditorial italique en quatrième case. Densité haute. */
.e-gallery {
  display: grid;
  gap: var(--space-5);
  grid-template-columns: 1fr;
}
@media (min-width: 1024px) {
  .e-gallery {
    grid-template-columns: 1.2fr 1fr 1fr;
    grid-template-rows: auto auto;
    gap: var(--space-6);
  }
  .e-gallery__hero { grid-column: 1; grid-row: 1 / span 2; }
  .e-gallery__note { grid-column: 3; grid-row: 2; }
}

.e-gallery__hero,
.e-gallery__tile {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  text-decoration: none;
  color: inherit;
  position: relative;
}
.e-gallery__hero img,
.e-gallery__tile img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--dur-slow) var(--ease-out);
}
.e-gallery__hero {
  position: relative;
  overflow: hidden;
}
.e-gallery__hero img { aspect-ratio: 4 / 5; }
.e-gallery__tile { overflow: hidden; }
.e-gallery__tile img { aspect-ratio: 4 / 3; }
.e-gallery__hero:hover img,
.e-gallery__tile:hover img { transform: scale(1.03); }

.e-gallery__caption {
  position: absolute;
  left: var(--space-4);
  bottom: var(--space-4);
  padding: var(--space-3) var(--space-5);
  background: var(--color-ivory);
  border-left: 2px solid var(--color-gold);
  font-family: var(--font-serif);
  font-style: italic;
  font-size: var(--fs-body-sm);
  color: var(--color-navy);
  max-width: 80%;
  box-shadow: var(--shadow-sm);
}

.e-gallery__note {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-5);
  padding: var(--space-7);
  background: var(--color-bg);
  border-top: 2px solid var(--color-gold);
}
.e-gallery__note p {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: var(--fs-body-lg);
  line-height: var(--lh-normal);
  color: var(--color-navy);
  margin: 0;
}
```

### 7.5. Rôle dans la cadence
**Intensité haute.** Dernier pic avant le CTA band, on referme la démonstration par la matière, l'image, le fait, et on enchaîne sur le navy plein.

---

## 8. Bilan, la nouvelle partition

```
Hero                Haute          composition complexe, photo, ornement
Strip expertise     Basse          frise hairline pleine largeur
Split qualifs       Moyenne basse  manifesto + ledger tabulaire
Mosaïque pôles      Haute          1 large photographique + 2 cards
Timeline méthode    Moyenne        rail or horizontal sur fond alt
Galerie chantiers   Haute          1 + 2 photos + note italique
CTA band            Haute          navy plein, or, ponctuation finale
```

### Trois patterns différents au minimum, atteint, cinq utilisés en réalité
1. **Hairline strip** (Expertise)
2. **Split + ledger** (Qualifications)
3. **Mosaïque asymétrique 1 + 2** (Pôles)
4. **Timeline horizontale ancrée** (Méthode)
5. **Galerie éditoriale 1 + 2 + note** (Chantiers)

### Section header, varier la mise en page
- Sections **basses ou tabulaires** (strip, split) sortent du `e-section-header--centered`, elles utilisent un eyebrow + titre **alignés à gauche**, intégrés dans le bloc de gauche du split.
- Sections **hautes** (mosaïque, galerie) gardent un section header aligné à gauche, plus court, sans subtitle, pour ne pas concurrencer l'image.
- Seule la **timeline méthode** garde le header centré, parce que la composition qui suit est elle-même symétrique.

### Filet or, fil rouge mais varié
- Strip, **filets verticaux** entre items.
- Mosaïque pôles, **filet horizontal en top** sur la card hero, **vertical à gauche** sur les sides.
- Timeline, **filet horizontal continu** qui relie les jalons.
- Galerie, **filet en bordure gauche** sur la note italique.

Le même token (`--color-gold`) joue **quatre rôles différents** selon le contexte, ce qui produit l'unité sans la monotonie.

---

## 9. Checklist de validation cadence

Avant de pousser la home, vérifier que :

- [ ] Aucune **deux sections successives** ne partagent le même pattern.
- [ ] Au moins **deux sections** sortent du `e-section-header--centered`.
- [ ] L'**œil rencontre une photographie** au moins une fois entre le hero et le CTA, hors hero (mosaïque pôles + galerie chantiers).
- [ ] Le **filet or** apparaît dans au moins trois orientations différentes sur la page.
- [ ] Aucune section successive ne combine fond ivoire + grid de cards à ombre, on alterne **fond, traitement, axe**.
- [ ] La promesse `Une expertise. Un devis. Une installation.` est lisible **deux fois** (timeline + CTA band), c'est l'ancre éditoriale.
