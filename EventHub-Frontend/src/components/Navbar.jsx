import logo from "../images/newLogo.png";
import styles from "../css/Navbar.module.css";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import Avatar from "@mui/material/Avatar";

const Navbar = () => {
    const {isLoggedIn,user} = useSelector((state)=>state.auth);
  return (
    <div className={styles.container}>
      <img src={logo} alt="" className={styles.image} />
        <nav className={styles.MidNav}>
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? styles.active : styles.inActive
            }
          >
            Discover
          </NavLink>
          <select defaultValue="" className={styles.select}>
            <option value="" disabled>
              Categories
            </option>
            <option value="music">Music</option>
            <option value="technology">Technology</option>
            <option value="sports">Sports</option>
            <option value="art">Art & Culture</option>
            <option value="business">Business</option>
            <option value="food">Food</option>
          </select>
          <NavLink
            to="Organizer"
            className={({ isActive }) =>
              isActive ? styles.active : styles.inActive
            }
          >
            For Organizers
          </NavLink>
        </nav>
        <div className={styles.content1}>
            <div className={styles.content2}> 
                <p><i class="fa-solid fa-magnifying-glass"></i></p>
                <input type="text" placeholder="Search for events"/>
            </div>
            {isLoggedIn ? (
                <>
                  <Avatar sx={{ bgcolor: "#F0114C" ,cursor:'pointer'}}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </Avatar>
                  <span className={styles.name}>{user?.name}</span>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <button className={styles.bt}>Log In</button>
                  </Link>
                  <Link to="/signup">
                    <button className={styles.bt1}>Join Now</button>
                  </Link>
                </>
              )}
        </div>
    </div>
  );
};

export default Navbar;
