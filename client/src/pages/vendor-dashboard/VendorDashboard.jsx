import {
  FaBoxOpen,
  FaPlusCircle,
  FaSignOutAlt,
  FaHome,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function VendorDashboard() {

  const navigate = useNavigate();

  const logoutHandler = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");
  };

  return (

    <div className="
      min-h-screen
      flex
      bg-slate-100
    ">

      {/* SIDEBAR */}

      <div className="
        w-[260px]
        bg-slate-900
        text-white
        p-6
      ">

        {/* LOGO */}

        <h1 className="
          text-3xl
          font-bold
          mb-10
        ">
          Rent<span className="text-blue-500">
            Ease
          </span>
        </h1>


        {/* MENU */}

        <div className="space-y-4">

          <button
            className="
              flex
              items-center
              gap-3
              w-full
              bg-slate-800
              hover:bg-blue-600
              p-3
              rounded-xl
              transition
            "
          >

            <FaHome />

            Dashboard

          </button>


          <button
            onClick={() =>
              navigate("/vendor-products")
            }
            className="
              flex
              items-center
              gap-3
              w-full
              bg-slate-800
              hover:bg-blue-600
              p-3
              rounded-xl
              transition
            "
          >

            <FaPlusCircle />

            Add Product

          </button>


          <button
            className="
              flex
              items-center
              gap-3
              w-full
              bg-slate-800
              hover:bg-blue-600
              p-3
              rounded-xl
              transition
            "
          >

            <FaBoxOpen />

            My Products

          </button>

        </div>


        {/* LOGOUT */}

        <button
          onClick={logoutHandler}
          className="
            mt-10
            flex
            items-center
            gap-3
            bg-red-600
            hover:bg-red-700
            px-4
            py-3
            rounded-xl
            transition
            w-full
          "
        >

          <FaSignOutAlt />

          Logout

        </button>

      </div>


      {/* MAIN CONTENT */}

      <div className="
        flex-1
        p-10
      ">

        {/* TOP */}

        <div className="
          flex
          justify-between
          items-center
          mb-10
        ">

          <div>

            <h1 className="
              text-4xl
              font-bold
              text-slate-800
            ">
              Vendor Dashboard 🚀
            </h1>

            <p className="
              text-gray-500
              mt-2
            ">
              Manage your rental products
            </p>

          </div>

        </div>


        {/* STATS */}

        <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-6
        ">

          {/* CARD 1 */}

          <div className="
            bg-white
            rounded-2xl
            p-6
            shadow-md
          ">

            <h2 className="
              text-gray-500
              mb-2
            ">
              Total Products
            </h2>

            <h1 className="
              text-4xl
              font-bold
              text-blue-600
            ">
              12
            </h1>

          </div>


          {/* CARD 2 */}

          <div className="
            bg-white
            rounded-2xl
            p-6
            shadow-md
          ">

            <h2 className="
              text-gray-500
              mb-2
            ">
              Active Rentals
            </h2>

            <h1 className="
              text-4xl
              font-bold
              text-green-600
            ">
              7
            </h1>

          </div>


          {/* CARD 3 */}

          <div className="
            bg-white
            rounded-2xl
            p-6
            shadow-md
          ">

            <h2 className="
              text-gray-500
              mb-2
            ">
              Monthly Revenue
            </h2>

            <h1 className="
              text-4xl
              font-bold
              text-purple-600
            ">
              ₹24K
            </h1>

          </div>

        </div>


        {/* QUICK ACTIONS */}

        <div className="mt-10">

          <h2 className="
            text-2xl
            font-bold
            mb-6
          ">
            Quick Actions
          </h2>

          <div className="
            flex
            gap-4
            flex-wrap
          ">

            <button
              onClick={() =>
                navigate("/vendor-products")
              }
              className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              + Add New Product
            </button>
                      <button
                    onClick={() =>
                      navigate("/rental-management")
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
                    View Rentals
                  </button>

            <button
              onClick={() =>
                navigate("/my-products")
              }
              className="
                bg-slate-800
                hover:bg-slate-900
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              View Products
            </button>

              <button
                onClick={() =>
                  navigate("/maintenance-requests")
                }
                className="
                  bg-orange-600
                  hover:bg-orange-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                  font-semibold
                "
              >
                Maintenance Requests
              </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default VendorDashboard;