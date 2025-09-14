import React from "react";
import img from "../assets/store.jpeg";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div
      style={{
        background: "#1e1e1e", // dark background
        padding: "6px",
        display:"flex",
        justifyContent:"space-between"
      }}
    >
      <img src={img} alt="image not found"style={{
          width: "70px",   // smaller size
          height: "auto",  // keeps aspect ratio
          borderRadius: "6px", // smooth corners
          boxShadow: "0px 3px 8px rgba(0,0,0,0.4)", // softer shadow
        }}
      />
      <div className="mt-2">
        <Link className="btn btn-light me-4" to={'/add'}>Add Products</Link>
        <Link className="btn btn-light" to={'/view'}>View Products</Link>
      </div>
    </div>
  );
}

export default Header;
