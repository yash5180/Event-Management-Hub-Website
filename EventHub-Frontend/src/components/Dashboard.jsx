import styles from "../css/Dashboard.module.css";
import dash from "../images/DASH.png";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../api/axios";
import CreateEventModal from "./CreateEventModal";
import Sidebar from "./Sidebar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const user = useSelector((state) => state.auth.user);
  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/event/myevents");
        setEvents(response.data);
        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.content1}>
        <Sidebar/>
      </div>
      <div className={styles.content2}>
        <div className={styles.content3}>
          <p>Organizer Panel</p>
          <h1>DASHBOARD</h1>
        </div>
        <div className={styles.content5}>
          <img src={dash} alt="" className={styles.image} />
          <div className={styles.content4}>
            <h3>Welcome back, {user.name}!</h3>
            <h1>
              Manage your <span>events</span>
            </h1>
            <p>Here's an overview of your event activity on eStage.</p>
            <div className={styles.content6}>
              <button
                style={{ backgroundColor: "#FB1E54" }}
                onClick={() => setOpen(true)}
              >
                <i class="fa-solid fa-circle-plus"></i> &nbsp; Create Event
              </button>
              <button style={{ border: "1px solid #fefefe" }} onClick={()=>navigate("/events/myevents")}>
                <i class="fa-regular fa-circle-play"></i> &nbsp; View My Events
              </button>
            </div>
          </div>
        </div>
        <div className={styles.content8}>
          <div className={styles.content7}>
            <p className={styles.icon}>
              <i class="fa-regular fa-calendar"></i>
            </p>
            <div>
              <h1 className={styles.tit}>{events.length}</h1>
              <p className={styles.para}>Total Events</p>
            </div>
          </div>
          <div className={styles.content7}>
            <p className={styles.icon}>
              <i class="fa-solid fa-globe"></i>
            </p>
            <div>
              <h1 className={styles.tit}>08</h1>
              <p className={styles.para}>Published Events</p>
            </div>
          </div>
          <div className={styles.content7}>
            <p className={styles.icon}>
              <i class="fa-solid fa-user-group"></i>
            </p>
            <div>
              <h1 className={styles.tit}>248</h1>
              <p className={styles.para}>Total Registeration's</p>
            </div>
          </div>
          <div className={styles.content7}>
            <p className={styles.icon}>
              <i class="fa-regular fa-clock"></i>
            </p>
            <div>
              <h1 className={styles.tit}>04</h1>
              <p className={styles.para}>Upcoming Events</p>
            </div>
          </div>
        </div>
      </div>
      <CreateEventModal open={open} handleClose={() => setOpen(false)} />
    </div>
  );
};

export default Dashboard;
