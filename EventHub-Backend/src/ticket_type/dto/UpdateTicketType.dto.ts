
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsPositive,
} from 'class-validator';
import { TicketTypeDto } from './TicketType.dto';

export class UpdateTicketTypeDto extends TicketTypeDto {

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  id?: number;

}
