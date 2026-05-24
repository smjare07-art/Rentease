import { useEffect, useState }
from "react";

import axios from "axios";

function MyBookings() {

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

        `http://localhost:5000/api/bookings/user/${user._id}`
      );


      setBookings(
        res.data
      );

    }

    catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    fetchBookings();

  }, []);
const requestMaintenance =
async (booking)=>{

  try {

    const issue =
    prompt(

      "Enter Issue"
    );


    if (!issue) return;


    await axios.post(

      "http://localhost:5000/api/maintenance/create",

      {

        booking:
        booking._id,

        user:
        booking.user,

        product:
        booking.product._id,

        issue,

      }
    );


    alert(

      "Maintenance Request Sent"
    );

  }

  catch (error) {

    console.log(error);

  }
};

  // RETURN REQUEST

  const requestReturn =
  async (bookingId) => {

    try {

      const res =
      await axios.put(

        `http://localhost:5000/api/bookings/request-return/${bookingId}`
      );


      alert(
        res.data.message
      );


      fetchBookings();

    }

    catch (error) {

      console.log(error);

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

        My Bookings 📦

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


                  {/* STATUS */}

                  <div className="
                    mt-4
                  ">

                    <span className="
                      bg-green-100
                      text-green-700
                      px-4
                      py-2
                      rounded-full
                      font-semibold
                    ">

                      {
                        booking.status
                      }

                    </span>

                  </div>


                  {/* RENT DATE */}

                  <div className="
                    mt-5
                  ">

                    <p>

                      📅 Start:
                      {" "}

                      {

                        new Date(
                          booking.startDate
                        )

                        .toLocaleDateString()

                      }

                    </p>


                    <p className="
                      mt-2
                    ">

                      📅 End:
                      {" "}

                      {

                        new Date(
                          booking.endDate
                        )

                        .toLocaleDateString()

                      }

                    </p>

                  </div>


                  {/* DAYS */}

                  <p className="
                    mt-5
                    text-orange-600
                    font-bold
                  ">

                    ⏳
                    {
                      remainingDays
                    }

                    Days Remaining

                  </p>


                  {/* PAYMENT */}

                  <div className="
                    mt-5
                    bg-blue-50
                    p-4
                    rounded-2xl
                  ">

                    <p>

                      💰 Deposit Paid:
                    </p>


                    <h2 className="
                      text-3xl
                      font-bold
                      text-blue-700
                    ">

                      ₹
                      {
                        booking.depositAmount
                      }

                    </h2>


                    <p className="
                      mt-3
                    ">

                      Remaining:
                      ₹
                      {
                        booking.remainingAmount
                      }

                    </p>

                  </div>


                  {/* RETURN BUTTON */}

                  {

                    !booking.returnRequested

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

                        requestReturn(
                          booking._id
                        )

                      }
                    >

                      Request Return

                    </button>
                    

                  }
                  <a

  href={`http://localhost:5000/api/bookings/invoice/${booking._id}`}

  target="_blank"

  rel="noreferrer"

  className="
    w-full
    mt-3
    bg-blue-600
    hover:bg-blue-700
    text-white
    py-3
    rounded-2xl
    font-bold
    flex
    items-center
    justify-center
  "
>

  Download Invoice 📄

</a>
                  <button

  className="
    w-full
    mt-3
    bg-orange-500
    hover:bg-orange-600
    text-white
    py-3
    rounded-2xl
    font-bold
  "

  onClick={()=>

    requestMaintenance(
      booking
    )

  }
>

  Request Maintenance 🛠️

</button>

                  {/* RETURN REQUESTED */}

                  {

                    booking.returnRequested

                    &&

                    !booking.returned

                    &&

                    <div className="
                      mt-6
                      bg-yellow-100
                      text-yellow-700
                      p-4
                      rounded-2xl
                      font-bold
                      text-center
                    ">

                      Return Requested ⏳

                    </div>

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

export default MyBookings;