import { useState } from "react";
import styles from "../css/TicketType.module.css";
import TextField from "@mui/material/TextField";

const TicketType = ({onChange}) => {
  const [ticketTypes, setTicketTypes] = useState([]);
  const [ticketType, setTicketType] = useState({
    name: "",
    totalQuantity: "",
    price: "",
  });

  const handleChange = (e) => {
    setTicketType({
      ...ticketType,
      [e.target.name]: e.target.value,
    });
  };

  const addTicket = () => {
    if (
      !ticketType.name.trim() ||
      ticketType.price === "" ||
      ticketType.totalQuantity === ""
    ) {
      return;
    }

    const newTicket = {
      ...ticketType,
      id: crypto.randomUUID(),
    };

    const updatedTickets = [...ticketTypes, newTicket];
    setTicketTypes(updatedTickets);
    onChange(updatedTickets);

    setTicketType({
      name: "",
      totalQuantity: "",
      price: "",
    });
  };

  const remove = (id) => {
    const updatedTickets = ticketTypes.filter((prev)=>prev.id !== id);
    setTicketTypes(updatedTickets);
    onChange(updatedTickets);
  };
  return (
    <div className={styles.container}>
      <div>
        <h3>Ticket Types</h3>
        <p>
          Add different ticket categories, prices, and available quantities.
        </p>
      </div>
      <div className={styles.content1}>
        <div className={styles.content}>
          <TextField
            id="outlined-basic"
            label="Ticket Name (e.g. Gold)"
            variant="outlined"
            name="name"
            value={ticketType.name}
            onChange={handleChange}
            size="small"
            className={styles.ticketInput}
            style={{background:"none"}}
          />
          <TextField
            id="outlined-basic"
            label="Ticket Price"
            variant="outlined"
            name="price"
            value={ticketType.price}
            onChange={handleChange}
            size="small"
            type="number"
            className={styles.ticketInput}
            style={{background:"none"}}
          />
          <TextField
            id="outlined-basic"
            label="Ticket's Quantity"
            variant="outlined"
            name="totalQuantity"
            value={ticketType.totalQuantity}
            onChange={handleChange}
            size="small"
            type="number"
            className={styles.ticketInput}
            style={{background:"none"}}
          />
          <button onClick={addTicket} type="button">
            Add Ticket
          </button>
        </div>
        <div>
          {ticketTypes.map((type) => (
            <div key={type.id} className={styles.content2}>
              <h4>
                <i class="fa-solid fa-ticket"></i>&nbsp;&nbsp; {type.name}
              </h4>
              <p>Price: ₹{type.price}</p>
              <p>Quantity: {type.totalQuantity}</p>
              <button className={styles.del} onClick={() => remove(type.id)}>
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TicketType;
