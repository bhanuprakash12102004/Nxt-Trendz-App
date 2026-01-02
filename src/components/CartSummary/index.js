import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalAmount = cartList.reduce(
        (sum, each) => sum + each.price * each.quantity,
        0,
      )

      return (
        <div className="summary-container">
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <h1 className="order">Order Total:</h1>
            <h1 className="amount">RS {totalAmount}/-</h1>
          </div>

          <p className="no-of-items">{cartList.length} Items in cart</p>
          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
