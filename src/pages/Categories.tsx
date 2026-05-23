import { Link } from 'react-router-dom'
import { categories } from '../data/products'
import { CategoryCard } from '../components/ProductCard'

export default function Categories() {
  return (
    <section className="section page-intro">
      <div className="container page-intro-grid">
        <div>
          <p className="eyebrow">Collections</p>
          <h1>Quatre univers, une même signature olfactive</h1>
          <p className="section-lead">
            Chaque collection propose six parfums pour composer un rituel complet : bougie,
            fondants, brûleur ou coffret cadeau.
          </p>
        </div>
        <div className="intro-panel">
          <p className="intro-panel-title">Les quatre familles Healight</p>
          <ul>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link to={`/collections/${category.slug}`}>{category.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container category-grid category-grid--page">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </section>
  )
}
