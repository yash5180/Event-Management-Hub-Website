import { Module } from '@nestjs/common';
import { BookingItemService } from './booking-item.service';
import { BookingItemController } from './booking-item.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingItem } from './entity/bookingItem.entity';

@Module({
  imports:[TypeOrmModule.forFeature([BookingItem])],
  providers: [BookingItemService],
  controllers: [BookingItemController]
})
export class BookingItemModule {}
