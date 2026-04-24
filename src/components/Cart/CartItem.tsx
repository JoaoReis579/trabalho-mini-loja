import { CartItem as CartItemType } from '../../types'

interface CartItemProps {
  item: CartItemType
  onRemove: (productId: number) => void
}

export function CartItem({ item, onRemove }: CartItemProps) {
  const subtotal = item.product.price * item.quantity

  const formattedSubtotal = subtotal.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  return (
    <div className="cart-item">
      <div>
        <span className="cart-item-name">{item.product.name}</span>
        <span className="cart-item-quantity">Qtd: {item.quantity}</span>
      </div>
      <div className="cart-item-actions">
        <span className="cart-item-subtotal">{formattedSubtotal}</span>
        <button
          className="secondary-btn"
          onClick={() => onRemove(item.product.id)}
        >
          Remover
        </button>
      </div>
    </div>
  )
}
