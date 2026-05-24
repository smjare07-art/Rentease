import { useEffect, useState }
from "react";

import axios from "axios";

function RentalManagement() {

  const [bookings, setBookings] =
  useState([]);


  // FETCH BOOKINGS

  const fetchBookings =
  async () => {

    try {

      const user =
      JSON.parse(

        localStorage.getItem("user")
      );


      const res =
      await axios.get(

        `http://localhost:5000/api/bookings/vendor/${user._id}`
      );


      setBookings(
        res.data
      );

    }

    catch (error) {

      console.log(error);

    }
  };


  // MARK RETURNED

  const markReturned =
  async (bookingId) => {

    try {

      const res =
      await axios.put(

        `http://localhost:5000/api/bookings/mark-returned/${bookingId}`
      );


      alert(
        res.data.message
      );


      fetchBookings();

    }

    catch (error) {

      console.log(error);

      alert(
        "Return Failed"
      );

    }
  };


  useEffect(() => {

    fetchBookings();

  }, []);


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

        Rental Management 🚀

      </h1>


      {/* GRID */}

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-8
      ">

        {

          bookings.map((booking)=>{


            // REMAINING DAYS

            const remainingDays =
            Math.ceil(

              (

                new Date(
                  booking.endDate
                )

                -

                new Date()

              )

              /

              (1000*60*60*24)

            );


            return (

              <div
                key={booking._id}
                className="
                  bg-white
                  rounded-3xl
                  shadow-lg
                  overflow-hidden
                "
              >

                {/* IMAGE */}

                <img
                  src={`http://localhost:5000/uploads/${booking.product?.image}`}
                  alt=""
                  className="
                    w-full
                    h-[250px]
                    object-cover
                  "
                />


                {/* CONTENT */}

                <div className="
                  p-6
                ">

                  {/* TITLE */}

                  <h2 className="
                    text-3xl
                    font-bold
                    text-slate-800
                  ">

                    {
                      booking.product?.title
                    }

                  </h2>


                  {/* USER */}

                  <p className="
                    mt-4
                    text-lg
                  ">

                    👤 Customer:
                    {" "}

                    <span className="
                      font-bold
                    ">

                      {
                        booking.user?.name
                      }

                    </span>

                  </p>


                  {/* EMAIL */}

                  <p className="
                    mt-2
                    text-gray-600
                  ">

                    📧
                    {
                      booking.user?.email
                    }

                  </p>


                  {/* QUANTITY */}

                  <p className="
                    mt-4
                    font-semibold
                  ">

                    📦 Quantity:
                    {" "}

                    {
                      booking.quantity
                    }

                  </p>


                  {/* DAYS */}

                  <p className="
                    mt-2
                    text-orange-600
                    font-bold
                  ">

                    ⏳
                    {
                      remainingDays
                    }

                    {" "}
                    Days Remaining

                  </p>


                  {/* PAYMENT */}

                  <div className="
                    mt-5
                    bg-blue-50
                    p-4
                    rounded-2xl
                  ">

                    <p className="
                      text-lg
                    ">

                      💰 Remaining Payment:

                    </p>


                    <h2 className="
                      text-3xl
                      font-bold
                      text-blue-700
                    ">

                      ₹
                      {
                        booking.remainingAmount
                      }

                    </h2>

                  </div>


                  {/* ADDRESS */}

                  <div className="
                    mt-5
                    bg-slate-100
                    p-4
                    rounded-2xl
                  ">

                    <h3 className="
                      text-xl
                      font-bold
                      mb-3
                    ">

                      📍 Delivery Address

                    </h3>


                    <p>

                      {
                        booking
                        .deliveryAddress
                        ?.fullAddress
                      }

                    </p>


                    <p className="
                      mt-2
                    ">

                      {
                        booking
                        .deliveryAddress
                        ?.city
                      }

                      {" "}

                      -

                      {" "}

                      {
                        booking
                        .deliveryAddress
                        ?.pincode
                      }

                    </p>

                  </div>


                  {/* MAP */}

                  <div className="
                    mt-5
                  ">

                    <iframe

                      title="map"

                      width="100%"

                      height="250"

                      className="
                        rounded-2xl
                      "

                      src={`https://maps.google.com/maps?q=${booking.deliveryAddress?.latitude},${booking.deliveryAddress?.longitude}&z=15&output=embed`}

                    />

                  </div>


                  {/* RETURN BUTTON */}

                  {

                    booking.returnRequested

                    &&

                    !booking.returned

                    &&

                    <button

                      className="
                        w-full
                        mt-6
                        bg-red-500
                        hover:bg-red-600
                        text-white
                        py-4
                        rounded-2xl
                        text-lg
                        font-bold
                      "

                      onClick={()=>

                        markReturned(
                          booking._id
                        )

                      }
                    >

                      Mark As Returned

                    </button>

                  }


                  {/* RETURNED */}

                  {

                    booking.returned

                    &&

                    <div className="
                      mt-6
                      bg-green-100
                      text-green-700
                      p-4
                      rounded-2xl
                      font-bold
                      text-center
                    ">

                      Product Returned ✅

                    </div>

                  }

                </div>

              </div>
            );

          })

        }

      </div>

    </div>
  );
}

export default RentalManagement;