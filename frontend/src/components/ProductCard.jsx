import { Link } from "react-router-dom";

function ProductCard({ product, onDelete }) {
  let stockq ="";

  if(product.stockQuantity>10){
    stockq =<span style={{color:"green"}}>Stock is normal</span>
  }if(product.stockQuantity>1 && product.stockQuantity<=10){
    stockq = <span style={{color:"red"}}>Stocl is Low</span>
  }if(product.stockQuantity==0){
    stockq = <span style={{color:"yellow"}}>out of Stock</span>
  }
 
  return (
    <div className="card">
      <img
        src={product.imageUrl || "https://via.placeholder.com/400x200?text=Product"}
        alt={product.name}
        className="card-image"
      />
      <h3>{product.name}</h3>
      <p><strong>Brand:</strong> {product.brand}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Stock Quantity</strong> {product.stockQuantity} </p>
      {stockq}

      <p>{product.description}</p>
      <div className="card-actions">
        <Link className="btn secondary" to={`/edit-product/${product._id}`}>Edit</Link>
        <button className="btn danger" onClick={() => onDelete(product._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
