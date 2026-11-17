import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../user/entity/user.entity";


export enum bookingStatus{
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    CANCELLED = 'CANCELLED',
}


@Entity('bookings')
export class Bookings{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>User,{onDelete:'CASCADE'})
    @JoinColumn({name:'userId'})
    userId:User;

    @Column({type:'enum',enum:bookingStatus,default:bookingStatus.PENDING})
    status:bookingStatus;

    @Column({type:'numeric',precision:10,scale:2})
    price : string;

    @CreateDateColumn()
    createdAt:Date;
}