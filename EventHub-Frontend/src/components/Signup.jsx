/* eslint-disable no-unused-vars */
import bg from "../images/loginbg.png";
import logo from "../images/EventLogo.png";
import styles from "../css/Signup.module.css";
import { Link } from "react-router-dom";
import join from "../images/joiners.png";
import { useState } from "react";
import axios from "axios";
import api from "../api/axios";

const Signup = () => {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };
  const registerUser = async (e) => {
    e.preventDefault();
    if (user.password !== user.confirmPassword) {
      alert("password do not match");
      return;
    }
    try {
      const { confirmPassword, ...registerData } = user;

      const respone = await api.post(
        "/auth/register",
        registerData,
      );
      alert("Registered Successfull");
      console.log(respone.data);
      setUser({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <div>
        <img src={bg} alt="" className={styles.image} />
        <div className={styles.content}>
          <div className={styles.content1}>
            <img src={logo} alt="" className={styles.image1} />
            <Link to="/login">
              <button>← &nbsp;&nbsp;Back to Login</button>
            </Link>
          </div>
          <div>
            <div className={styles.content2}>
              <h1 className={styles.title}>
                Create <br />
                your <span style={{ color: "#FC364B" }}>account</span>
              </h1>
              <p className={styles.para}>
                Join eStage and start your event journey. Explore, create and be
                part of amazing experiences around you.
              </p>
              <img src={join} alt="" className={styles.image2} />
              <p className={styles.para1}>
                Join thousands of event lovers across the country.
              </p>
            </div>
            <div>
              <form onSubmit={registerUser}>
                <div className={styles.content3}>
                  <h3>
                    Sign Up to <span style={{ color: "#FC364B" }}>eStage</span>
                  </h3>
                  <p>Create your account to get started</p>
                  <div className={styles.content4}>
                    <p>
                      <i class="fa-solid fa-user"></i>
                    </p>
                    <input
                      type="text"
                      placeholder="Full Name"
                      name="fullName"
                      value={user.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.content4}>
                    <p>
                      <i class="fa-regular fa-envelope"></i>
                    </p>
                    <input
                      type="email"
                      placeholder="Email"
                      name="email"
                      value={user.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.content4}>
                    <p>
                      <i class="fa-solid fa-user-lock"></i>
                    </p>
                    <input
                      type="password"
                      placeholder="Password"
                      name="password"
                      minLength={8}
                      value={user.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.content4}>
                    <p>
                      <i class="fa-solid fa-user-lock"></i>
                    </p>
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      name="confirmPassword"
                      minLength={8}
                      value={user.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.content5}>
                    <div className={styles.content6}>
                      <input type="checkbox" id="box" name="box" required />
                      <label
                        htmlFor="box"
                        style={{
                          marginLeft: "10px",
                          color: "#fefefe",
                          fontFamily: "ui-sans-serif",
                        }}
                      >
                        I agree to the{" "}
                        <span style={{ color: "#FC364B" }}>
                          Terms of Service
                        </span>{" "}
                        and{" "}
                        <span style={{ color: "#FC364B" }}>Privacy Policy</span>
                      </label>
                    </div>
                  </div>
                  <div className={styles.content7}>
                    <button className={styles.bt} type="submit">
                      Create Account
                    </button>
                  </div>
                  <p className={styles.para2}>
                    Already have an account?
                    <Link to="/login" className={styles.link}>
                      <span
                        style={{
                          color: "#fc346b",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        &nbsp;&nbsp;Log In
                      </span>
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
