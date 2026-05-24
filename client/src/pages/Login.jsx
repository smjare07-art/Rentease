import "./../styles/Login.css";

import { useState } from "react";

import axios from "axios";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

import logo from "../assets/logo.png";

import furniture from "../assets/furniture.png";

function Login() {

  const navigate = useNavigate();

  // FORM DATA

  const [formData, setFormData] =
    useState({

      email: "",

      password: "",

      role: "renter",
    });


  // HANDLE CHANGE

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value,
    });
  };


  // LOGIN SUBMIT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        "http://localhost:5000/api/auth/login",

        formData
      );

      // SAVE TOKEN

      localStorage.setItem(

        "token",

        res.data.token
      );

      // SAVE USER

      localStorage.setItem(

        "user",

        JSON.stringify(res.data.user)
      );

      alert(res.data.message);


      // ROLE BASED REDIRECT

      if (
        res.data.user.role ===
        "vendor"
      ) {

        navigate(
          "/vendor-dashboard"
        );

      }

      else if (
        res.data.user.role ===
        "admin"
      ) {

        navigate(
          "/admin-dashboard"
        );

      }

      else {

        navigate(
          "/renter-dashboard"
        );

      }

    }

    catch (error) {

      alert(

        error?.response?.data?.message ||

        "Login Failed"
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
            Rent Smart.
            <br />

            Live <span>Better.</span>
          </h2>


          <p className="desc">

            Affordable furniture &
            appliance rentals for
            students and working
            professionals.

          </p>


          {/* FEATURES */}

          <div className="features">

            <div className="feature">

              ✔ Flexible Rental Plans

            </div>

            <div className="feature">

              ✔ Free Maintenance

            </div>

            <div className="feature">

              ✔ Easy Relocation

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

            Welcome Back! 👋

          </h1>

          <p className="subtext">

            Login to continue to
            your account

          </p>


          {/* FORM */}

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}

            <label>Email Address</label>

            <div className="input-box">

              <FaEnvelope />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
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
                value={formData.password}
                onChange={handleChange}
                required
              />

            </div>


            {/* ROLE */}

            <label>Select Role</label>

            <select
              name="role"
              value={formData.role}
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


            {/* OPTIONS */}

            <div className="options">

              <div>

                <input type="checkbox" />

                Remember Me

              </div>

              <Link to="/forgot-password">

                Forgot Password?

              </Link>

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              className="login-btn"
            >

              Login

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


          {/* SIGNUP */}

          <p className="signup">

            Don’t have account?

            <Link to="/register">

              <span> Sign up</span>

            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;