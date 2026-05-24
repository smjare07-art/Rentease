import { useEffect, useState }
from "react";

import axios from "axios";

import Navbar
from "./components/Navbar";

import {

  FaTrash,

  FaPlus,

  FaMinus,

  FaMapMarkerAlt,

} from "react-icons/fa";

import { useNavigate }
from "react-router-dom";

import "./styles/cart.css";

function Cart() {

  const navigate =
  useNavigate();

  const [cartItems, setCartItems] =
  useState([]);


  // USER

  const user =
  JSON.parse(

    localStorage.getItem("user")
  );


  // FETCH CART

  const fetchCart =
  async () => {

    try {

      const res =
      await axios.get(

        `http://localhost:5000/api/cart/${user._id}`
      );

      setCartItems(
        res.data
      );

    }

    catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    fetchCart();

  }, []);


  // REMOVE ITEM

  const removeItem =
  async (id) => {

    try {

      await axios.delete(

        `http://localhost:5000/api/cart/remove/${id}`
      );

      fetchCart();

    }

    catch (error) {

      console.log(error);

    }
  };


  // UPDATE QUANTITY

 const updateQuantity =
async (id, type) => {

  try {

    const item =
    cartItems.find(

      (item)=>

        item._id === id
    );


    let qty =
    item.quantity;


    if (type === "inc") {

      qty += 1;
    }

    else {

      qty =
      qty > 1

      ?

      qty - 1

      :

      1;
    }


    await axios.put(

      `http://localhost:5000/api/cart/update/${id}`,

      {

        quantity:qty
      }
    );


    fetchCart();

  }

  catch (error) {

    console.log(error);

  }
};
  // TOTAL

  const total =
  cartItems.reduce(

    (acc, item)=>

      acc +

      (

        item.product
        ?.monthlyRent || 0

      )

      *

      item.quantity,

    0
  );


  return (

    <div>

      {/* NAVBAR */}

      <Navbar />


      {/* PAGE */}

      <div className="
        cart-page
      ">

        {/* LEFT */}

        <div className="
          cart-left
        ">

          <h1>

            Shopping Cart 🛒

          </h1>


          {/* ITEMS */}

          {

            cartItems.length === 0

            ?

            <div className="
              empty-cart
            ">

              <h2>

                Cart Is Empty 😢

              </h2>

            </div>

            :

            cartItems

            .filter(

              (item)=>

                item.product
            )

            .map((item)=>(

              <div
                className="
                  cart-card
                "
                key={item._id}
              >

                {/* IMAGE */}

                <img
                  src={`http://localhost:5000/uploads/${item.product.image}`}
                  alt=""
                />


                {/* CONTENT */}

                <div className="
                  cart-content
                ">

                  {/* TITLE */}

                  <h2>

                    {
                      item.product.title
                    }

                  </h2>


                  {/* CATEGORY */}

                  <p>

                    {
                      item.product.category
                    }

                  </p>


                  {/* RENT */}

                  <h3>

                    ₹

                    {
                      item.product
                      ?.monthlyRent
                    }

                    /

                    {
                      item.product
                      ?.rentalType
                    }

                  </h3>


                  {/* STOCK */}

                  <span className="
                    stock
                  ">

                    Remaining Stock:
                    {" "}

                    {
                      item.product
                      ?.remainingStock
                    }

                  </span>


                  {/* LOCATION */}

                  <p className="
                    location
                  ">

                    <FaMapMarkerAlt />

                    {" "}

                    {
                      item.product
                      ?.address
                      ?.city
                    }

                  </p>


                  {/* QUANTITY */}

                  <div className="
                    quantity-box
                  ">

                    <button

                      onClick={()=>

                        updateQuantity(

                          item._id,

                          "dec"
                        )

                      }
                    >

                      <FaMinus />

                    </button>


                    <span>

                      {
                        item.quantity
                      }

                    </span>


                    <button

                      onClick={()=>

                        updateQuantity(

                          item._id,

                          "inc"
                        )

                      }
                    >

                      <FaPlus />

                    </button>

                  </div>

                </div>


                {/* DELETE */}

                <button
                  className="
                    delete-btn
                  "
                  onClick={()=>
                    removeItem(
                      item._id
                    )
                  }
                >

                  <FaTrash />

                </button>

              </div>

            ))

          }

        </div>


        {/* RIGHT */}

        <div className="
          cart-right
        ">

          <h2>

            Order Summary

          </h2>


          <div className="
            summary-row
          ">

            <span>

              Items

            </span>

            <span>

              {
                cartItems.length
              }

            </span>

          </div>


          <div className="
            summary-row
          ">

            <span>

              Delivery

            </span>

            <span>

              FREE

            </span>

          </div>


          {/* DEPOSIT */}

          <div className="
            summary-row
          ">

            <span>

              Deposit

            </span>

            <span>

              ₹

              {

                cartItems.reduce(

                  (acc,item)=>

                    acc +

                    (

                      item.product
                      ?.deposit || 0

                    ),

                  0
                )

              }

            </span>

          </div>


          {/* TOTAL */}

          <div className="
            summary-row total
          ">

            <span>

              Total

            </span>

            <span>

              ₹
              {total}

            </span>

          </div>


          {/* BUTTON */}

          <button
            className="
              checkout-btn
            "

            onClick={()=>

              navigate(
                "/checkout"
              )

            }
          >

            Proceed To Checkout 🚀

          </button>

        </div>

      </div>

    </div>
  );
}

export default Cart;