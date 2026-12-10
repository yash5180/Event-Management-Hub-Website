import { NavLink } from "react-router-dom";
import styles from "../css/Dashboard.module.css";
import { useState } from "react";
import CreateEventModal from "./CreateEventModal";

const Sidebar = () => {
    const [open, setOpen] = useState(false);
  return (
    <div>
      <nav>
        <NavLink
          to="/events/dashboard"
          style={{ textDecoration: "none" }}
          className={({ isActive }) =>
            isActive ? styles.active : styles.inActive
          }
        >
          <i class="fa-regular fa-house"></i>&nbsp;&nbsp; Overview
        </NavLink>
        <NavLink
          to="/events/myevents"
          style={{ textDecoration: "none" }}
          className={({ isActive }) =>
            isActive ? styles.active : styles.inActive
          }
        >
          <i class="fa-regular fa-calendar"></i>&nbsp;&nbsp; My Events
        </NavLink>
        <NavLink
          onClick={() => setOpen(true)}
          style={{ textDecoration: "none" }}
          className={styles.inActive}
        >
          <i class="fa-regular fa-square-plus"></i>&nbsp;&nbsp; Create Event
        </NavLink>
        <NavLink
          to="/events/registerations"
          style={{ textDecoration: "none" }}
          className={({ isActive }) =>
            isActive ? styles.active : styles.inActive
          }
        >
          <i class="fa-solid fa-user-group"></i>&nbsp;&nbsp; Registeration
        </NavLink>
        <NavLink
          to="/events/analytics"
          style={{ textDecoration: "none" }}
          className={({ isActive }) =>
            isActive ? styles.active : styles.inActive
          }
        >
          <i class="fa-solid fa-chart-line"></i>&nbsp;&nbsp; Analytics
        </NavLink>
      </nav>
      <CreateEventModal open={open} handleClose={() => setOpen(false)} />
    </div>
  );
};

export default Sidebar;
