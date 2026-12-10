
import { PartialType, OmitType } from '@nestjs/mapped-types';
import {
  IsArray,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { CreateEventDto } from './create-event.dto';
import { UpdateTicketTypeDto } from '../../ticket_type/dto/UpdateTicketType.dto';

export class EditEventDto extends PartialType(
  OmitType(CreateEventDto, ['ticketTypes'] as const)
) {

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateTicketTypeDto)
  ticketTypes?: UpdateTicketTypeDto[];

}
