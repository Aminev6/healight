import { Link, Navigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import {
  categories,
  getCategory,
  getCategoryPriceLabel,
  getScentsForCategory,
  type CategorySlug,
} from '../data/products'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = slug ? getCategory(slug) : undefined

  if (!category) {
    return <Navigate to="/collections" replace />
  }

  const scents = getScentsForCategory(category.slug as CategorySlug)
  const availabilityLabel =
    scents.length === 1
      ? category.slug === 'bruleur'
        ? '1 brûleur disponible'
        : '1 coffret disponible'
      : `${scents.length} parfums disponibles`

  return (
    <section className="section category-page">
      <div className="container category-page-header">
        <p className="eyebrow">{category.subtitle}</p>
        <h1>{category.title}</h1>
        <p className="section-lead">{category.description}</p>
        <div className="category-page-meta">
          <span className="category-page-price">
            {getCategoryPriceLabel(category, scents)}
          </span>
          <span className="category-page-count">{availabilityLabel}</span>
        </div>
        <div className="category-page-nav">
          {categories.map((item) => (
            <Link
              key={item.slug}
              to={`/collections/${item.slug}`}
              className={item.slug === category.slug ? 'is-active' : undefined}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>

      <div className="container product-grid">
        {scents.map((scent) => (
          <ProductCard key={`${category.slug}-${scent.id}`} category={category} scent={scent} />
        ))}
      </div>
    </section>
  )
}
