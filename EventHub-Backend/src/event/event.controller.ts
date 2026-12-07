import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import type { Request } from 'express';

@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Post('createEvent')
  createEvent(@Body() dto: CreateEventDto, @Req() req: Request) {
    const organizerId = (req as any).user.sub;

    return this.eventService.createEvent(dto, organizerId);
  }

  @Get()
  getEvents() {
    return this.eventService.getEvent();
  }

  @Get('search')
  getEventBySearch(@Query('search') search: string) {
    return this.eventService.searchEvent(search);
  }

  @Get(':eventId')
  getEventById(@Param('eventId') eventId: string) {
    return this.eventService.findEventById(Number(eventId));
  }
}
