import { Link } from 'react-router-dom'
import { categories } from '../data/products'
import { CategoryCard } from '../components/ProductCard'

const pillars = [
  {
    title: 'Matières naturelles',
    copy: 'Cire de soja, huiles essentielles et parfums naturels pour des créations saines et sensorielles.',
  },
  {
    title: 'Fabrication artisanale',
    copy: 'Chaque pièce est pensée comme un rituel de soin, entre lumière, texture et parfum.',
  },
  {
    title: 'Univers marocain',
    copy: 'Une esthétique chaleureuse inspirée du bien-être marocain, des spas et des intérieurs apaisants.',
  },
]

const audiences = [
  'Femmes intéressées par le bien-être',
  'Amateurs de produits naturels',
  'Touristes',
  'Acheteurs de cadeaux',
  'Spas et hôtels',
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Marque artisanale de bien-être</p>
            <h1>
              Healight
              <span>l’art de soigner par la lumière</span>
            </h1>
            <p className="hero-text">
              Healight réunit bougies, melts, brûleurs et coffrets autour d’une promesse simple :
              transformer la flamme en moment de soin, avec des matières nobles et une esthétique
              douce inspirée du Maroc.
            </p>
            <div className="hero-actions">
              <Link to="/collections" className="button button-primary">
                Explorer les collections
              </Link>
              <Link to="/collections/bougies" className="button button-ghost">
                Voir les bougies
              </Link>
            </div>
          </div>

          <div className="hero-panel">
            <div className="hero-panel-top">
              <p className="hero-panel-kicker">Bougie 2 en 1</p>
              <h2>l’art de soigner par la lumière</h2>
              <p>
                Une bougie qui fond en huile de massage chaude et nourrissante, enrichie en huiles
                naturelles pour hydrater et apaiser la peau.
              </p>
            </div>
            <div className="hero-panel-stats">
              <div>
                <span>4</span>
                <p>collections</p>
              </div>
              <div>
                <span>6</span>
                <p>parfums par gamme</p>
              </div>
              <div>
                <span>100%</span>
                <p>esprit naturel</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-story">
        <div className="container story-grid">
          <div>
            <p className="eyebrow">Notre univers</p>
            <h2>Une marque née de la lumière et du soin</h2>
            <p className="section-lead">
              Healight imagine des rituels olfactifs pour la maison, le spa et les moments offerts.
              Des textures céramiques, des cires travaillées et des parfums délicats composent une
              expérience à la fois sensorielle et apaisante.
            </p>
          </div>
          <div className="story-cards">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="story-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-categories">
        <div className="container section-heading">
          <p className="eyebrow">Collections</p>
          <h2>Quatre familles, six parfums chacune</h2>
          <p className="section-lead">
            Bougies, melts, brûleurs et coffrets partagent la même palette olfactive pour composer
            un rituel cohérent, du premier parfum jusqu’au coffret cadeau.
          </p>
        </div>
        <div className="container category-grid">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="section section-audience">
        <div className="container audience-grid">
          <div>
            <p className="eyebrow">Pour qui</p>
            <h2>Une expérience pensée pour les amoureux du naturel</h2>
            <p className="section-lead">
              Healight s’adresse aux personnes en quête de douceur, aux voyageurs, aux acheteurs de
              cadeaux et aux établissements bien-être qui souhaitent une signature olfactive
              élégante.
            </p>
          </div>
          <ul className="audience-list">
            {audiences.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
