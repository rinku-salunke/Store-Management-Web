import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";

function AddProducts() {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSaveData(data) {
    axios
      .post("http://localhost:5001/products", data)
      .then((res) => {
        if (res.status === 201 || res.status === 200) {
          alert("Product Details Stored...");
          reset();
        }
      })
      .catch((error) => {
        alert("Something Went Wrong");
        console.log(error);
      });
  }

  return (
    <div className="container d-flex justify-content-center">
      <div className="card bg-info col-12 col-md-8 col-lg-6 mt-3 p-3 shadow">
        <h1 className="text-center fs-4 fs-md-3">Add Products Here</h1>
        <form onSubmit={handleSubmit(onSaveData)}>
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

          <button className="w-100 btn btn-success">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default AddProducts;
