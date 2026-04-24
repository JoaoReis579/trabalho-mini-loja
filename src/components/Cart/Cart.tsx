import { CartItem as CartItemType } from '../../types'
import { CartItem } from './CartItem'

interface CartProps {
  items: CartItemType[]
  onRemove: (productId: number) => void
}

export function Cart({ items, onRemove }: CartProps) {
  const total = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  )

  const formattedTotal = total.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  if (items.length === 0) {
    return <p className="empty-cart">Seu carrinho está vazio</p>
  }

  return (
    <section className="cart-panel">
      <ul className="cart-items">
        {items.map((item) => (
          <li key={item.product.id}>
            <CartItem item={item} onRemove={onRemove} />
          </li>
        ))}
      </ul>
      <p className="cart-total">Total: {formattedTotal}</p>
    </section>
  )
}
