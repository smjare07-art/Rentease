import "./../styles/Renter.css";

import {
  FaCouch,
  FaTv,
  FaBed,
  FaLaptop,
} from "react-icons/fa";

function Sidebar() {

  return (

    <div className="sidebar">

      <h2>Categories</h2>

      <div className="sidebar-menu">

        <button>

          <FaCouch />

          Furniture

        </button>


        <button>

          <FaTv />

          Appliances

        </button>


        <button>

          <FaBed />

          Bedroom

        </button>


        <button>

          <FaLaptop />

          Electronics

        </button>

      </div>


      {/* FILTERS */}

      <div className="filters">

        <h3>Price Range</h3>

        <input type="range" />

        <p>₹0 - ₹5000+</p>

      </div>


      <div className="filters">

        <h3>Rental Tenure</h3>

        <label>
          <input type="checkbox" />
          1-3 Months
        </label>

        <label>
          <input type="checkbox" />
          3-6 Months
        </label>

        <label>
          <input type="checkbox" />
          6+ Months
        </label>

      </div>

    </div>
  );
}

export default Sidebar;