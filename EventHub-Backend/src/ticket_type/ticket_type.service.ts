import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TicketType } from './entity/ticketType.enity';
import { Repository } from 'typeorm';
import { Event } from '../event/entity/event.entity';
import { TicketTypeDto } from './dto/TicketType.dto';

@Injectable()
export class TicketTypeService {
    constructor(
        @InjectRepository(TicketType)
        private readonly ticketTypeRepo : Repository<TicketType>,

        @InjectRepository(Event)
        private readonly eventRepo : Repository<Event>,
    ){}

    async createTicketType(eventId:number,dto:TicketTypeDto){
        const event = await this.eventRepo.findOneBy({id:eventId});

        if(!event){
            throw new NotFoundException('Event Not Found');
        }

        const TicketType = this.ticketTypeRepo.create({
            event,
            name:dto.name,
            price:String(dto.price),
            totalQuantity:dto.totalQuantity,
        })

        return this.ticketTypeRepo.save(TicketType);
    }

    async getTicketType(eventId:number){
        const Tickets = await this.ticketTypeRepo.find({
            where:{event :{id:eventId}}
        })
        return Tickets;
    }
}
