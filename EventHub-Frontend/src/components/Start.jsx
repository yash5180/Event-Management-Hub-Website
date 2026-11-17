import bg from "../images/background.png";
import styles from "../css/Start.module.css";
import logo from "../images/EventLogo.png";
import joiners from "../images/joiners.png";
import { Link } from "react-router-dom";


const Start = () => {
  return (
    <div>
      <div>
        <img src={bg} alt="" className={styles.image} />
        <div className={styles.content1}>
          <div className={styles.content2}>
            <img src={logo} alt="" className={styles.image1} />
            <div className={styles.content3}>
              <p>Home</p>
              <p>Events</p>
              <p>Categories</p>
              <p>About</p>
            </div>
          </div>
          <div className={styles.content4}>
            <h1>
              Be a Part of Amazing{" "}
              <span style={{ color: "#FC364B" }}>Events</span>
            </h1>
            <p>Discover concerts, festivals, workshops, and more around you.</p>
            <Link to='/login'>
            <button className={styles.button} role="button">
              <span className={styles.text}>Join Now</span>
            </button>
            </Link>
          </div>
          <div className={styles.content5}>
            <img src={joiners} alt="" className={styles.image2}/>
            <div>
                <p className={styles.para}>Join thousand's of event lovers</p>
                <p className={styles.para1}>Music · Art · Food · Workshops</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Start;
