import type {  MigrationInterface, QueryRunner } from "typeorm";
import { Table } from "typeorm"; 

export class CreateTableTicketType1793011398534 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name:'ticket_type',
                columns:[
                    {
                        name:'id',
                        type:'integer',
                        isPrimary:true,
                        isGenerated:true,
                        generationStrategy:'increment',
                    },
                    {
                        name:'eventId',
                        type:'integer',
                        isNullable:false,
                    },
                    {
                        name:'name',
                        type:'varchar',
                        isNullable:false,
                    },
                    {
                        name:'price',
                        type:'numeric',
                        precision:10,
                        scale:2,
                        isNullable:false,
                    },
                    {
                        name:'totalQuantity',
                        type:'integer',
                        isNullable:false,
                    },
                    {
                        name:'soldQuantity',
                        type:'integer',
                        default:0,
                        isNullable:false,
                    }
                ],
                foreignKeys:[
                    {
                        name:'FK_ticket_type_event',
                        columnNames:['eventId'],
                        referencedTableName:'events',
                        referencedColumnNames:['id'],
                        onDelete:'cascade'
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('ticket_type');
    }

}
