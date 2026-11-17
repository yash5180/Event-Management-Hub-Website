import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Bookings } from "../../booking/entity/booking.entity";
import { TicketType } from "../../ticket_type/entity/ticketType.enity";


@Entity('bookingitems')
export class BookingItem{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>Bookings,{onDelete:'CASCADE',nullable: false })
    @JoinColumn({name:'bookingId'})
    bookingId:Bookings;

    @ManyToOne(()=>TicketType,{onDelete:'CASCADE',nullable: false })
    @JoinColumn({name:'ticketTypeId'})
    ticketTypeId:TicketType;

    @Column({type:'integer',nullable:false})
    quantity:number;

    @Column({type:'numeric',precision:10,scale:2})
    unitPrice:string;

    @Column({type:'numeric',precision:10,scale:2})
    subtotal:string;
}