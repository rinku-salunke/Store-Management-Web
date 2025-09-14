import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";

function EditProducts() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, reset, setValue, handleSubmit } = useForm();

  const getEditProduct = () => {
    axios
      .get(`http://localhost:5001/products/${id}`)
      .then((res) => {
        if (res.status === 200) {
          for (let prop in res.data) {
            setValue(prop, res.data[prop]);
          }
        }
      })
      .catch((error) => {
        alert("Something Went Wrong");
        console.log(error);
      });
  };

  useEffect(getEditProduct, []);

  function onUpdateData(data) {
    axios
      .put(`http://localhost:5001/products/${id}`, data)
      .then((res) => {
        if (res.status === 200) {
          alert("Product Updated Successfully");
          navigate("/view");
        }
      })
      .catch((error) => {
        alert("Something Went Wrong");
        console.log(error);
      });
  }

  return (
    <div className="container d-flex justify-content-center">
      <div className="card bg-warning col-12 col-md-8 col-lg-6 mt-3 p-3 shadow">
        <h1 className="text-center fs-4 fs-md-3">Update Products Here</h1>
        <form onSubmit={handleSubmit(onUpdateData)}>
          <div className="mb-2">
            <label className="form-label">Enter Product Name</label>
            <input type="text" className="form-control" {...register("productName")} />
          </div>

          <div className="mb-2">
            <label className="form-label">Enter Product Description</label>
            <input type="text" className="form-control" {...register("description")} />
          </div>

          <div className="mb-2">
            <label className="form-label">Enter Product Category</label>
            <input type="text" className="form-control" {...register("category")} />
          </div>

          <div className="row">
            <div className="col-12 col-md-6 mb-2">
              <label className="form-label">Enter Product Price</label>
              <input type="number" className="form-control" {...register("price")} />
            </div>

            <div className="col-12 col-md-6 mb-2">
              <label className="form-label">Enter Product Stock</label>
              <input type="number" className="form-control" {...register("Quantity")} />
            </div>
          </div>

          <div className="mb-2">
            <label className="form-label">Enter Supplier Name</label>
            <input type="text" className="form-control" {...register("Supplier")} />
          </div>

          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" {...register("Instock")} />
            <label className="form-check-label ms-2">Is Product Available?</label>
          </div>

          <button className="w-100 btn btn-dark">Update</button>
        </form>
      </div>
    </div>
  );
}

export default EditProducts;
