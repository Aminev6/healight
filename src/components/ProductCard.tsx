import { Link } from 'react-router-dom'
import type { Category, Scent } from '../data/products'
import { formatPrice, getScentPrice, getScentsForCategory } from '../data/products'

type ProductCardProps = {
  category: Category
  scent: Scent
}

export default function ProductCard({ category, scent }: ProductCardProps) {
  return (
    <article className="product-card">
      <div
        className={`product-card-visual${scent.image ? ' product-card-visual--image' : ''}`}
        style={
          scent.image
            ? undefined
            : {
                background: `linear-gradient(145deg, ${scent.accentSoft} 0%, ${scent.accent} 100%)`,
              }
        }
      >
        {scent.image ? (
          <img src={scent.image} alt={`Healight ${category.title} ${scent.name}`} loading="lazy" />
        ) : (
          <span className="product-card-initials" aria-hidden="true">
            {scent.name
              .split(' ')
              .map((word) => word[0])
              .join('')}
          </span>
        )}
        <span className="product-card-category">{category.title}</span>
      </div>
      <div className="product-card-body">
        <h3>{scent.name}</h3>
        <p>{scent.notes}</p>
        <div className="product-card-meta">
          <span>{formatPrice(getScentPrice(scent, category))}</span>
          <span className="product-card-chip">Parfum signature</span>
        </div>
      </div>
    </article>
  )
}

type CategoryCardProps = {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  const scentCount = getScentsForCategory(category.slug).length
  const ctaLabel =
    scentCount === 1
      ? category.slug === 'bruleur'
        ? 'Découvrir le brûleur'
        : 'Découvrir le coffret'
      : `Découvrir les ${scentCount} parfums`

  return (
    <Link to={`/collections/${category.slug}`} className="category-card">
      <div
        className={`category-card-visual category-card-visual--${category.slug}${
          category.image.startsWith('/') ? ' category-card-visual--photo' : ''
        }`}
        style={
          category.image.startsWith('/')
            ? undefined
            : { backgroundImage: `url(${category.image})` }
        }
      >
        {category.image.startsWith('/') ? (
          <img src={category.image} alt={`Healight ${category.title}`} loading="lazy" />
        ) : null}
        <span className="category-card-label">{category.subtitle}</span>
      </div>
      <div className="category-card-body">
        <h3>{category.title}</h3>
        <p>{category.description}</p>
        <span className="category-card-cta">{ctaLabel}</span>
      </div>
    </Link>
  )
}
