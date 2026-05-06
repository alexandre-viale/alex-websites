import { Thermometer, Snowflake, SunMedium, ArrowRight } from 'lucide-react'

const pillars = [
  {
    icon: Thermometer,
    eyebrow: 'Pôle 1',
    title: 'Pompe à chaleur',
    text: 'Saunier Duval & Vaillant — sept ans d’expérience, statut ambassadeur. Installation, entretien, dépannage.',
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

const certifications = [
  { label: 'QualiPV 36', variant: 'soft' as const },
  { label: 'CAP Chauffagiste', variant: 'soft' as const },
  { label: 'BP Froid', variant: 'soft' as const },
  { label: 'QualiPAC — en cours', variant: 'pending' as const },
]

function App() {
  return (
    <>
      <header className="e-nav">
        <div className="e-container e-nav__inner">
          <a href="/" className="e-nav__logo" aria-label="Eurêka — accueil">
            Eurêka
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
          </a>
        </div>
      </header>

      <main>
        <section className="e-hero">
          <div className="e-container">
            <div className="e-hero__inner">
              <span className="e-hero__eyebrow">Artisan certifié — Maîtrise du climat</span>
              <h1 className="e-hero__title">
                Le climat se maîtrise.<br />
                <em>L’art aussi.</em>
              </h1>
              <p className="e-hero__lead">
                Pompe à chaleur, climatisation, photovoltaïque — trois métiers, une seule
                exigence : que la technique se fasse oublier, et qu’il ne reste que le confort.
              </p>
              <div className="e-hero__actions">
                <a href="/contact" className="e-btn e-btn--primary e-btn--lg">
                  Demander une étude
                </a>
                <a href="/savoir-faire" className="e-btn e-btn--secondary e-btn--lg">
                  Notre savoir-faire
                  <ArrowRight size={18} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="e-section e-section--alt">
          <div className="e-container">
            <header className="e-section-header e-section-header--centered">
              <span className="e-section-header__eyebrow">Nos pôles</span>
              <h2 className="e-section-header__title">
                Trois expertises au service de votre confort
              </h2>
              <p className="e-section-header__subtitle">
                Pompe à chaleur, climatisation, photovoltaïque — chaque pôle est mené avec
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

        <section className="e-section">
          <div className="e-container">
            <header className="e-section-header e-section-header--centered">
              <span className="e-section-header__eyebrow">Garanties</span>
              <h2 className="e-section-header__title">Nos qualifications</h2>
              <p className="e-section-header__subtitle">
                Des certifications obtenues, des compétences mises à jour chaque année.
              </p>
              <hr className="e-section-header__rule" />
            </header>
            <div className="e-certif">
              {certifications.map(({ label, variant }) => (
                <span
                  key={label}
                  className={`e-badge ${variant === 'pending' ? 'e-badge--muted e-badge--pending' : 'e-badge--soft'}`}
                >
                  {label}
                </span>
              ))}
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
              </a>
              <a href="tel:" className="e-btn e-btn--ghost e-btn--lg">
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
              <p className="e-footer__manifesto">
                Eurêka — la maîtrise du climat.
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
            © {new Date().getFullYear()} Eurêka — tous droits réservés.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
