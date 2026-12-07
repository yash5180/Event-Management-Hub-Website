import { useEffect, useState } from "react";
import styles from "../css/AllEvent.module.css";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { NavLink } from "react-router-dom";
import EventCards from "./EventCards";
import api from "../api/axios";

const AllEvent = () => {
  const [location, setLocation] = useState("all");
  const [date, setDate] = useState("all");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/event");
        console.log("all events",response.data);
        setEvents(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchEvents();
  }, []);
  
  return (
    <div className={styles.container}>
      <div className={styles.content1}>
        <h1 className={styles.title}>
          Explore <span>Events</span>
        </h1>
        <p className={styles.para}>
          Find and book events that matches your interests
        </p>
        <div className={styles.content2}>
          <div className={styles.search}>
            <p>
              <i class="fa-solid fa-magnifying-glass"></i>
            </p>
            <input type="text" placeholder="Search Events..." />
          </div>
          <div>
            <Select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={styles.select}
              displayEmpty
              renderValue={(value) =>
                value === "all" ? "All Locations" : value
              }
            >
              <MenuItem value="all">All Locations</MenuItem>
              <MenuItem value="Chandigarh">Chandigarh</MenuItem>
              <MenuItem value="Mohali">Mohali</MenuItem>
              <MenuItem value="Delhi">Delhi</MenuItem>
              <MenuItem value="Mumbai">Mumbai</MenuItem>
            </Select>
          </div>
          <div>
            <Select
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={styles.select}
              displayEmpty
              renderValue={(value) => (value === "all" ? "All Dates" : value)}
            >
              <MenuItem value="all">All Dates</MenuItem>
              <MenuItem value="today">Today</MenuItem>
              <MenuItem value="week">This Week</MenuItem>
              <MenuItem value="month">This Month</MenuItem>
            </Select>
          </div>
          <div>
            <button className={styles.filt}>
              <i class="fa-solid fa-filter"></i>&nbsp; Filters
            </button>
          </div>
        </div>
        <nav className={styles.nav}>
          <NavLink
            to="/events/allevents"
            className={({ isActive }) =>
              isActive ? styles.active : styles.notActive
            }
          >
            <i class="fa-brands fa-meetup"></i>&nbsp;&nbsp; All Events
          </NavLink>
          <NavLink
            to="/Music"
            className={({ isActive }) =>
              isActive ? styles.active : styles.notActive
            }
          >
            <i class="fa-solid fa-music"></i>&nbsp;&nbsp; Music
          </NavLink>
          <NavLink
            to="/technology"
            className={({ isActive }) =>
              isActive ? styles.active : styles.notActive
            }
          >
            <i class="fa-solid fa-laptop"></i>&nbsp;&nbsp; Technology
          </NavLink>
          <NavLink
            to="/art"
            className={({ isActive }) =>
              isActive ? styles.active : styles.notActive
            }
          >
            <i class="fa-solid fa-palette"></i>&nbsp;&nbsp; Art & Culture
          </NavLink>
          <NavLink
            to="/sports"
            className={({ isActive }) =>
              isActive ? styles.active : styles.notActive
            }
          >
            <i class="fa-solid fa-baseball-bat-ball"></i>&nbsp;&nbsp; Sports
          </NavLink>
        </nav>
      </div>
      <div className={styles.content3}>
        {events.map((event)=>(
            <div key={event.id}>
                <EventCards event={event}/>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AllEvent;
