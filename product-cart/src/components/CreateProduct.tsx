import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../redux/product/actions";

function CreateProduct() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !price || !image || !quantity) {
      alert("Please fill in all fields.");
      return;
    }
    const newProduct = {
      id: Date.now().toString(),
      name,
      price: parseFloat(price),
      image,
      quantity: parseInt(quantity, 10),
    };

    dispatch(addProduct(newProduct));

    setName("");
    setPrice("");
    setImage("");
    setQuantity("");
  };

  return (
    <div className="create-product-card">
      <h2>Create Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="product-name">Product Name</label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter product name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="product-price">Price</label>
          <input
            id="product-price"
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="product-image">Image URL</label>
          <input
            id="product-image"
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://example.com/image.jpg"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="product-quantity">Quantity</label>
          <input
            id="product-quantity"
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="1"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Create Product
        </button>
      </form>
    </div>
  );
}

export default CreateProduct;
