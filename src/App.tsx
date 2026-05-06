import logo from './assets/logos/eureka-logo.png'
import './App.css'

const pillars = [
  {
    title: 'Pompe à chaleur',
    description:
      'Installation, entretien et dépannage Saunier Duval & Vaillant. 7 ans d’expérience, positionnement ambassadeur.',
  },
  {
    title: 'Climatisation',
    description:
      'Multi-marques (Panasonic, Mitsubishi, Daikin, Altech, Midea). Installations soignées, goulottes limitées au maximum.',
  },
  {
    title: 'Photovoltaïque',
    description:
      'Solutions solaires en partenariat avec FSI (French Solar Industrie). Certification QualiPV 36.',
  },
]

function App() {
  return (
    <main className="page">
      <header className="hero">
        <img src={logo} alt="Eureka — La maîtrise du climat" className="hero__logo" />
        <p className="hero__tagline">
          Une expertise, un devis, une installation.
        </p>
      </header>

      <section className="pillars">
        {pillars.map((p) => (
          <article key={p.title} className="pillar">
            <h2 className="pillar__title">{p.title}</h2>
            <p className="pillar__description">{p.description}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <p>Eureka — Site en construction</p>
      </footer>
    </main>
  )
}

export default App
