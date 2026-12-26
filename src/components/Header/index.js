import {AiOutlineShoppingCart} from 'react-icons/ai'
import './index.css'

const Header = ({cartItems, restaurantName}) => {
  const getCartItemsCount = () =>
    cartItems.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <header className="nav-header">
      <h1 className="logo-heading">{restaurantName}</h1>
      <div className="cart-orders-container">
        <p className="my-orders-text">My Orders</p>
        <div className="cart-icon-container">
          <AiOutlineShoppingCart className="cart-icon" />
          <span className="cart-count-badge">{getCartItemsCount()}</span>
        </div>
      </div>
    </header>
  )
}

export default Header
