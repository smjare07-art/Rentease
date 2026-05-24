import { useEffect, useState }
from "react";

import axios from "axios";
import {
  useNavigate
}
from "react-router-dom";


import Navbar
from "./components/Navbar";

import Sidebar
from "./components/Sidebar";

import ProductCard
from "./components/ProductCard";

import "./styles/Renter.css";
import MyBookings from "./MyBookings";

function RenterDashboard() {
  const navigate =
useNavigate();

  const [products, setProducts] =
  useState([]);


  // FETCH PRODUCTS

  const fetchProducts =
  async () => {

    try {

      const res =
      await axios.get(

        "http://localhost:5000/api/products/all"
      );

      setProducts(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    fetchProducts();

  }, []);


  return (

    <div className="renter-page">

      {/* NAVBAR */}

      <Navbar />


      {/* BODY */}

      <div className="renter-body">

        {/* SIDEBAR */}

        <Sidebar />


        {/* PRODUCTS */}

        <div className="products-section">

          {/* TOP */}

          <div className="products-top">

            <div>

              <h1>
                All Products
              </h1>
<button
              onClick={() =>
                navigate("/my-bookings")
              }
              className="
                bg-green-600
                hover:bg-green-700
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              my-bookings
            </button>
              <p>
                Showing
                {" "}
                {products.length}
                {" "}
                products
              </p>

            </div>

          </div>
          

          {/* PRODUCTS GRID */}

          <div className="products-grid">

            {products.map((product)=>(

              <ProductCard
                key={product._id}
                product={product}
              />

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default RenterDashboard;