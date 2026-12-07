import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from './entity/event.entity';
import { ILike, Repository } from 'typeorm';
import { CreateEventDto } from './dto/create-event.dto';
import { TicketType } from '../ticket_type/entity/ticketType.enity';
import { title } from 'process';

@Injectable()
export class EventService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepo: Repository<Event>,

    @InjectRepository(TicketType)
    private readonly ticketTypeRepo: Repository<TicketType>,
  ) {}

  async createEvent(dto: CreateEventDto, organizerId: number) {
    const { ticketTypes, ...eventData } = dto;
    const event = this.eventRepo.create({
      ...eventData,
      organizerId,
    });

    const savedEvent = await this.eventRepo.save(event);

    const tickets = this.ticketTypeRepo.create(
      ticketTypes.map((ticket) => ({
        name: ticket.name,
        price: String(ticket.price),
        totalQuantity: ticket.totalQuantity,
        event: savedEvent,
      })),
    );

    const savedTickets = await this.ticketTypeRepo.save(tickets);

    return {
      message: 'Event Created Successfully',
      event: savedEvent,
      ticketTypes: savedTickets,
    };
  }

  async getEvent() {
    return await this.eventRepo.find();
  }

  async findEventById(id: number) {
    const event = await this.eventRepo.findOne({
      where: { id },
      relations: {
        ticketType: true,
      },
    });
    if (!event) {
      throw new NotFoundException('Event Not Found');
    }
    return event;
  }

  async searchEvent(search: string) {
    return this.eventRepo.find({
      where: [{ title: ILike(`%${search}%`) }, { city: ILike(`%${search}%`) }],
    });
  }
}
