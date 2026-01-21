import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import type { RootState } from "../redux/rootReducers";

function Navigation() {
  const cartItems = useSelector((state: RootState) => state.carts);
  console.log("🚀 ~ Cart ~ cartItems:", cartItems);
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">RedCartux</h1>
        <div className="nav-links">
          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Products
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Cart ({totalQuantity})
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
