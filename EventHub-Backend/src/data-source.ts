import { DataSource, DataSourceOptions } from "typeorm";
import { User } from "./user/entity/user.entity";
import { Event } from "./event/entity/event.entity";
import { TicketType } from "./ticket_type/entity/ticketType.enity";
import { Bookings } from "./booking/entity/booking.entity";
import { BookingItem } from "./booking-item/entity/bookingItem.entity";


export const dataSourceOption: DataSourceOptions = {
    type:'postgres',
    host:'localhost',
    port:5432,
    username:'postgres',
    password:'Yash@0000',
    database:'eStage',
    entities:[User,Event,TicketType,Bookings,BookingItem],
    migrations:['src/migrations/*.ts'],
    synchronize:false,
}

const dataSource = new DataSource(dataSourceOption);

export default dataSource;