import { useNavigate } from "react-router-dom";
import styles from "../css/EventCard.module.css";

const EventCard = ({event}) => {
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
    <div className={styles.container}>
        <div>
            <img src={event.image} alt="" className={styles.image}/>
            <div className={styles.content}>
                <p className={styles.category}>{event.category}</p>
                <h3 className={styles.title}>{event.title}</h3>
                <p className={styles.date}><i class="fa-regular fa-calendar"></i> &nbsp;&nbsp;{formatDate(event.startDate)} - {formatDate(event.endDate)}</p>
                <p className={styles.venue}><i class="fa-solid fa-location-dot"></i> &nbsp;&nbsp;{event.city} {","} {event.venue}</p>
                <p className={styles.desc}>{event.description}</p>
                <div className={styles.content1}>
                    <p><i class="fa-solid fa-user-group"></i> &nbsp;&nbsp;300+ Going</p>
                    <button onClick={()=>navigate(`/events/${event.id}`)}>View Details →</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default EventCard