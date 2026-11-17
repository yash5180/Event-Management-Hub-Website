import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { TicketTypeService } from './ticket_type.service';
import { TicketTypeDto } from './dto/TicketType.dto';

@Controller('ticketType')
export class TicketTypeController {
    constructor(
        private readonly ticketTypeService : TicketTypeService,
    ){}

    @Post(':eventId/ticket_types')
    createTicketType(@Param('eventId',ParseIntPipe) eventId:number,@Body() dto:TicketTypeDto){
        return this.ticketTypeService.createTicketType(eventId,dto);
    }

    @Get(':eventId/ticket_types')
    getTicketTypes(@Param('eventId',ParseIntPipe) eventId:number){
        return this.ticketTypeService.getTicketType(eventId);
    }
}
