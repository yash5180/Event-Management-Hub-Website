import { useState } from "react";
import styles from "../css/DashCard.module.css";
import EditEventModal from "./EditEventModal";
import { useNavigate } from "react-router-dom";

const DashCard = ({ event }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div key={event.id} className={styles.container}>
      <img src={event.image} alt="" className={styles.image} />
      <div className={styles.content}>
        <h3 className={styles.tit}>{event.title}</h3>
        <div className={styles.content1}>
          <p className={styles.date}>
            <span>
              <i class="fa-regular fa-calendar"></i>
            </span>{" "}
            &nbsp; {formatDate(event.startDate)}
          </p>
          <p className={styles.venue}>
            <span>
              <i class="fa-solid fa-location-dot"></i>
            </span>{" "}
            &nbsp; {event.venue}
          </p>
        </div>
        <div className={styles.content2}>
          <button onClick={()=>navigate(`/events/${event.id}`)}>
            <span>
              <i class="fa-regular fa-eye"></i>
            </span>{" "}
            &nbsp; View Event
          </button>
          <button
            style={{ backgroundColor: "#cc0253", border: "none" }}
            onClick={() => setOpen(true)}
          >
            <i class="fa-solid fa-pencil"></i> &nbsp; Edit
          </button>
        </div>
      </div>
      <EditEventModal
        open={open}
        handleClose={() => setOpen(false)}
        eventId={event.id}
      />
      {console.log("dashcard", event.id)}
    </div>
  );
};

export default DashCard;
