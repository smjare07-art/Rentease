import { useEffect, useState }
from "react";

import axios from "axios";

import {
  FaTrash,
  FaBoxOpen,
} from "react-icons/fa";

function VendorProducts() {

  // FORM DATA

  const [formData, setFormData] =
  useState({

    title: "",

    category: "",

    monthlyRent: "",

    rentalType: "month",

    stock: "",

    remainingStock: "",

    deliveryAvailable: true,

    deliveryCharge: "",

    deposit: "",

    description: "",

    condition: "Good",

    availability: true,

    fullAddress: "",

    pincode: "",

    area: "",

    city: "",

    district: "",

    state: "",

  });


  // IMAGE

  const [image, setImage] =
  useState(null);


  // PRODUCTS

  const [products, setProducts] =
  useState([]);


  // FETCH ADDRESS

  const fetchAddress = async (
    pincode
  ) => {

    try {

      const res = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );

      const data =
      await res.json();

      if (
        data[0].Status ===
        "Success"
      ) {

        const postOffice =
        data[0].PostOffice[0];

        setFormData((prev) => ({

          ...prev,

          pincode,

          area:
          postOffice.Name,

          city:
          postOffice.Block,

          district:
          postOffice.District,

          state:
          postOffice.State,

        }));

      }

    }

    catch (error) {

      console.log(error);

    }

  };


  // HANDLE CHANGE

  const handleChange = (e) => {

    const { name, value } =
    e.target;

    setFormData({

      ...formData,

      [name]: value,

    });

    if (
      name === "pincode" &&
      value.length === 6
    ) {

      fetchAddress(value);

    }

  };


  // FETCH PRODUCTS

  const fetchProducts =
  async () => {

    try {

      const res =
      await axios.get(

        "http://localhost:5000/api/products/vendor-products"
      );

      setProducts(res.data);

    }

    catch (error) {

      console.log(error);

    }

  };


  useEffect(() => {

    fetchProducts();

  }, []);


  // ADD PRODUCT

  const handleSubmit =
  async (e) => {

    e.preventDefault();

    try {

      const data =
      new FormData();

      Object.keys(formData)
      .forEach((key) => {

        data.append(
          key,
          formData[key]
        );

      });

      data.append(
        "image",
        image
      );

      const user =
      JSON.parse(

        localStorage.getItem("user")
      );

      data.append(
        "vendor",
        user._id
      );

      const res =
      await axios.post(

        "http://localhost:5000/api/products/add",

        data
      );

      alert(
        res.data.message
      );

      // RESET

      setFormData({

        title: "",

        category: "",

        monthlyRent: "",

        rentalType: "month",

        stock: "",

        remainingStock: "",

        deliveryAvailable: true,

        deliveryCharge: "",

        deposit: "",

        description: "",

        condition: "Good",

        availability: true,

        fullAddress: "",

        pincode: "",

        area: "",

        city: "",

        district: "",

        state: "",

      });

      setImage(null);

      fetchProducts();

    }

    catch (error) {

      console.log(error);

      alert(
        "Error adding product"
      );

    }

  };


  // DELETE PRODUCT

  const deleteProduct =
  async (id) => {

    try {

      const res =
      await axios.delete(

        `http://localhost:5000/api/products/delete/${id}`
      );

      alert(
        res.data.message
      );

      fetchProducts();

    }

    catch (error) {

      alert(
        "Delete failed"
      );

    }

  };


  return (

    <div className="
      min-h-screen
      bg-slate-100
      p-8
    ">

      {/* TOP */}

      <div className="mb-10">

        <h1 className="
          text-4xl
          font-bold
          text-slate-800
        ">

          Vendor Product System 🚀

        </h1>

      </div>


      {/* MAIN GRID */}

      <div className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-8
      ">

        {/* FORM */}

        <div className="
          bg-white
          rounded-2xl
          shadow-md
          p-6
        ">

          <h2 className="
            text-2xl
            font-bold
            mb-6
          ">

            Add Product

          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <input
              type="text"
              name="title"
              placeholder="Product Title"
              value={formData.title}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
              required
            />

            <select
              name="rentalType"
              value={formData.rentalType}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
            >

              <option value="day">
                Per Day
              </option>

              <option value="week">
                Per Week
              </option>

              <option value="month">
                Per Month
              </option>

            </select>

            <input
              type="number"
              name="monthlyRent"
              placeholder="Rent Price"
              value={formData.monthlyRent}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
              required
            />

            <input
              type="number"
              name="deposit"
              placeholder="Security Deposit"
              value={formData.deposit}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
              required
            />

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
              required
            />

            <input
              type="number"
              name="deliveryCharge"
              placeholder="Delivery Charge"
              value={formData.deliveryCharge}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
            />

            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
            >

              <option value="New">
                New
              </option>

              <option value="Excellent">
                Excellent
              </option>

              <option value="Good">
                Good
              </option>

              <option value="Average">
                Average
              </option>

            </select>

            <textarea
              name="fullAddress"
              placeholder="Full Address"
              value={formData.fullAddress}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
              required
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
              required
            />

            <input
              type="text"
              value={formData.area}
              placeholder="Area"
              className="
                w-full border
                p-3 rounded-xl
              "
              readOnly
            />

            <input
              type="text"
              value={formData.city}
              placeholder="City"
              className="
                w-full border
                p-3 rounded-xl
              "
              readOnly
            />

            <input
              type="text"
              value={formData.district}
              placeholder="District"
              className="
                w-full border
                p-3 rounded-xl
              "
              readOnly
            />

            <input
              type="text"
              value={formData.state}
              placeholder="State"
              className="
                w-full border
                p-3 rounded-xl
              "
              readOnly
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="
                w-full border
                p-3 rounded-xl
              "
            />

            <input
              type="file"
              onChange={(e)=>
                setImage(
                  e.target.files[0]
                )
              }
              className="w-full"
              required
            />

            <button
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                py-3
                rounded-xl
                font-semibold
              "
            >

              Add Product

            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default VendorProducts;