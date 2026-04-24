import { Product } from '../../types'

interface ProductCardProps {
  product: Product
  onAddToCart: (id: number) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const formattedPrice = product.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  return (
    <article className="product-card">
      <div className="product-card-top">
        <span className="product-category">{product.category}</span>
      </div>

      <h2>{product.name}</h2>
      <p className="product-description">{product.description}</p>
      <p className="product-price">{formattedPrice}</p>

      {!product.inStock && <span className="badge">Esgotado</span>}

      <button
        className="primary-btn"
        onClick={() => onAddToCart(product.id)}
        disabled={!product.inStock}
      >
        Adicionar ao Carrinho
      </button>
    </article>
  )
}
