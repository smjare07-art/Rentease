import {
  FaStar,
  FaMapMarkerAlt,
  FaTruck,
} from "react-icons/fa";

import {
  Link,
} from "react-router-dom";

function ProductCard({
  product,
}) {

  return (

    <div className="
      bg-white
      rounded-3xl
      overflow-hidden
      shadow-md
      hover:shadow-xl
      duration-300
    ">

      {/* IMAGE */}

      <div className="
        relative
      ">

        <img
          src={`http://localhost:5000/uploads/${product.image}`}
          alt=""
          className="
            w-full
            h-[250px]
            object-cover
          "
        />


        {/* RENT TYPE */}

        <span className="
          absolute
          top-4
          left-4
          bg-blue-600
          text-white
          px-4
          py-2
          rounded-full
          text-sm
          font-semibold
        ">

          Per {product.rentalType}

        </span>

      </div>


      {/* CONTENT */}

      <div className="p-5">

        {/* CATEGORY */}

        <p className="
          text-gray-500
          text-sm
        ">

          {product.category}

        </p>


        {/* TITLE */}

        <h2 className="
          text-2xl
          font-bold
          mt-1
          text-slate-800
        ">

          {product.title}

        </h2>


        {/* LOCATION */}

        <div className="
          flex
          items-center
          gap-2
          mt-3
          text-gray-500
        ">

          <FaMapMarkerAlt />

          <span>

            {
              product.address?.city
            },

            {
              product.address?.state
            }

          </span>

        </div>


        {/* CONDITION */}

        <div className="
          mt-3
        ">

          <span className="
            bg-green-100
            text-green-700
            px-3
            py-1
            rounded-full
            text-sm
          ">

            {product.condition}

            Condition

          </span>

        </div>


        {/* DESCRIPTION */}

        <p className="
          text-gray-600
          mt-4
          line-clamp-2
        ">

          {product.description}

        </p>


        {/* PRICE */}

        <div className="
          mt-5
          flex
          justify-between
          items-center
        ">

          <div>

            <h2 className="
              text-3xl
              font-bold
              text-blue-600
            ">

              ₹
              {product.monthlyRent}

            </h2>


            <p className="
              text-gray-500
            ">

              /{product.rentalType}

            </p>

          </div>


          {/* RATING */}

          <div className="
            flex
            items-center
            gap-2
            text-yellow-500
            font-semibold
          ">

            <FaStar />

            {product.rating}

          </div>

        </div>


        {/* DEPOSIT */}

        <div className="
          mt-4
          bg-slate-100
          p-3
          rounded-xl
          flex
          justify-between
        ">

          <span className="
            text-gray-600
          ">

            Deposit

          </span>


          <span className="
            font-bold
          ">

            ₹{product.deposit}

          </span>

        </div>


        {/* STOCK */}

        <div className="
          mt-4
          flex
          justify-between
          items-center
        ">

          <p className="
            text-purple-600
            font-semibold
          ">

            Stock:
            {" "}
            {
              product.remainingStock
            }

          </p>


          {/* DELIVERY */}

          <div className="
            flex
            items-center
            gap-2
            text-green-600
          ">

            <FaTruck />

            {

              product.deliveryAvailable

              ?

              "Delivery"

              :

              "Pickup"

            }

          </div>

        </div>


        {/* BUTTON */}

        <Link
          to={`/product/${product._id}`}
        >

          <button className="
            mt-6
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            py-4
            rounded-2xl
            font-bold
            text-lg
          ">

            View Details

          </button>

        </Link>

      </div>

    </div>
  );
}

export default ProductCard;