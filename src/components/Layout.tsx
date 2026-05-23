import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { categories } from '../data/products'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="site-shell">
      <header className={`site-header${isHome ? ' site-header--home' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand-lockup">
            <img src="/images/healight-logo.png" alt="Healight" className="brand-logo" />
            <span className="brand-tagline">l’art de soigner par la lumière</span>
          </Link>

          <nav className="site-nav" aria-label="Navigation principale">
            <NavLink to="/" end>
              Accueil
            </NavLink>
            <NavLink to="/collections">Collections</NavLink>
            {categories.map((category) => (
              <NavLink key={category.slug} to={`/collections/${category.slug}`}>
                {category.title}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="footer-eyebrow">Healight</p>
            <p className="footer-lead">l’art de soigner par la lumière</p>
            <p className="footer-copy">
              Univers inspiré du bien-être marocain, matières naturelles et fabrication artisanale.
            </p>
          </div>
          <div>
            <p className="footer-eyebrow">Collections</p>
            <ul className="footer-links">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link to={`/collections/${category.slug}`}>{category.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-eyebrow">Relation clientèle</p>
            <p className="footer-copy">
              Conseils personnalisés, réponses rapides et expérience soignée sur Instagram et TikTok.
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Healight. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
