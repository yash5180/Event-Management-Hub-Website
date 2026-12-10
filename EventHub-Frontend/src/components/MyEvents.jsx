import Sidebar from "./Sidebar"
import styles from "../css/MyEvents.module.css";
import { useEffect, useState } from "react";
import CreateEventModal from "./CreateEventModal";
import api from "../api/axios";
import DashCard from "./DashCard";

const MyEvents = () => {
    const[open,setOpen] = useState(false);
    const[events,setEvents] = useState([]);
    useEffect(()=>{
        const fetchUserEvents = async()=>{
            try{
                const response = await api.get("/event/myevents");
                setEvents(response.data);
            }catch(error){
                console.log(error);
            }
        }
        fetchUserEvents();
    },[]);

  return (
    <div className={styles.container}>
        <div className={styles.content1}>
            <Sidebar/>
        </div>
        <div className={styles.content2}>
            <div className={styles.content3}>
                <div>
                    <p className={styles.para}><span><i class="fa-solid fa-crown"></i></span> &nbsp; Organizer Dashboard</p>
                    <h1 className={styles.title}>My <span>Events</span></h1>
                    <p className={styles.para1}>Mange, edit and track all the events you've created.</p>
                </div>
                <div>
                    <button className={styles.bt} onClick={()=>setOpen(true)}><i class="fa-solid fa-circle-plus"></i> &nbsp; Create Event</button>
                </div>
            </div>
            <div className={styles.content7}>
                <div className={styles.content4}>
                    <p className={styles.par}><i class="fa-regular fa-calendar"></i></p>
                    <div>
                        <p className={styles.p1}>Total Events</p>
                        <h1 className={styles.tit}>{events.length}</h1>
                    </div>
                </div>
                <div className={styles.content5}>
                    <p className={styles.par1}><i class="fa-regular fa-calendar-check"></i></p>
                    <div>
                        <p className={styles.p1}>Upcoming Events</p>
                        <h1 className={styles.tit}>3</h1>
                    </div>
                </div>
                <div className={styles.content6}>
                    <p className={styles.par2}><i class="fa-regular fa-clock"></i></p>
                    <div>
                        <p className={styles.p1}>Past Events</p>
                        <h1 className={styles.tit}>2</h1>
                    </div>
                </div>
            </div>
            <div>
            <h1 className={styles.tits}>Your Events</h1>
            <div className={styles.content8}>
                {events.map((event)=>(
                    <DashCard event={event}/>
                ))}
            </div>
        </div>
        </div>
        <CreateEventModal open={open} handleClose={() => setOpen(false)} />
    </div>
  )
}

export default MyEvents