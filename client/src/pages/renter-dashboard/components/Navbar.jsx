import {

  FaBell,

  FaHeart,

  FaShoppingCart,

  FaUserCircle,

  FaSearch,

} from "react-icons/fa";

import {

  useEffect,

  useState,

} from "react";

import axios
from "axios";

import {
  useNavigate
} from "react-router-dom";

import "./../styles/Renter.css";

import logo
from "../components/LOGO.PNG";

function Navbar() {

  const navigate =
  useNavigate();


  // USER

  const user =
  JSON.parse(

    localStorage.getItem("user")
  );


  // STATES

  const [notifications, setNotifications] =
  useState([]);

  const [showNotifications, setShowNotifications] =
  useState(false);


  // FETCH NOTIFICATIONS

  const fetchNotifications =
  async ()=>{

    try {

      const res =
      await axios.get(

        `http://localhost:5000/api/notifications/${user._id}`
      );

      setNotifications(
        res.data
      );

    }

    catch (error) {

      console.log(error);

    }
  };


  // USE EFFECT

  useEffect(()=>{

    if (user?._id) {

      fetchNotifications();
    }

  }, []);


  // MARK READ

  const markRead =
  async (id)=>{

    try {

      await axios.put(

        `http://localhost:5000/api/notifications/read/${id}`
      );

      fetchNotifications();

    }

    catch (error) {

      console.log(error);

    }
  };


  return (

    <div className="navbar">

      {/* LEFT */}

      <div className="navbar-left">

        <img
          src={logo}
          alt=""
          className="nav-logo"
        />

        <h1>

          Rent
          <span>Ease</span>

        </h1>

      </div>


      {/* SEARCH */}

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="
          Search furniture &
          appliances...
          "
        />

      </div>


      {/* RIGHT */}

      <div className="navbar-right">

        {/* WISHLIST */}

        <button>

          <FaHeart />

        </button>


        {/* CART */}

        <button
          onClick={() =>
            navigate("/cart")
          }
        >

          <FaShoppingCart />

        </button>


        {/* NOTIFICATION */}

        <div className="
          relative
        ">

          <button

            onClick={()=>

              setShowNotifications(

                !showNotifications
              )

            }

            className="
              relative
            "
          >

            <FaBell />


            {/* COUNT */}

            {

              notifications.filter(

                (n)=>

                  !n.read
              ).length > 0

              &&

              <span className="
                absolute
                -top-2
                -right-2
                bg-red-500
                text-white
                text-xs
                px-2
                py-1
                rounded-full
              ">

                {

                  notifications.filter(

                    (n)=>

                      !n.read
                  ).length

                }

              </span>

            }

          </button>


          {/* DROPDOWN */}

          {

            showNotifications

            &&

            <div className="
              absolute
              right-0
              mt-4
              w-[350px]
              bg-white
              shadow-2xl
              rounded-2xl
              p-4
              z-50
            ">

              <h2 className="
                text-xl
                font-bold
                mb-4
              ">

                Notifications 🔔

              </h2>


              {

                notifications.length === 0

                ?

                <p>

                  No Notifications

                </p>

                :

                notifications.map((notification)=>(

                  <div
                    key={notification._id}
                    className="
                      border-b
                      py-3
                    "
                  >

                    <h3 className="
                      font-bold
                    ">

                      {
                        notification.title
                      }

                    </h3>


                    <p className="
                      text-sm
                      mt-1
                    ">

                      {
                        notification.message
                      }

                    </p>


                    {

                      !notification.read

                      &&

                      <button

                        className="
                          mt-2
                          text-blue-600
                          text-sm
                        "

                        onClick={()=>

                          markRead(
                            notification._id
                          )

                        }
                      >

                        Mark As Read

                      </button>

                    }

                  </div>

                ))

              }

            </div>

          }

        </div>


        {/* PROFILE */}

        <button>

          <FaUserCircle />

        </button>

      </div>

    </div>
  );
}

export default Navbar;