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
          <p>Obrigado pela compra. Seu pedido foi enviado com sucesso.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="page-container">
      <header className="page-header">
        <h1 className="page-title">Mini Loja</h1>
        <p className="page-description">
          Projeto simples de loja virtual com produtos, carrinho e formulario.
        </p>
        <p className="page-info">Itens no carrinho: {cartItems.length}</p>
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

      <div className="simple-layout">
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
