import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ViewProducts() {
  const [products, setProducts] = useState([]);

  const getAllProducts = () => {
    axios
      .get("http://localhost:5001/products")
      .then((res) => {
        if (res.status === 200) {
          setProducts(res.data);
        }
      })
      .catch((err) => console.error("Error fetching products:", err));
  };

  function onDeleteProduct(id) {
    axios.delete(`http://localhost:5001/products/${id}`).then((res) => {
      if (res.status === 200) {
        alert("Product Deleted");
        getAllProducts();
      }
    });
  }

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Products List</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark text-center">
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Description</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Supplier</th>
              <th>Instock</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.productName}</td>
                <td>{product.description}</td>
                <td>{product.category}</td>
                <td>{product.price}</td>
                <td>{product.Quantity}</td>
                <td>{product.Supplier}</td>
                <td>{product.Instock ? "Yes" : "No"}</td>
                <td>
                  <button onClick={() => onDeleteProduct(product.id)}>
                    <i class="bi bi-trash3"></i>
                  </button>
                  &nbsp; &nbsp;
                  <Link to={`/edit/${product.id}`}>
                    <i class="bi bi-pencil-square"></i>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewProducts;
