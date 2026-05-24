import "./../styles/Login.css";

import { useState } from "react";

import axios from "axios";

import {
  FaEnvelope,
} from "react-icons/fa";

import logo from "../assets/logo.png";

import furniture from "../assets/furniture.png";

import { Link } from "react-router-dom";

function ForgotPassword() {

  const [email, setEmail] =
    useState("");


  // SUBMIT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        "http://localhost:5000/api/auth/forgot-password",

        { email }
      );

      alert(res.data.message);

    }

    catch (error) {

      alert(

        error?.response?.data?.message ||

        "Something went wrong"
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
            Reset
            <br />

            <span>Password.</span>

          </h2>


          <p className="desc">

            Forgot your password?
            Don’t worry. We’ll help
            you reset it securely.

          </p>


          {/* FEATURES */}

          <div className="features">

            <div className="feature">

              ✔ Secure Reset Process

            </div>

            <div className="feature">

              ✔ Email Verification

            </div>

            <div className="feature">

              ✔ Fast Account Recovery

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


          {/* HEADING */}

          <h1 className="welcome">

            Forgot Password 🔐

          </h1>

          <p className="subtext">

            Enter your email to
            receive password reset link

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
                placeholder="Enter your email"
                value={email}
                onChange={(e)=>
                  setEmail(
                    e.target.value
                  )
                }
                required
              />

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              className="login-btn"
            >

              Send Reset Link

            </button>

          </form>


          {/* LOGIN */}

          <p className="signup">

            Remember your password?

            <Link to="/">

              <span> Login</span>

            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;