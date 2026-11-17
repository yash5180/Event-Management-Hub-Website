import { Table } from "typeorm";
import type {MigrationInterface, QueryRunner,} from "typeorm";

export class CreateTableBookingItems1793075897017 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name:'bookingitems',
                columns:[
                    {
                        name:'id',
                        type:'integer',
                        isPrimary:true,
                        isGenerated:true,
                        generationStrategy:'increment'
                    },
                    {
                        name:'bookingId',
                        type:'integer',
                        isNullable:false,
                    },
                    {
                        name:'ticketTypeId',
                        type:'integer',
                        isNullable:false,
                    },
                    {
                        name:'quantity',
                        type:'integer',
                        isNullable:false,
                    },
                    {
                        name:'unitPrice',
                        type:'numeric',
                        precision:10,
                        scale:2,
                        isNullable:false,
                    },
                    {
                        name:'subtotal',
                        type:'numeric',
                        precision:10,
                        scale:2,
                        isNullable:false,
                    }
                ],
                foreignKeys:[
                    {
                        name:'FK_BookingItems_Booking',
                        columnNames:['bookingId'],
                        referencedTableName:'bookings',
                        referencedColumnNames:['id'],
                        onDelete:'cascade'
                    },
                    {
                        name:'FK_BookingItems_TicketType',
                        columnNames:['ticketTypeId'],
                        referencedTableName:'ticket_type',
                        referencedColumnNames:['id'],
                        onDelete:'RESTRICT'
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('bookingitems');
    }

}
