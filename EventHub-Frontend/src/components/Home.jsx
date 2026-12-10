import bg from "../images/Homebg.png";
import styles from "../css/Home.module.css";
import logo from "../images/newLogo.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import foot from "../images/foot.png";
import CreateEventModal from "./CreateEventModal";
import { useEffect, useState } from "react";
import axios from "../api/axios";
import EventCard from "./EventCard";
import { useSelector } from "react-redux";
import Avatar from "@mui/material/Avatar";

const Home = () => {
  const { user, isLoggedIn } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getEvents = async () => {
      try {
        const response = await axios.get("/event");
        console.log(response.data);
        setEvents(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    getEvents();
  }, []);

  return (
    <div className={styles.container}>
      <div>
        <img src={bg} alt="" className={styles.image} />
        <div className={styles.content}>
          <div className={styles.content1}>
            <img src={logo} alt="" className={styles.image1} />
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
            <div className={styles.last}>
              <Link to="/searchEvent">
                <p className={styles.search}>
                  <i class="fa-solid fa-magnifying-glass"></i>
                </p>
              </Link>
              {isLoggedIn ? (
                <>
                  <Link
                    to="/events/dashboard"
                    style={{ textDecoration: "none" }}
                  >
                    <Avatar sx={{ bgcolor: "#F0114C", cursor: "pointer" }}>
                      {user?.name?.charAt(0).toUpperCase()}
                    </Avatar>
                  </Link>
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
          <div className={styles.content2}>
            <p className={styles.para}>
              <span className={styles.dot}></span>&nbsp;&nbsp;YOUR NEXT
              EXPERIENCE STARTS HERE
            </p>
            <h1 className={styles.heading}>
              Life happens <br />
              when you <span style={{ color: "#CD233A" }}>show up.</span>
            </h1>
            <p className={styles.para1}>
              Discover unmissable events, connect with community, and be part of
              something bigger.
            </p>
            <Link
              to="/searchEvent"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className={styles.searchbox}>
                <p>
                  <i class="fa-solid fa-magnifying-glass"></i>
                </p>
                <input type="text" placeholder="Search for events..." />
                <button className={styles.bt2}>Search</button>
              </div>
            </Link>
            <div className={styles.content3}>
              <p>
                <i class="fa-solid fa-music"></i>&nbsp;&nbsp;Music
              </p>
              <p>
                <i class="fa-solid fa-laptop"></i>&nbsp;&nbsp;Technology
              </p>
              <p>
                <i class="fa-regular fa-futbol"></i>&nbsp;&nbsp;Sports
              </p>
              <p>
                <i class="fa-solid fa-palette"></i>&nbsp;&nbsp;Art & Culture
              </p>
              <p>
                <i class="fa-solid fa-briefcase"></i>&nbsp;&nbsp;Business
              </p>
              <p>
                <i class="fa-solid fa-utensils"></i>&nbsp;&nbsp;Food
              </p>
            </div>
          </div>
        </div>
        <div className={styles.content4}>
          <div className={styles.content20}>
            <h1>
              Featured <span style={{ color: "#CD233A" }}>Events</span>
            </h1>
            <button
              onClick={() => navigate("/events/allevents")}
              className={styles.vw}
            >
              View all
            </button>
          </div>
          <div className={styles.content9}>
            {events.map((event) => (
              <EventCard event={event} key={event.id} />
            ))}
          </div>
        </div>
        <div className={styles.content5}>
          <img src={foot} alt="" className={styles.foot} />
          <div className={styles.content8}>
            <div className={styles.content6}>
              <div className={styles.content7}>
                <p className={styles.calender}>
                  <i class="fa-regular fa-calendar"></i>
                </p>
                <div>
                  <h3>Organize Your Own Event</h3>
                  <p className={styles.para2}>
                    Create. Share. Bring People Together.
                  </p>
                </div>
              </div>
              <div>
                <button className={styles.bt3} onClick={() => setOpen(true)}>
                  Organize Event
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CreateEventModal open={open} handleClose={() => setOpen(false)} />
    </div>
  );
};

export default Home;
