import { Module } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Bookings } from './entity/booking.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Bookings])],
  providers: [BookingService],
  controllers: [BookingController]
})
export class BookingModule {}
