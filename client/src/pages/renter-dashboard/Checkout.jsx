import { useEffect, useState }
from "react";

import axios from "axios";

import { useNavigate }
from "react-router-dom";

function Checkout() {

  const navigate =
  useNavigate();

  const [cartItems, setCartItems] =
  useState([]);

  const [address, setAddress] =
  useState("");

  const [city, setCity] =
  useState("");

  const [pincode, setPincode] =
  useState("");

  const [startDate, setStartDate] =
  useState("");

  const [endDate, setEndDate] =
  useState("");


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


  // TOTAL

  const total =
  cartItems.reduce(

    (acc,item)=>

      acc +

      (

        item.product
        ?.monthlyRent || 0

      )

      *

      item.quantity,

    0
  );


  // DEPOSIT

  const deposit =
  cartItems.reduce(

    (acc,item)=>

      acc +

      (

        item.product
        ?.deposit || 0

      ),

    0
  );


  // PLACE ORDER

  const placeOrder =
  async () => {

    try {

      // VALIDATION

      if (

        !address ||

        !city ||

        !pincode ||

        !startDate ||

        !endDate

      ) {

        return alert(

          "Fill All Fields"
        );
      }


      // FILTER VALID PRODUCTS

      const validItems =

      cartItems.filter(

        (item)=>

          item.product
      );


      // CHECK EMPTY

      if (

        validItems.length === 0

      ) {

        return alert(

          "No Valid Products In Cart"
        );
      }


      // LOOP BOOKINGS

      for (

        const item of validItems

      ) {

        await axios.post(

          "http://localhost:5000/api/bookings/create",

          {

            user:user._id,

            product:
            item.product?._id,

            quantity:
            item.quantity,

            startDate,

            endDate,

            totalAmount:

            (

              item.product
              ?.monthlyRent || 0

            )

            *

            item.quantity,


            deliveryAddress: {

              fullAddress:
              address,

              city,

              pincode,

            },


            paymentId:
            "TEST_PAYMENT",

          }
        );
      }


      // CLEAR CART

      await axios.delete(

        `http://localhost:5000/api/cart/clear/${user._id}`
      );


      alert(

        "Booking Successful 🎉"
      );


      navigate(
        "/my-bookings"
      );

    }

    catch (error) {

      console.log(error);

      alert(

        error.response?.data
        ?.message ||

        "Booking Failed"
      );

    }
  };


  return (

    <div className="
      min-h-screen
      bg-slate-100
      p-10
    ">

      <h1 className="
        text-4xl
        font-bold
        mb-10
      ">

        Checkout 🚀

      </h1>


      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-10
      ">

        {/* LEFT */}

        <div className="
          bg-white
          p-6
          rounded-3xl
          shadow-lg
        ">

          <h2 className="
            text-2xl
            font-bold
            mb-6
          ">

            Delivery Details

          </h2>


          {/* ADDRESS */}

          <input
            type="text"
            placeholder="Full Address"
            value={address}
            onChange={(e)=>
              setAddress(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-4
              rounded-2xl
              mb-5
            "
          />


          {/* CITY */}

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e)=>
              setCity(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-4
              rounded-2xl
              mb-5
            "
          />


          {/* PINCODE */}

          <input
            type="text"
            placeholder="Pincode"
            value={pincode}
            onChange={(e)=>
              setPincode(
                e.target.value
              )
            }
            className="
              w-full
              border
              p-4
              rounded-2xl
              mb-5
            "
          />


          {/* DATES */}

          <div className="
            grid
            grid-cols-2
            gap-5
          ">

            <input
              type="date"
              value={startDate}
              onChange={(e)=>
                setStartDate(
                  e.target.value
                )
              }
              className="
                border
                p-4
                rounded-2xl
              "
            />


            <input
              type="date"
              value={endDate}
              onChange={(e)=>
                setEndDate(
                  e.target.value
                )
              }
              className="
                border
                p-4
                rounded-2xl
              "
            />

          </div>

        </div>


        {/* RIGHT */}

        <div className="
          bg-white
          p-6
          rounded-3xl
          shadow-lg
        ">

          <h2 className="
            text-2xl
            font-bold
            mb-6
          ">

            Order Summary

          </h2>


          {

            cartItems

            .filter(

              (item)=>

                item.product
            )

            .map((item)=>(

              <div
                key={item._id}
                className="
                  flex
                  justify-between
                  mb-5
                  border-b
                  pb-4
                "
              >

                <div>

                  <h3 className="
                    font-bold
                  ">

                    {
                      item.product.title
                    }

                  </h3>


                  <p>

                    Qty:
                    {" "}

                    {
                      item.quantity
                    }

                  </p>

                </div>


                <h3 className="
                  font-bold
                ">

                  ₹

                  {

                    (

                      item.product
                      ?.monthlyRent || 0

                    )

                    *

                    item.quantity

                  }

                </h3>

              </div>

            ))

          }


          {/* TOTAL */}

          <div className="
            mt-8
            border-t
            pt-5
          ">

            {/* DEPOSIT */}

            <div className="
              flex
              justify-between
              mb-4
            ">

              <span>

                Deposit

              </span>

              <span>

                ₹
                {deposit}

              </span>

            </div>


            {/* TOTAL */}

            <div className="
              flex
              justify-between
              text-2xl
              font-bold
            ">

              <span>

                Total

              </span>

              <span>

                ₹
                {total}

              </span>

            </div>

          </div>


          {/* BUTTON */}

          <button
            className="
              w-full
              mt-8
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-4
              rounded-2xl
              text-lg
              font-bold
            "
            onClick={placeOrder}
          >

            Place Order 🚀

          </button>

        </div>

      </div>

    </div>
  );
}

export default Checkout;