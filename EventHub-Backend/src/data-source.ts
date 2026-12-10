
import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';

import { User } from './user/entity/user.entity';
import { Event } from './event/entity/event.entity';
import { TicketType } from './ticket_type/entity/ticketType.enity';
import { Bookings } from './booking/entity/booking.entity';
import { BookingItem } from './booking-item/entity/bookingItem.entity';

export const dataSourceOption: DataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,

  ssl: {
    rejectUnauthorized: false,
  },

  entities: [User, Event, TicketType, Bookings, BookingItem],

  migrations: [__dirname + '/migrations/*{.ts,.js}'],

  synchronize: false,
};

const dataSource = new DataSource(dataSourceOption);

export default dataSource;
