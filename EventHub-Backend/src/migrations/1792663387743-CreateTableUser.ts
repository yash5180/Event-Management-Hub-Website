import {  Table } from "typeorm";
import type {MigrationInterface, QueryRunner,} from "typeorm";

export class CreateTableUser1792663387743 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name:'users',
                columns:[
                    {
                        name:'id',
                        type:'integer',
                        isPrimary:true,
                        isGenerated:true,
                        generationStrategy:'increment',
                    },
                    {
                        name:'name',
                        type:'varchar'
                    },
                    {
                        name:'email',
                        type:'varchar',
                        isUnique:true,
                    },
                    {
                        name:'password',
                        type:'varchar'
                    },
                    {
                        name:'role',
                        type:'varchar',
                        default: "'ATTENDEE'",
                    },
                    {
                        name:'createdAt',
                        type:'timestamp',
                        default:'now()',
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('users');
    }

}
