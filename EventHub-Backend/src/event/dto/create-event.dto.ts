import {
  IsArray,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
} from 'class-validator';
import { EventCategory } from '../entity/event.entity';
import { Type } from 'class-transformer';
import { TicketTypeDto } from '../../ticket_type/dto/TicketType.dto';

export class CreateEventDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(EventCategory)
  category: EventCategory = EventCategory.MUSIC;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsString()
  city: string;

  @IsString()
  venue: string;

  @IsUrl({ require_tld: false })
  image: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TicketTypeDto)
  ticketTypes: TicketTypeDto[];
}
