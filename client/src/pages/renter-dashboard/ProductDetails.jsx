import { useEffect, useState }
from "react";

import axios from "axios";

import {
  useParams,
} from "react-router-dom";

import {
  FaStar,
  FaShoppingCart,
  FaBolt,
} from "react-icons/fa";

import Navbar
from "./components/Navbar";

import "./styles/ProductDetails.css";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] =
  useState(null);

  const [quantity, setQuantity] =
  useState(1);

  const [startDate, setStartDate] =
  useState("");

  const [endDate, setEndDate] =
  useState("");

  const [totalAmount, setTotalAmount] =
  useState(0);
  const [address, setAddress] =
useState("");

const [city, setCity] =
useState("");

const [pincode, setPincode] =
useState("");

const [latitude, setLatitude] =
useState("");

const [longitude, setLongitude] =
useState("");


  // FETCH PRODUCT

  const fetchProduct =
  async () => {

    try {

      const res =
      await axios.get(

        `http://localhost:5000/api/products/single/${id}`
      );

      setProduct(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    fetchProduct();

  }, []);


  // TOTAL CALCULATION

  useEffect(() => {

    if (

      startDate &&

      endDate &&

      product

    ) {

      const start =
      new Date(startDate);

      const end =
      new Date(endDate);

      const diffTime =
      Math.abs(end - start);

      const diffDays =
      Math.ceil(

        diffTime /

        (1000 * 60 * 60 * 24)
      );


      let total = 0;


      // DAY

      if (

        product.rentalType ===
        "day"

      ) {

        total =
        product.monthlyRent *
        diffDays;
      }


      // WEEK

      else if (

        product.rentalType ===
        "week"

      ) {

        total =
        product.monthlyRent *

        Math.ceil(diffDays / 7);
      }


      // MONTH

      else {

        total =
        product.monthlyRent *

        Math.ceil(diffDays / 30);
      }


      total =
      total * quantity;

      setTotalAmount(total);

    }

  }, 
  [

    startDate,

    endDate,

    quantity,

    product,

  ]);


  // ADD TO CART

  const addToCart =
  async () => {

    try {

      const user =
      JSON.parse(

        localStorage.getItem("user")
      );

      await axios.post(

        "http://localhost:5000/api/cart/add",

        {

          user:user._id,

          product:product._id,

          quantity,

        }
      );

      alert(
        "Added To Cart"
      );

    }

    catch (error) {

      console.log(error);

    }
  };


  // RENT NOW

 const handlePayment =
async () => {

  try {

    const user =
    JSON.parse(

      localStorage.getItem("user")
    );


    // CREATE ORDER

    const orderRes =
    await axios.post(

      "http://localhost:5000/api/bookings/create-payment-order",

      {

        amount:
        product.deposit,

      }
    );


    const order =
    orderRes.data;


    // RAZORPAY OPTIONS

    const options = {

      key:
      "rzp_test_SGtadFAcSDWJxt",

      amount:
      order.amount,

      currency:
      order.currency,

      name:
      "RentEase",

      description:
      "Deposit Payment",

      order_id:
      order.id,


      handler:
      async function (
        response
      ) {

        // SAVE BOOKING

        await axios.post(

          "http://localhost:5000/api/bookings/create",

          {

            user:user._id,

            product:product._id,

            quantity,

            startDate,

            endDate,

            totalAmount,


            deliveryAddress: {

              fullAddress:
              address,

              city,

              pincode,

              latitude,

              longitude,

            },


            paymentId:

            response
            .razorpay_payment_id,

          }
        );


        alert(

          "Booking Successful 🎉"

        );

      },


      prefill: {

        name:user.name,

        email:user.email,

      },


      theme: {

        color:"#2563eb",

      },

    };


    const razorpay =
    new window.Razorpay(
      options
    );

    razorpay.open();

  }

  catch (error) {

    console.log(error);

    alert(
      "Payment Failed"
    );

  }
};

const handleNext =
async () => {

  try {

    const user =
    JSON.parse(

      localStorage.getItem("user")
    );


    // VALIDATION

    if (

      !startDate ||

      !endDate ||

      !address ||

      !city ||

      !pincode

    ) {

      return alert(

        "Please Fill All Fields"
      );
    }


    // DIRECT BOOKING

    const res =
    await axios.post(

      "http://localhost:5000/api/bookings/create",

      {

        user:user._id,

        product:product._id,

        quantity,

        startDate,

        endDate,

        totalAmount,


        deliveryAddress: {

          fullAddress:
          address,

          city,

          pincode,

          latitude,

          longitude,

        },


        // FAKE PAYMENT

        paymentId:
        "TEST_PAYMENT_ID",

      }
    );


    alert(

      "Booking Successful 🎉"
    );


    console.log(
      res.data
    );

  }

  catch (error) {

    console.log(error);

    alert(

      error.response?.data
      ?.message

      ||

      "Booking Failed"
    );

  }
};
  if (!product) {

    return <h1>Loading...</h1>;
  }


  return (

    <div>

      {/* NAVBAR */}

      <Navbar />


      {/* MAIN */}

      <div className="
        product-details-page
      ">

        {/* IMAGE */}

        <div className="
          details-image-box
        ">

          <img
            src={`http://localhost:5000/uploads/${product.image}`}
            alt=""
            className="
              details-image
            "
          />

        </div>


        {/* CONTENT */}

        <div className="
          details-content
        ">

          {/* CATEGORY */}

          <p className="
            category
          ">

            {product.category}

          </p>


          {/* TITLE */}

          <h1>

            {product.title}

          </h1>


          {/* RATING */}

          <div className="
            rating-box
          ">

            <FaStar />

            <span>

              {
                product.rating
              }

              /5 Rating

            </span>

          </div>


          {/* PRICE */}

          <div className="
            price-box
          ">

            <h2>

              ₹
              {product.monthlyRent}

            </h2>

            <span>

              /{product.rentalType}

            </span>

          </div>


          {/* DEPOSIT */}

          <div className="
            deposit-box
          ">

            Security Deposit:
            ₹{product.deposit}

          </div>


          {/* STOCK */}

          <p className="
            text-red-500
            font-bold
            mt-4
          ">

            Remaining Stock:
            {" "}

            {
              product.remainingStock
            }

          </p>


          {/* DESCRIPTION */}

          <p className="
            description
          ">

            {product.description}

          </p>


          {/* CONDITION */}

          <div className="
            mt-5
          ">

            <span className="
              bg-green-100
              text-green-700
              px-4
              py-2
              rounded-full
              text-sm
              font-semibold
            ">

              {product.condition}
              {" "}
              Condition

            </span>

          </div>


          {/* ADDRESS */}

          <div className="
            mt-6
            bg-slate-100
            p-5
            rounded-2xl
          ">

            <h3 className="
              text-lg
              font-bold
              mb-3
            ">

              Product Location 📍

            </h3>


            <p className="
              text-gray-700
            ">

              {
                product.address
                ?.fullAddress
              }

            </p>


            <p className="
              text-gray-600
              mt-2
            ">

              {
                product.address
                ?.area
              },

              {
                product.address
                ?.city
              },

              {
                product.address
                ?.district
              },

              {
                product.address
                ?.state
              }

              -

              {
                product.address
                ?.pincode
              }

            </p>

          </div>


          {/* DELIVERY */}

          <div className="
            mt-5
            flex
            items-center
            justify-between
          ">

            <div className="
              bg-blue-50
              px-4
              py-3
              rounded-xl
            ">

              <p className="
                text-blue-700
                font-semibold
              ">

                Delivery:
                {" "}

                {

                  product.deliveryAvailable

                  ?

                  "Available 🚚"

                  :

                  "Pickup Only"

                }

              </p>

            </div>


            <div className="
              bg-orange-50
              px-4
              py-3
              rounded-xl
            ">

              <p className="
                text-orange-700
                font-semibold
              ">

                Delivery Charge:
                ₹
                {
                  product.deliveryCharge
                }

              </p>

            </div>

          </div>


          {/* QUANTITY */}

          <div className="
            quantity-box
          ">

            <button
              onClick={()=>

                quantity > 1 &&

                setQuantity(
                  quantity - 1
                )

              }
            >

              -

            </button>


            <span>

              {quantity}

            </span>


            <button
              onClick={()=>

                setQuantity(
                  quantity + 1
                )

              }
            >

              +

            </button>

          </div>


          {/* DATE SECTION */}

          <div className="
            mt-8
            grid
            grid-cols-1
            md:grid-cols-2
            gap-5
          ">

            {/* START */}

            <div>

              <label className="
                font-semibold
                text-gray-700
              ">

                Start Date

              </label>

              <input
                type="date"
                value={startDate}
                onChange={(e)=>

                  setStartDate(
                    e.target.value
                  )

                }
                className="
                  w-full
                  mt-2
                  border
                  p-3
                  rounded-xl
                "
              />

            </div>


            {/* END */}

            <div>

              <label className="
                font-semibold
                text-gray-700
              ">

                End Date

              </label>

              <input
                type="date"
                value={endDate}
                onChange={(e)=>

                  setEndDate(
                    e.target.value
                  )

                }
                className="
                  w-full
                  mt-2
                  border
                  p-3
                  rounded-xl
                "
              />

            </div>

          </div>


          {/* TOTAL RENT */}

          <div className="
            mt-8
            bg-blue-50
            p-5
            rounded-2xl
          ">

            <h2 className="
              text-2xl
              font-bold
              text-blue-700
            ">

              Total Rent:
              ₹{totalAmount}

            </h2>

          </div>

          {/* ADDRESS */}

<div className="
  mt-8
  grid
  grid-cols-1
  md:grid-cols-2
  gap-5
">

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
      p-3
      rounded-xl
    "
  />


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
      p-3
      rounded-xl
    "
  />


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
      p-3
      rounded-xl
    "
  />


  <input
    type="text"
    placeholder="Latitude"
    value={latitude}
    onChange={(e)=>
      setLatitude(
        e.target.value
      )
    }
    className="
      w-full
      border
      p-3
      rounded-xl
    "
  />


  <input
    type="text"
    placeholder="Longitude"
    value={longitude}
    onChange={(e)=>
      setLongitude(
        e.target.value
      )
    }
    className="
      w-full
      border
      p-3
      rounded-xl
    "
  />

</div>


          {/* BUTTONS */}

          <div className="
            details-buttons
          ">

            {/* ADD TO CART */}

            <button
              className="
                cart-btn
              "
              onClick={addToCart}
            >

              <FaShoppingCart />

              Add To Cart

            </button>


            {/* RENT NOW */}

           <button
  className="
    rent-btn
  "
  onClick={handlePayment}
>

  <FaBolt />

  Rent Now

</button>
 <button
  className="
    rent-btn
  "
  onClick={handleNext}
>

  <FaBolt />

 demo

</button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;