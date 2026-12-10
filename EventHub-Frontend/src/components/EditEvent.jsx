import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../css/CreateEvent.module.css";
import temp from "../images/temp.png";
import TicketType from "./TicketType";
import api from "../api/axios";

const EditEvent = ({Id}) => {
  const navigate = useNavigate();
  console.log("event",Id);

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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Format date for preview
  const formatDate = (date) => {
    if (!date) return "Select date";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Fetch existing event details
  
useEffect(() => {
  const fetchEvent = async () => {
    try {
      const response = await api.get(`/event/${Id}`);
      const data = response.data;

      setEvent({
        title: data.title || "",
        description: data.description || "",
        category: data.category || "",
        startDate: data.startDate
          ? String(data.startDate).slice(0, 10)
          : "",
        endDate: data.endDate
          ? String(data.endDate).slice(0, 10)
          : "",
        city: data.city || "",
        venue: data.venue || "",
        image: data.image || "",
      });

      setTicketTypes(data.ticketType || data.ticketTypes || []);
    } catch (error) {
      console.log("Error fetching event:", error);
    } finally {
      setLoading(false);
    }
  };

  if (Id && Number.isInteger(Number(Id))) {
    fetchEvent();
  }
}, [Id]);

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
      setSaving(true);

      const eventData = {
        ...event,
        ticketTypes: ticketTypes.map(
          ({ id: ticketId, name, price, totalQuantity }) => ({
            ...(ticketId ? { id: ticketId } : {}),
            name,
            price: Number(price),
            totalQuantity: Number(totalQuantity),
          })
        ),
      };

      await api.patch(`/event/edit/${Id}`, eventData);

      alert("Event updated successfully!");

      navigate("/events/dashboard/my-events");

    } catch (error) {
      console.log("Error updating event:", error);

      alert(
        error.response?.data?.message || "Failed to update event"
      );

    } finally {
      setSaving(false);
    }
  };

  if (!Id || !Number.isInteger(Number(Id))) {
  return <h2>Invalid Event ID</h2>;
}

if (loading) {
  return <h2>Loading event details...</h2>;
}

  return (
    <div className={styles.main}>

      {/* LEFT SIDE - EDIT FORM */}

      <div className={styles.container}>
        <h2>Edit Event</h2>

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
                required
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
              placeholder="Tell people about your event..."
              name="description"
              value={event.description}
              onChange={handleChange}
              required
            />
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
                placeholder="Enter Image URL"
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

          {/* TICKET TYPES */}

          <div className={styles.content12}>
            <TicketType onChange={setTicketTypes} />
          </div>

          {/* ACTION BUTTONS */}

          <div className={styles.content10}>

            <button
              type="button"
              onClick={() =>
                navigate("/events/dashboard/my-events")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              style={{
                backgroundColor: "#CD233A",
                border: "none",
              }}
            >
              {saving ? "Updating..." : "Update Event"}
            </button>

          </div>

        </form>
      </div>

      {/* RIGHT SIDE - EVENT PREVIEW */}

      <div className={styles.container}>

        <div className={styles.content3}>

          <p className={styles.icon}>
            <i className="fa-regular fa-eye"></i>
          </p>

          <div className={styles.content4}>
            <h3>Event Preview</h3>
            <p>This is how your event will appear to attendees.</p>
          </div>

        </div>

        <div className={styles.content9}>

          <img
            src={event.image || temp}
            alt={event.title}
            className={styles.image}
          />

          <div className={styles.content6}>

            <p className={styles.content7}>
              <i className="fa-solid fa-music"></i>
              &nbsp;&nbsp;
              {event.category || "MUSIC"}
            </p>

            <h3 className={styles.title}>
              {event.title || "Your Event Title"}
            </h3>

            <div className={styles.content8}>
              <p className={styles.icon}>
                <i className="fa-regular fa-calendar"></i>
              </p>

              <p>
                {formatDate(event.startDate)}
                {" - "}
                {formatDate(event.endDate)}
              </p>
            </div>

            <div className={styles.content8}>
              <p className={styles.icon}>
                <i className="fa-solid fa-location-dot"></i>
              </p>

              <p>
                {event.city || "City"},{" "}
                {event.venue || "Venue Name"}
              </p>
            </div>

            <hr className={styles.line} />

          </div>

          <div className={styles.para}>
            {event.description ||
              "Your event description will appear here."}
          </div>

          <hr className={styles.line} />

          <div>
            <h3 className={styles.type}>
              <i className="fa-solid fa-ticket"></i>
              &nbsp;&nbsp;Ticket Types
            </h3>

            {ticketTypes.map((ticket, index) => (
              <div
                key={ticket.id || index}
                className={styles.container1}
              >
                <h4>
                  <i className="fa-solid fa-ticket"></i>
                  &nbsp;&nbsp;
                  {ticket.name}
                </h4>

                <p>Price: ₹{ticket.price}</p>

                <p>Quantity: {ticket.totalQuantity}</p>
              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default EditEvent;
