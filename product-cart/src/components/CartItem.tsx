import type { CartItem } from "../types";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cart/actions";
import type { RootState } from "../redux/rootReducers";
import { updateProduct } from "../redux/product/actions";

const CartItem = ({ item }: { item: CartItem }) => {
  const dispatch = useDispatch();
  const products = useSelector((state: RootState) => state.products);

  const handleIncreaseCartItem = () => {
    const product = products.find((p) => p.id === item.product.id);
    if (product && product.quantity > 0) {
      dispatch(increaseQuantity(item.product.id));
      dispatch(
        updateProduct({
          ...product,
          quantity: product.quantity - 1,
        }),
      );
    }
  };

  const handleDecreaseCartItem = () => {
    const product = products.find((p) => p.id === item.product.id);
    if (product) {
      dispatch(decreaseQuantity(item.product.id));
      dispatch(
        updateProduct({
          ...product,
          quantity: product.quantity + 1,
        }),
      );
    }
  };

  const handleRemoveCartItem = () => {
    const product = products.find((p) => p.id === item.product.id);
    if (product) {
      dispatch(removeFromCart(item.product.id));
      dispatch(
        updateProduct({
          ...product,
          quantity: product.quantity + item.quantity,
        }),
      );
    }
  };

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img
          src={item.product.image}
          alt={item.product.name}
          style={{
            width: "100px",
            height: "100px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/100x100?text=No+Image";
          }}
        />
      </div>
      <div className="cart-item-details">
        <div className="cart-item-info">
          <h3>{item.product.name}</h3>
          <p className="price">${item.product.price.toFixed(2)}</p>
        </div>
        <div className="cart-item-controls">
          <div className="quantity-controls">
            <button
              className="btn btn-quantity"
              onClick={handleDecreaseCartItem}
            >
              -
            </button>
            <span className="quantity">{item.quantity}</span>
            <button
              className="btn btn-quantity"
              onClick={handleIncreaseCartItem}
            >
              +
            </button>
          </div>
          <button className="btn btn-remove" onClick={handleRemoveCartItem}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
