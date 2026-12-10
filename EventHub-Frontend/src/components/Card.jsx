import { Link } from "react-router-dom";
import styles from "../css/Card.module.css";

const Card = ({ event }) => {
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };
  return (
    <Link to={`/events/${event.id}`} style={{textDecoration:"none"}}>
    <div key={event.id} className={styles.container}>
      <img src={event.image} alt="" className={styles.image} />
      <div className={styles.content1}>
        <h4 className={styles.title}>{event.title}</h4>
        <p className={styles.date}>
          <span>
            <i class="fa-regular fa-calendar"></i>
          </span>
          &nbsp;&nbsp;{formatDate(event.startDate)}
        </p>
        <p className={styles.venue}>
          <span>
            <i class="fa-solid fa-location-dot"></i>
          </span>
          &nbsp;&nbsp;{event.venue}
        </p>
      </div>
    </div>
    </Link>
  );
};

export default Card;
