import { Thermometer, Snowflake, SunMedium, BadgeCheck, Award, GraduationCap, Wrench } from 'lucide-react'
import heroPhoto from './assets/photos/daikin-citronnier.jpeg'
import altechPhoto from './assets/photos/altech-exterieur.jpeg'
import bathroomPhoto from './assets/photos/salle-de-bain-renovee.jpeg'
import logoWhiteYellow from './assets/logos/eureka-logo-white-yellow.png'
import logoNavyGold from './assets/logos/eureka-logo-navy-gold.png'

const pillars = [
  {
    icon: Thermometer,
    eyebrow: 'Pôle 1',
    title: 'Pompe à chaleur',
    text: 'Saunier Duval et Vaillant. Sept ans d’expérience, statut ambassadeur. Installation, entretien, dépannage.',
    href: '/pompe-a-chaleur',
  },
  {
    icon: Snowflake,
    eyebrow: 'Pôle 2',
    title: 'Climatisation',
    text: 'Multi-marques (Panasonic, Mitsubishi, Daikin, Altech, Midea). Goulottes minimales, intégration soignée.',
    href: '/climatisation',
  },
  {
    icon: SunMedium,
    eyebrow: 'Pôle 3',
    title: 'Photovoltaïque',
    text: 'Solutions solaires en partenariat avec FSI (French Solar Industrie). Certification QualiPV 36.',
    href: '/photovoltaique',
  },
]

const qualifications = [
  {
    icon: BadgeCheck,
    title: 'QualiPV 36',
    text: 'Label de référence pour l’installation photovoltaïque, délivré par la CAPEB.',
    status: 'Obtenue',
  },
  {
    icon: Award,
    title: 'QualiPAC',
    text: 'Garantie de qualité pour l’installation des pompes à chaleur.',
    status: 'En cours',
  },
  {
    icon: GraduationCap,
    title: 'CAP Chauffagiste',
    text: 'Maintenance des équipements thermiques individuels.',
    status: 'Obtenu',
  },
  {
    icon: Wrench,
    title: 'BP Froid',
    text: 'Froid positif, négatif et industriel.',
    status: 'Obtenu',
  },
]

const process = [
  {
    number: '01',
    title: 'L’étude',
    text: 'Premier rendez-vous sur place. Nous mesurons, nous écoutons, nous étudions les options techniques.',
  },
  {
    number: '02',
    title: 'Le devis',
    text: 'Une proposition claire et chiffrée, sans surprise. Vous prenez votre décision en toute sérénité.',
  },
  {
    number: '03',
    title: 'L’installation',
    text: 'Mise en œuvre sous environ un mois. Finitions, intégration, propreté du chantier : la signature.',
  },
]

const stats = [
  {
    figure: '7',
    suffix: 'ans',
    label: 'd’expérience PAC',
    detail: 'Ambassadeur Saunier Duval & Vaillant.',
  },
  {
    figure: '5',
    suffix: '+',
    label: 'marques de climatisation',
    detail: 'Panasonic, Mitsubishi, Daikin, Altech, Midea. Recommandation neutre selon votre projet.',
  },
  {
    figure: '1',
    suffix: '/an',
    label: 'mise à jour des compétences',
    detail: 'Formations continues pour rester à la pointe des normes et des produits.',
  },
]

