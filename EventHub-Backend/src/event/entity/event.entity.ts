import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { TicketType } from '../../ticket_type/entity/ticketType.enity';

export enum EventCategory {
  MUSIC = 'MUSIC',
  TECHNOLOGY = 'TECHNOLOGY',
  SPORTS = 'SPORTS',
  ART_CULTURE = 'ART_CULTURE',
  BUSINESS = 'BUSINESS',
  FOOD = 'FOOD',
}
@Entity('events')
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  organizerId:number;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'enum', enum: EventCategory,default:EventCategory.MUSIC })
  category: EventCategory;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  endDate: Date;

  @Column()
  city: string;

  @Column({ type: 'text' })
  venue: string;

  @Column({ type: 'text' })
  image: string;

  @OneToMany(()=>TicketType,(ticketType)=>ticketType.event)
  ticketType:TicketType[];

  @CreateDateColumn()
  createdAt: Date;
}
