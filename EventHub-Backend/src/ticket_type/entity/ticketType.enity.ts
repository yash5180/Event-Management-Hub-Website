import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Event } from "../../event/entity/event.entity";



@Entity('ticket_type')
export class TicketType{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>Event,{onDelete:"CASCADE",nullable:false})
    @JoinColumn({name:'eventId'})
    event:Event;

    @Column()
    name:string;

    @Column({type:'numeric', precision:10,scale:2})
    price:string;

    @Column({type:'integer'})
    totalQuantity:number;

    @Column({type:'integer',default:0})
    soldQuantity:number;
}