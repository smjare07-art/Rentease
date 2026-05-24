import "./../styles/Login.css";

import { useState } from "react";

import axios from "axios";

import {
  FaLock,
} from "react-icons/fa";

import logo from "../assets/logo.png";

import furniture from "../assets/furniture.png";

import {
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";

function ResetPassword() {

  const { token } = useParams();

  const navigate = useNavigate();

  const [password, setPassword] =
    useState("");


  // RESET PASSWORD

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        `http://localhost:5000/api/auth/reset-password/${token}`,

        { password }
      );

      alert(res.data.message);

      navigate("/");

    }

    catch (error) {

      alert(

        error?.response?.data?.message ||

        "Reset Failed"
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
            Create
            <br />

            <span>New Password.</span>

          </h2>


          <p className="desc">

            Secure your account with
            a strong new password and
            continue your rental
            journey safely.

          </p>


          {/* FEATURES */}

          <div className="features">

            <div className="feature">

              ✔ Secure Password Reset

            </div>

            <div className="feature">

              ✔ Fast Recovery Process

            </div>

            <div className="feature">

              ✔ Account Protection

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

            Reset Password 🔐

          </h1>

          <p className="subtext">

            Enter your new password
            to continue

          </p>


          {/* FORM */}

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {/* PASSWORD */}

            <label>New Password</label>

            <div className="input-box">

              <FaLock />

              <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e)=>
                  setPassword(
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

              Reset Password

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

export default ResetPassword;