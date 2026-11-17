import { Module } from '@nestjs/common';
import { EventController } from './event.controller';
import { EventService } from './event.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './entity/event.entity';
import { TicketType } from '../ticket_type/entity/ticketType.enity';

@Module({
  imports:[TypeOrmModule.forFeature([Event,TicketType])],
  controllers: [EventController],
  providers: [EventService]
})
export class EventModule {}