function App() {
  return (
    <>
      <header className="e-nav">
        <div className="e-container e-nav__inner">
          <a href="/" className="e-nav__logo" aria-label="Eurêka, accueil">
            <img src={logoNavyGold} alt="" />
          </a>
          <nav className="e-nav__menu" aria-label="Navigation principale">
            <ul className="e-nav__list">
              <li><a href="/savoir-faire" className="e-nav__link">Notre savoir-faire</a></li>
              <li><a href="/atelier" className="e-nav__link">L’atelier</a></li>
              <li><a href="/chantiers" className="e-nav__link">Chantiers signés</a></li>
              <li><a href="/contact" className="e-nav__link">Nous écrire</a></li>
            </ul>
          </nav>
          <a href="/contact" className="e-btn e-btn--primary e-nav__cta">
            Demander une étude
            <span className="e-btn__chevron" aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      <main>
        <section className="e-hero">
          <div className="e-container">
            <div className="e-hero__grid">
              <div className="e-hero__inner">
                <span className="e-hero__eyebrow">Artisan certifié · Maîtrise du climat</span>
                <h1 className="e-hero__title">
                  Le climat se maîtrise.<br />
                  <em>L’art aussi.</em>
                </h1>
                <div className="e-hero__ornament" aria-hidden="true">
                  <span className="e-hero__ornament__diamond"></span>
                  <span className="e-hero__ornament__line"></span>
                  <span className="e-hero__ornament__diamond e-hero__ornament__diamond--small"></span>
                  <span className="e-hero__ornament__line"></span>
                  <span className="e-hero__ornament__diamond"></span>
                </div>
                <p className="e-hero__lead">
                  Pompe à chaleur, climatisation, photovoltaïque : trois métiers, une seule
                  exigence. Que la technique se fasse oublier, et qu’il ne reste que le confort.
                </p>
                <div className="e-hero__actions">
                  <a href="/contact" className="e-btn e-btn--primary e-btn--lg">
                    Demander une étude
                    <span className="e-btn__chevron" aria-hidden="true">→</span>
                  </a>
                  <a href="/savoir-faire" className="e-btn e-btn--secondary e-btn--lg">
                    Notre savoir-faire
                  </a>
                </div>
              </div>
              <figure className="e-hero__visual">
                <div className="e-hero__visual__frame">
                  <img
                    src={heroPhoto}
                    alt="Console de climatisation Daikin intégrée sous une fenêtre cintrée, vue sur jardin avec citronnier"
                  />
                </div>
                <figcaption className="e-hero__visual__caption">
                  Console Daikin, intégration discrète sous fenêtre cintrée.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="e-section">
          <div className="e-container">
            <header className="e-section-header e-section-header--centered">
              <span className="e-section-header__eyebrow">Notre expertise</span>
              <h2 className="e-section-header__title">
                Un savoir-faire qui s’entretient
              </h2>
              <p className="e-section-header__subtitle">
                Ambassadeur des grandes marques, formations annuelles, recommandations
                neutres. La confiance se construit sur la durée.
              </p>
              <hr className="e-section-header__rule" />
            </header>

            <div className="e-stats">
              {stats.map(({ figure, suffix, label, detail }) => (
                <div key={label} className="e-stat">
                  <p className="e-stat__figure">
                    {figure}
                    <span className="e-stat__figure-suffix">{suffix}</span>
                  </p>
                  <p className="e-stat__label">{label}</p>
                  <p className="e-stat__detail">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="e-section e-section--alt">
          <div className="e-container">
            <header className="e-section-header e-section-header--centered">
              <span className="e-section-header__eyebrow">Nos qualifications</span>
              <h2 className="e-section-header__title">
                Des labels qui engagent
              </h2>
              <p className="e-section-header__subtitle">
                Quatre certifications qui attestent du sérieux administratif et technique
                de chaque chantier.
              </p>
              <hr className="e-section-header__rule" />
            </header>

            <div className="e-qualifs">
              {qualifications.map(({ icon: Icon, title, text, status }) => (
                <article key={title} className="e-qualif">
                  <span
                    className={`e-badge ${status === 'En cours' ? 'e-badge--muted e-badge--pending' : 'e-badge--soft'} e-qualif__status`}
                  >
                    {status}
                  </span>
                  <Icon className="e-qualif__icon" />
                  <h3 className="e-qualif__title">{title}</h3>
                  <p className="e-qualif__text">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="e-section">
          <div className="e-container">
            <header className="e-section-header e-section-header--centered">
              <span className="e-section-header__eyebrow">Nos pôles</span>
              <h2 className="e-section-header__title">
                Trois expertises au service de votre confort
              </h2>
              <p className="e-section-header__subtitle">
                Pompe à chaleur, climatisation, photovoltaïque : chaque pôle est mené avec
                le même soin du détail.
              </p>
              <hr className="e-section-header__rule" />
            </header>

            <div className="e-pillars">
              {pillars.map(({ icon: Icon, eyebrow, title, text, href }) => (
                <article key={title} className="e-card e-card--feature">
                  <Icon className="e-card__icon" size={32} strokeWidth={1.5} />
                  <span className="e-section-header__eyebrow">{eyebrow}</span>
                  <h3 className="e-card__title">{title}</h3>
                  <p className="e-card__text">{text}</p>
                  <div className="e-card__footer">
                    <a href={href} className="e-link">Découvrir ce pôle</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="e-section e-section--alt">
          <div className="e-container">
            <header className="e-section-header e-section-header--centered">
              <span className="e-section-header__eyebrow">Notre méthode</span>
              <h2 className="e-section-header__title">
                Une méthode en trois temps
              </h2>
              <p className="e-section-header__subtitle">
                Une approche simple, qui vous évite les zones d’ombre.
              </p>
              <hr className="e-section-header__rule" />
            </header>

            <div className="e-process">
              {process.map(({ number, title, text }) => (
                <div key={number} className="e-process__step">
                  <p className="e-process__number">{number}</p>
                  <hr className="e-process__rule" />
                  <h3 className="e-process__title">{title}</h3>
                  <p className="e-process__text">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="e-section">
          <div className="e-container">
            <header className="e-section-header e-section-header--centered">
              <span className="e-section-header__eyebrow">Chantiers signés</span>
              <h2 className="e-section-header__title">
                La preuve par l’installation
              </h2>
              <p className="e-section-header__subtitle">
                Quelques réalisations récentes, où l’intégration prime sur la démonstration technique.
              </p>
              <hr className="e-section-header__rule" />
            </header>

            <div className="e-chantiers">
              <a href="/chantiers" className="e-chantier">
                <div className="e-chantier__media">
                  <img src={heroPhoto} alt="Console Daikin intégrée sous fenêtre" />
                </div>
                <p className="e-chantier__caption">Console Daikin, intégration sous fenêtre cintrée</p>
              </a>
              <a href="/chantiers" className="e-chantier">
                <div className="e-chantier__media">
                  <img src={altechPhoto} alt="Unité extérieure Altech posée sur supports muraux" />
                </div>
                <p className="e-chantier__caption">Unité extérieure Altech, fixation soignée</p>
              </a>
              <a href="/chantiers" className="e-chantier">
                <div className="e-chantier__media">
                  <img src={bathroomPhoto} alt="Salle de bain rénovée en carrelage clair et robinetterie noire" />
                </div>
                <p className="e-chantier__caption">Rénovation complète de salle de bain</p>
              </a>
            </div>
          </div>
        </section>

        <section className="e-cta-band">
          <div className="e-container e-cta-band__inner">
            <h2 className="e-cta-band__title">Une expertise. Un devis. Une installation.</h2>
            <p className="e-cta-band__text">
              Étudions ensemble votre projet de rénovation énergétique. Réponse sous 48 heures.
            </p>
            <div className="e-cta-band__actions">
              <a href="/contact" className="e-btn e-btn--primary e-btn--lg">
                Demander une étude
                <span className="e-btn__chevron" aria-hidden="true">→</span>
              </a>
              <a href="tel:" className="e-btn e-btn--secondary e-btn--lg">
                Parler à un artisan
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="e-footer">
        <div className="e-container">
          <div className="e-footer__grid">
            <div>
              <img src={logoWhiteYellow} alt="Eurêka, la maîtrise du climat" className="e-footer__logo" />
              <p className="e-footer__manifesto">
                Une expertise. Un devis. Une installation.
              </p>
            </div>
            <div>
              <p className="e-footer__col-title">Nos pôles</p>
              <ul className="e-footer__list">
                <li><a href="/pompe-a-chaleur">Pompe à chaleur</a></li>
                <li><a href="/climatisation">Climatisation</a></li>
                <li><a href="/photovoltaique">Photovoltaïque</a></li>
                <li><a href="/plomberie">Plomberie & rénovation</a></li>
              </ul>
            </div>
            <div>
              <p className="e-footer__col-title">La maison</p>
              <ul className="e-footer__list">
                <li><a href="/atelier">L’atelier</a></li>
                <li><a href="/chantiers">Chantiers signés</a></li>
                <li><a href="/contact">Nous écrire</a></li>
                <li><a href="/mentions-legales">Mentions légales</a></li>
              </ul>
            </div>
          </div>
          <p className="e-footer__bottom">
            © {new Date().getFullYear()} Eurêka. Tous droits réservés.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
