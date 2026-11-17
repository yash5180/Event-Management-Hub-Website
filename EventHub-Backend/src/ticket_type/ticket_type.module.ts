import { Module } from '@nestjs/common';
import { TicketTypeService } from './ticket_type.service';
import { TicketTypeController } from './ticket_type.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketType } from './entity/ticketType.enity';
import { Event } from '../event/entity/event.entity';

@Module({
  imports:[TypeOrmModule.forFeature([TicketType,Event])],
  providers: [TicketTypeService],
  controllers: [TicketTypeController]
})
export class TicketTypeModule {}
