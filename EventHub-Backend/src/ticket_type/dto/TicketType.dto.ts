import { Type } from "class-transformer";
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Min } from "class-validator";



export class TicketTypeDto{
    @IsString()
    @IsNotEmpty()
    name:string;

    @Type(()=>Number)
    @IsNumber({maxDecimalPlaces:2})
    @Min(0)
    price:number;

    @Type(()=>Number)
    @IsInt()
    @IsPositive()
    totalQuantity:number;
}