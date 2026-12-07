import { Link, useParams } from "react-router-dom";
import styles from "../css/ViewDetails.module.css";
import { useEffect, useState } from "react";
import axios from "../api/axios";
import joiners from "../images/joiners.png";
import map from "../images/map.png";
import org from "../images/organizer.png";

const ViewDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState();
  const [ticketType, setTicketType] = useState([]);
  const [events, setEvents] = useState([]);
  const [quantities, setQuantities] = useState({});
  const increment = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(prev[id] || 0) + 1,
    }));
  };
  const decrement = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));
  };
  const total = ticketType.reduce((sum, ticket) => {
    return sum + Number(ticket.price) * (quantities[ticket.id] || 0);
  }, 0);
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(`/event/${id}`);
        setEvent(response.data);
        setTicketType(response.data.ticketType);
        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchEvent();
  }, [id]);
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
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };
  if (!event) {
    return (
      <p style={{ color: "#fefefe" }}>Event not found. Please try again.</p>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content4}>
        <div className={styles.content3}>
          <div>
            <img src={event.image} alt="" className={styles.img} />
          </div>
          <div>
            <div className={styles.content2}>
              <p className={styles.category}>{event.category}</p>
              <div>
                <p>
                  <i class="fa-regular fa-heart"></i>
                </p>
                <p>
                  <i class="fa-solid fa-share-nodes"></i>&nbsp;&nbsp;Share
                </p>
              </div>
            </div>
            <h2 className={styles.title}>{event.title}</h2>
            <p className={styles.desc}>{event.description}</p>
            <div className={styles.content}>
              <p className={styles.icon}>
                <i class="fa-regular fa-calendar"></i>
              </p>
              <div>
                <p className={styles.main}>
                  {formatDate(event.startDate)} - {formatDate(event.endDate)}
                  <p className={styles.grey}>Sat, 6:00 PM - Sun, 2:00 AM</p>
                </p>
              </div>
            </div>
            <div className={styles.content}>
              <p className={styles.icon}>
                <i class="fa-solid fa-location-dot"></i>
              </p>
              <div>
                <p className={styles.main}>{event.venue}</p>
                <p className={styles.grey}>{event.city}, India</p>
              </div>
            </div>
            <div className={styles.content}>
              <p className={styles.icon}>
                <i class="fa-solid fa-user-group"></i>
              </p>
              <div>
                <p>2.5K+ people are interested</p>
                <img src={joiners} alt="" className={styles.img1} />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.content5}>
          <h3>Book Tickets</h3>
          {ticketType.map((ticket) => (
            <div key={ticket.id} className={styles.content6}>
              <h5>{ticket.name}</h5>
              <div className={styles.content22}>
                <button onClick={() => decrement(ticket.id)}>-</button>
                <span>{quantities[ticket.id] || 0}</span>
                <button onClick={() => increment(ticket.id)}>+</button>
              </div>
              <p>Price: ₹{ticket.price}</p>
            </div>
          ))}
          <div className={styles.content7}>
            <p>Total</p>
            <p>₹{total}</p>
          </div>
          <div>
            <Link to="/events/bill">
              <button className={styles.bt}>Proceed to Checkout</button>
            </Link>
          </div>
        </div>
      </div>
      <div className={styles.content11}>
        <div className={styles.content8}>
          <h3 className={styles.about}>About This Event</h3>
          <p className={styles.para}>
            Neon Night is back with a bigger stage, louder beats, and an
            unforgettable lineup of artists. Get ready for a night filled with
            high-energy performances, stunning visuals, and an electric crowd.
            whether you're a die-hard music fan or just looking for an amazing
            experience, this festival is the place to be.
          </p>
          <div className={styles.content9}>
            <div className={styles.content10}>
              <p className={styles.icons}>
                <i class="fa-solid fa-music"></i>
              </p>
              <p className={styles.tit}>Live Performances</p>
            </div>
            <div className={styles.content10}>
              <p className={styles.icons}>
                <i class="fa-solid fa-star"></i>
              </p>
              <p className={styles.tit}>Stunning Light Show</p>
            </div>
            <div className={styles.content10}>
              <p className={styles.icons}>
                <i class="fa-solid fa-martini-glass-empty"></i>
              </p>
              <p className={styles.tit}>Food & Beverages</p>
            </div>
            <div className={styles.content10}>
              <p className={styles.icons}>
                <i class="fa-solid fa-gift"></i>
              </p>
              <p className={styles.tit}>Exclusive Merchandise</p>
            </div>
          </div>
        </div>
        <div className={styles.content13}>
          <h3>Venue</h3>
          <div className={styles.content12}>
            <img src={map} alt="" className={styles.image} />
            <div className={styles.content14}>
              <h3>{event.venue}</h3>
              <h4>{event.city}</h4>
              <button>View On Map</button>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className={styles.content16}>
          <div className={styles.content15}>
            <h3>Organizer</h3>
            <button>Follow</button>
          </div>
          <div className={styles.content17}>
            <img src={org} alt="" className={styles.image1} />
            <div className={styles.content19}>
              <h3>eStage Events</h3>
              <p>Event Organizer</p>
              <p className={styles.para1}>
                We create experience that bring bring people together through
                the power of music, art, and culture.
              </p>
            </div>
            <div className={styles.content18}>
              <div>
                <h3>25+</h3>
                <p>Events</p>
              </div>
              <div>
                <h3>10k+</h3>
                <p>Attendees</p>
              </div>
              <div>
                <h3>4.8</h3>
                <p>Rating</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.gr}>
          <div className={styles.vie}>
            <h3>Similar Event</h3>
            <button>View all</button>
          </div>
          <div className={styles.grd}>
            {events.map((event) => (
              <Link
                to={`/events/${event.id}`}
                key={event.id}
                style={{ textDecoration: "none" }}
              >
                <div key={event.id} className={styles.content21}>
                  <img src={event.image} alt="" />
                  <p className={styles.tits}>{event.title}</p>
                  <p className={styles.dats}>
                    <span>
                      <i class="fa-regular fa-calendar"></i>
                    </span>{" "}
                    &nbsp;&nbsp;{formatDate(event.startDate)}
                  </p>
                  <p className={styles.dats}>
                    <span>
                      <i class="fa-solid fa-location-dot"></i>
                    </span>{" "}
                    &nbsp;&nbsp;{event.venue}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;
