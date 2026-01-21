import { useSelector } from "react-redux";
import type { RootState } from "../redux/rootReducers";
import CartItem from "./CartItem";

function Cart() {
  const cartItems = useSelector((state: RootState) => state.carts);
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );

  return (
    <div className="cart-section">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty-message">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>
          <div className="cart-summary">
            <div className="summary-row">
              <span>Total Items:</span>
              <span>{totalQuantity}</span>
            </div>
            <div className="summary-row total">
              <span>Total Price:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
