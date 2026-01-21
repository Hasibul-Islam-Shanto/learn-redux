import CreateProduct from "../components/CreateProduct";
import ProductList from "../components/ProductList";

function ProductsPage() {
  return (
    <div className="page">
      <div className="products-layout">
        <div className="form-column">
          <CreateProduct />
        </div>
        <div className="list-column">
          <ProductList />
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;
