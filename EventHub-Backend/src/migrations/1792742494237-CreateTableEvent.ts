import { Table, type MigrationInterface, type QueryRunner } from 'typeorm';

export class CreateTableEvent1792742494237 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'events',
        columns: [
          {
            name: 'id',
            type: 'integer',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'organizerId',
            type: 'integer',
          },
          {
            name: 'title',
            type: 'varchar',
          },
          {
            name: 'description',
            type: 'text',
            isNullable:true,
          },
          {
            name: 'category',
            type: 'enum',
            enum: [
              'MUSIC',
              'TECHNOLOGY',
              'SPORTS',
              'ART_CULTURE',
              'BUSINESS',
              'FOOD',
            ],
            enumName: 'events_category_enum',
            default: "'MUSIC'",
          },
          {
            name: 'startDate',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'endDate',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'city',
            type: 'varchar',
          },
          {
            name: 'venue',
            type: 'text',
          },
          {
            name: 'image',
            type: 'text',
          },
          {
            name: 'createdAt',
            type: 'timestamp',
            default: 'now()',
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('events');
  }
}
