import type { MigrationInterface, QueryRunner,} from "typeorm";
import { Table } from "typeorm";

export class CreateTableBookings1793017417770 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name:'bookings',
                columns:[
                    {
                        name:'id',
                        type:'integer',
                        isPrimary:true,
                        isGenerated:true,
                        generationStrategy:'increment'
                    },
                    {
                        name:'userId',
                        type:'integer',
                        isNullable:false,
                    },
                    {
                        name:'status',
                        type:'varchar',
                        default:"'PENDING'",
                        isNullable: false,
                    },
                    {
                        name:'price',
                        type:'numeric',
                        precision:10,
                        scale:2,
                        isNullable:false,
                    },
                    {
                        name:'createdAt',
                        type:'timestamp',
                        default:'now()',
                        isNullable: false,
                    }
                ],
                foreignKeys:[
                    {
                        name:'FK_Bookings_User',
                        columnNames:['userId'],
                        referencedTableName:'users',
                        referencedColumnNames:['id'],
                        onDelete:'cascade',
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('bookings');
    }

}
