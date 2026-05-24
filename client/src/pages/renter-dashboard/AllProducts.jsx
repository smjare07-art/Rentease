import { useEffect, useState }
from "react";

import axios from "axios";

import Navbar
from "./components/Navbar";

import Sidebar
from "./components/Sidebar";

import ProductCard
from "./components/ProductCard";

import "./styles/Renter.css";

function AllProducts() {

  // PRODUCTS

  const [products, setProducts] =
  useState([]);


  // LOADING

  const [loading, setLoading] =
  useState(true);


  // SEARCH

  const [search, setSearch] =
  useState("");


  // FILTERED PRODUCTS

  const [filteredProducts,
  setFilteredProducts] =
  useState([]);


  // FETCH PRODUCTS

  const fetchProducts =
  async () => {

    try {

      setLoading(true);

      const res =
      await axios.get(

        "http://localhost:5000/api/products/all"
      );


      // ONLY AVAILABLE PRODUCTS

      const availableProducts =
      res.data.filter(

        (item)=>
          item.availability === true
      );


      setProducts(
        availableProducts
      );

      setFilteredProducts(
        availableProducts
      );

      setLoading(false);

    }

    catch (error) {

      console.log(error);

      setLoading(false);

    }
  };


  useEffect(() => {

    fetchProducts();

  }, []);


  // SEARCH FILTER

  useEffect(() => {

    const filtered =
    products.filter((product)=>

      product.title
      .toLowerCase()
      .includes(
        search.toLowerCase()
      )

      ||

      product.category
      .toLowerCase()
      .includes(
        search.toLowerCase()
      )

      ||

      product.address?.city
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

    );

    setFilteredProducts(
      filtered
    );

  }, [search, products]);


  return (

    <div className="
      renter-page
    ">

      {/* NAVBAR */}

      <Navbar />


      {/* BODY */}

      <div className="
        renter-body
      ">

        {/* SIDEBAR */}

        <Sidebar />


        {/* PRODUCTS */}

        <div className="
          products-section
        ">

          {/* TOP */}

          <div className="
            products-top
          ">

            <div>

              <h1>

                Explore Rentals 🚀

              </h1>


              <p>

                Showing
                {" "}

                {
                  filteredProducts.length
                }

                {" "}

                products

              </p>

            </div>


            {/* SEARCH */}

            <div className="
              search-box
            ">

              <input
                type="text"
                placeholder="
                  Search furniture,
                  appliances,
                  city...
                "
                value={search}
                onChange={(e)=>
                  setSearch(
                    e.target.value
                  )
                }
                className="
                  search-input
                "
              />

            </div>

          </div>


          {/* LOADING */}

          {

            loading

            ?

            <div className="
              loading-box
            ">

              <h2>

                Loading Products...

              </h2>

            </div>

            :

            <>
              {/* EMPTY */}

              {

                filteredProducts.length === 0

                ?

                <div className="
                  empty-box
                ">

                  <h2>

                    No Products Found 😢

                  </h2>

                </div>

                :

                /* GRID */

                <div className="
                  products-grid
                ">

                  {

                    filteredProducts.map(

                      (product)=>(

                        <ProductCard

                          key={
                            product._id
                          }

                          product={
                            product
                          }

                        />

                      )

                    )

                  }

                </div>

              }

            </>

          }

        </div>

      </div>

    </div>
  );
}

export default AllProducts;