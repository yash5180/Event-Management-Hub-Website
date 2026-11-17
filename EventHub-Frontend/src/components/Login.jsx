import bg from "../images/loginbg.png";
import logo from "../images/EventLogo.png";
import styles from "../css/Login.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useDispatch } from 'react-redux';
import { login } from "../redux/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const registerUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/auth/login",
        user,
        {
          withCredentials: true,
        },
      );
      alert('login Successfull');
      dispatch(login(response.data.user));
      navigate('/home');
      console.log(response.data)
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
            <Link to="/">
              <button>← &nbsp;&nbsp;Back to Home</button>
            </Link>
          </div>
          <div className={styles.content2}>
            <h1>
              Welcome <span style={{ color: "#FC364B" }}>Back</span>
            </h1>
            <p>
              Log in to continue your event journey and discover amazing
              experiences around you.
            </p>
          </div>
        </div>
        <form onSubmit={registerUser}>
          <div className={styles.content3}>
            <h3>
              Log in to <span style={{ color: "#FC364B" }}>eStage</span>
            </h3>
            <p>Please enter your details to continue</p>
            <div className={styles.content4}>
              <p>
                <i class="fa-regular fa-envelope"></i>
              </p>
              <input
                type="text"
                placeholder="Enter address"
                name="email"
                value={user.email}
                onChange={handleChange}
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
                value={user.password}
                onChange={handleChange}
              />
            </div>
            <div className={styles.content5}>
              <div className={styles.content6}>
                <input type="checkbox" id="box" name="box" />
                <label
                  htmlFor="box"
                  style={{
                    marginLeft: "10px",
                    color: "#fefefe",
                    fontFamily: "ui-sans-serif",
                  }}
                >
                  Remember me
                </label>
              </div>
              <div>
                <p
                  style={{
                    color: "#fc364b",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Forgot Password?
                </p>
              </div>
            </div>
            <div className={styles.content7}>
              <button className={styles.bt} type="submit">
                Log In
              </button>
            </div>
            <p className={styles.para2}>
              Don't have an account?{" "}
              <Link to="/signup">
                {" "}
                <span
                  style={{
                    color: "#fc346b",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Sign Up
                </span>
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
