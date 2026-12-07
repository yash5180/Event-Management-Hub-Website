import { useState } from "react";
import styles from "../css/SearchEvent.module.css";
import bg from "../images/searchbg.png";
import Card from "./Card";
import api from "../api/axios";

const SearchEvent = () => {
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [searched, setSearched] = useState(false);
  const handleclick = () => {
    setSearch("");
    setEvents([]);
    setSearched(false);
  };

  const fetchEvents = async () => {
    if (!search.trim()) return;
    try {
      const response = await api.get("/event/search", {
        params: {
          search: search.trim(),
        },
      });
      setEvents(response.data);
      setSearched(true);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <img src={bg} alt="" />
        <div className={styles.content1}>
          <div>
            <p className={styles.para}>DISCOVER YOUR NEXT EXPERIENCE</p>
            <h1 className={styles.title}>
              FIND YOUR NEXT <span>EVENT</span>
            </h1>
            <p className={styles.para1}>
              Search concerts, technology events, workshop and more.
            </p>
          </div>
          <div className={styles.content2}>
            <div className={styles.content4}>
              <p>
                <i class="fa-solid fa-magnifying-glass"></i>
              </p>
              <input
                type="text"
                placeholder="Search for Event's..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSearched(false);
                }}
              />
            </div>
            <div className={styles.content3}>
              {search && (
                <p onClick={handleclick} >
                  <i class="fa-regular fa-circle-xmark"></i>
                </p>
              )}
              <button onClick={fetchEvents}>Search</button>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.content5}>
        <h1 className={styles.res}>Search Results</h1>
        {searched && (
          <div className={styles.content7}>
            <p className={styles.para2}>
              {events.length} events found for <span>"{search}"</span>
            </p>
            <div className={styles.content6}>
            {events.map((event) => (
              <Card event={event} key={event.id} />
            ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchEvent;
