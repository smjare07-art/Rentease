import "./../styles/Login.css";

import {
  FaEnvelope,
  FaLock,
  FaUser,
} from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

import logo from "../assets/logo.png";

import furniture from "../assets/furniture.png";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import axios from "axios";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      name: "",

      email: "",

      password: "",

      role: "renter",
    });


  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value,
    });
  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        "http://localhost:5000/api/auth/register",

        formData
      );

      alert(res.data.message);

      navigate("/");

    }

    catch (error) {

      alert(
        error?.response?.data?.message
      );

    }
  };


  return (

    <div className="login-page">

      <div className="login-container">

        {/* LEFT */}

        <div className="left-section">

          {/* LOGO */}

          <div className="logo-box">

            <img
              src={logo}
              alt=""
              className="logo"
            />

            <h1>
              Rent
              <span>Ease</span>
            </h1>

          </div>


          {/* TEXT */}

          <h2>
            Join
            <br />

            <span>RentEase.</span>

          </h2>


          <p className="desc">

            Create your account and
            start renting furniture &
            appliances smarter.

          </p>


          {/* FEATURES */}

          <div className="features">

            <div className="feature">

              ✔ Easy Registration

            </div>

            <div className="feature">

              ✔ Secure Platform

            </div>

            <div className="feature">

              ✔ Smart Rental System

            </div>

          </div>


          {/* IMAGE */}

          <img
            src={furniture}
            alt=""
            className="hero-image"
          />


          {/* STATS */}

          <div className="stats">

            <div>

              <h3>10,000+</h3>

              <p>Happy Customers</p>

            </div>

            <div>

              <h3>4.8/5</h3>

              <p>Customer Rating</p>

            </div>

            <div>

              <h3>100%</h3>

              <p>Secure & Trusted</p>

            </div>

          </div>

        </div>


        {/* RIGHT */}

        <div className="right-section">

          {/* MOBILE LOGO */}

          <div className="mobile-logo">

            <img
              src={logo}
              alt=""
              className="logo"
            />

            <h1>
              Rent
              <span>Ease</span>
            </h1>

          </div>


          <h1 className="welcome">

            Create Account 🚀

          </h1>

          <p className="subtext">

            Register to continue
            to RentEase

          </p>


          {/* FORM */}

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {/* NAME */}

            <label>Full Name</label>

            <div className="input-box">

              <FaUser />

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                onChange={handleChange}
              />

            </div>


            {/* EMAIL */}

            <label>Email Address</label>

            <div className="input-box">

              <FaEnvelope />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
              />

            </div>


            {/* PASSWORD */}

            <label>Password</label>

            <div className="input-box">

              <FaLock />

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                onChange={handleChange}
              />

            </div>


            {/* ROLE */}

            <label>Select Role</label>

            <select
              name="role"
              onChange={handleChange}
              className="role-select"
            >

              <option value="renter">
                Renter
              </option>

              <option value="vendor">
                Vendor
              </option>

              <option value="admin">
                Admin
              </option>

            </select>


            {/* BUTTON */}

            <button className="login-btn">

              Create Account

            </button>

          </form>


          {/* OR */}

          <div className="or">

            <div></div>

            <p>OR</p>

            <div></div>

          </div>


          {/* GOOGLE */}

          <button className="google-btn">

            <FcGoogle />

            Continue with Google

          </button>


          {/* LOGIN */}

          <p className="signup">

            Already have account?

            <Link to="/">
              <span> Login</span>
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;