import { useState } from "react";
import styles from "../css/CreateEvent.module.css";
import temp from "../images/temp.png";
import axios from "../api/axios";
import TicketType from "./TicketType";

const CreateEvent = () => {
  const [ticketTypes, setTicketTypes] = useState([]);
  const [event, setEvent] = useState({
    title: "",
    description: "",
    category: "",
    startDate: "",
    endDate: "",
    city: "",
    venue: "",
    image: "",
  });
  const formatDate = (date) => {
    if (!date) return "Select date";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEvent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (new Date(event.endDate) < new Date(event.startDate)) {
      alert("End date cannot be before start date");
      return;
    }

    if (ticketTypes.length === 0) {
      alert("Please add at least one ticket type");
      return;
    }

    try {
      const eventData = {
        ...event,
        // eslint-disable-next-line no-unused-vars
        ticketTypes: ticketTypes.map(({ id, name, price, totalQuantity }) => ({
          name,
          price: Number(price),
          totalQuantity: Number(totalQuantity),
        })),
      };
      const response = await axios.post("/event/createEvent", eventData);
      alert("event created");
      console.log(response.data);
      setEvent({
        title: "",
        description: "",
        category: "MUSIC",
        startDate: "",
        endDate: "",
        city: "",
        venue: "",
        image: "",
      });
      setTicketTypes([]);
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Backend error:", error.response?.data);
    }
  };

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <h2>Event Details</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.content}>
            <div className={styles.content5}>
              <p>
                Event Title <span>*</span>
              </p>
              <input
                type="text"
                placeholder="Enter event title"
                name="title"
                value={event.title}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <p className={styles.content5}>
                Category <span>*</span>
              </p>
              <select
                className={styles.select}
                name="category"
                value={event.category}
                onChange={handleChange}
              >
                <option value="MUSIC">MUSIC</option>
                <option value="TECHNOLOGY">TECHNOLOGY</option>
                <option value="SPORTS">SPORTS</option>
                <option value="ART_CULTURE">ART & CULTURE</option>
                <option value="BUSINESS">BUSINESS</option>
                <option value="FOOD">FOOD</option>
              </select>
            </div>
          </div>
          <div className={styles.content1}>
            <p>
              Description <span>*</span>
            </p>
            <textarea
              placeholder="Tell people about your event, what makes it special..."
              name="description"
              value={event.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div className={styles.content2}>
            <div>
              <p>
                Start Date <span>*</span>
              </p>
              <input
                type="date"
                className={styles.end}
                name="startDate"
                value={event.startDate}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <p>
                End Date <span>*</span>
              </p>
              <input
                type="date"
                className={styles.end}
                name="endDate"
                value={event.endDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className={styles.content2}>
            <div>
              <p>
                City <span>*</span>
              </p>
              <input
                type="text"
                placeholder="Enter City"
                name="city"
                value={event.city}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <p>
                Venue <span>*</span>
              </p>
              <input
                type="text"
                placeholder="Enter Venue Name"
                name="venue"
                value={event.venue}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className={styles.content2}>
            <div>
              <p>
                Event Image <span>*</span>
              </p>
              <input
                type="text"
                placeholder="Enter Image Url"
                name="image"
                value={event.image}
                onChange={handleChange}
              />
            </div>
            <div>
              <p>Image Preview</p>
              <div className={styles.content11}>
                <img
                  src={event.image.trim() || temp}
                  alt={event.title || "Event preview"}
                  className={styles.img}
                />
              </div>
            </div>
          </div>
          <div className={styles.content12}>
            <TicketType onChange={setTicketTypes} />
          </div>
          <div className={styles.content10}>
            <button>Cancel</button>
            <button
              type="submit"
              style={{ backgroundColor: "#CD233A", border: "none" }}
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
      <div className={styles.container}>
        <div className={styles.content3}>
          <p className={styles.icon}>
            <i class="fa-regular fa-eye"></i>
          </p>
          <div className={styles.content4}>
            <h3>Event Preview</h3>
            <p>This is how your event will appear to attendees.</p>
          </div>
        </div>
        <div className={styles.content9}>
          <img src={event.image || temp} alt="" className={styles.image} />
          <div className={styles.content6}>
            <p className={styles.content7}>
              <i class="fa-solid fa-music"></i> &nbsp;&nbsp;
              {event.category || "MUSIC"}
            </p>
            <h3 className={styles.title}>
              {" "}
              {event.title || "Your Event Title"}
            </h3>
            <div className={styles.content8}>
              <p className={styles.icon}>
                <i class="fa-regular fa-calendar"></i>
              </p>
              <p>
                {formatDate(event.startDate)}
                {" - "}
                {formatDate(event.endDate)}
              </p>
            </div>
            <div className={styles.content8}>
              <p className={styles.icon}>
                <i class="fa-solid fa-location-dot"></i>
              </p>
              <p>
                {event.city || "City"}, {event.venue || "Venue Name"}
              </p>
            </div>
            <hr className={styles.line} />
          </div>
          <p className={styles.para}>
            {event.description ||
              "Your event description will appear here. This is a short preview of what attendees can expect from your event..."}
              <hr className={styles.line} />
          <div>
            <h3 className={styles.type}><i class="fa-solid fa-ticket"></i> &nbsp;&nbsp;Ticket Types</h3>
            {ticketTypes.map((ticket)=>(
              <div key={ticket.id} className={styles.container1}>
                <h4><i class="fa-solid fa-ticket"></i> &nbsp;&nbsp;{ticket.name}</h4>
                <p>{ticket.price}</p>
                <p>{ticket.totalQuantity}</p>
              </div>
            ))}
          </div>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
