import { useState } from 'react'
import { ProductCard } from '../components/ProductCard/ProductCard'
import { Cart } from '../components/Cart/Cart'
import { CheckoutForm } from '../components/CheckoutForm/CheckoutForm'
import { products } from '../data/products'
import { CartItem, CheckoutData } from '../types'

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [submitted, setSubmitted] = useState(false)

  function handleAddToCart(productId: number) {
    const product = products.find((p) => p.id === productId)
    if (!product) return

    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === productId)
      if (existing) {
        return prev.map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  function handleRemove(productId: number) {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
  }

  function handleCheckout(data: CheckoutData) {
    console.log('Pedido finalizado:', data)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main className="page-container">
        <section className="section success-panel">
          <h1>Pedido realizado com sucesso!</h1>
          <p>Obrigado por comprar na nossa mini loja. Seu pedido foi finalizado com sucesso.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="page-container">
      <header className="page-hero">
        <div>
          <p className="eyebrow">Loja de testes</p>
          <h1 className="page-title">Mini Loja</h1>
          <p className="page-description">
            Aproveite a experiência de compra e finalize seu pedido com poucos cliques.
          </p>
        </div>
        <div className="hero-card">
          <p className="hero-card-title">Carrinho</p>
          <p>{cartItems.length} item{cartItems.length === 1 ? '' : 's'} selecionado(s)</p>
          <p>
            {cartItems.length === 0
              ? 'Adicione produtos ao carrinho para ver o total.'
              : 'Revise os produtos e finalize a compra.'}
          </p>
        </div>
      </header>

      <section className="section">
        <div className="section-header">
          <h2>Produtos</h2>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      <div className="content-columns">
        <section className="section">
          <div className="section-header">
            <h2>Carrinho</h2>
          </div>
          <Cart items={cartItems} onRemove={handleRemove} />
        </section>

        <section className="section">
          <div className="section-header">
            <h2>Finalizar Compra</h2>
          </div>
          <CheckoutForm onSubmit={handleCheckout} />
        </section>
      </div>
    </main>
  )
}
