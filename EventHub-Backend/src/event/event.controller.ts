import { Body, Controller, Get, Param, Patch, Post, Query, Req } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import type { Request } from 'express';
import { EditEventDto } from './dto/edit-event.dto';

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

  @Get('myevents')
  getUserEvents(@Req() req:Request) {
    const userId = (req as any).user?.sub;
    return this.eventService.getUserEvents(userId);
  }
  
  @Get('search')
  getEventBySearch(@Query('search') search: string) {
    return this.eventService.searchEvent(search);
  }

  @Get(':eventId')
  getEventById(@Param('eventId') eventId: string) {
    return this.eventService.findEventById(Number(eventId));
  }

  @Patch('edit/:eventId')
  editEvent(@Body() dto:EditEventDto,@Req() req:Request,@Param('eventId') eventId:string ){
    const userId = (req as any).user.sub;
    return this.eventService.editEvent(dto,Number(eventId),userId);
  }
}
