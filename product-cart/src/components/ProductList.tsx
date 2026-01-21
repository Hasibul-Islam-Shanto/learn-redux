import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/rootReducers";
import { addToCart } from "../redux/cart/actions";
import type { Product } from "../types";
import { updateProduct } from "../redux/product/actions";

function ProductList() {
  const products = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch();
  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
    dispatch(
      updateProduct({
        ...product,
        quantity: product.quantity - 1,
      }),
    );
  };
  return (
    <div className="product-list-section">
      <h2>Products</h2>
      <div className="product-grid">
        {products.length === 0 ? (
          <p className="empty-message">No products yet. Create one!</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/200x200?text=No+Image";
                  }}
                />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">${product.price.toFixed(2)}</p>
                <p className="stock">Stock: {product.quantity}</p>
                <button
                  className="btn btn-primary"
                  disabled={product.quantity === 0}
                  onClick={() => handleAddToCart(product)}
                >
                  {product.quantity === 0 ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductList;
