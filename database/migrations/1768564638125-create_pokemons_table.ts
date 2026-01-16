import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreatePokemonsTable1768564638125 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'pokemons',
        columns: [
          {
            name: 'id',
            generationStrategy: 'uuid',
            isPrimary: true,
            type: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'name',
            type: 'varchar(150)',
            isNullable: false,
          },
          {
            name: 'slug',
            type: 'varchar(150)',
            isNullable: false,
            isUnique: true,
          },
          {
            name: 'types',
            type: 'json',
            isNullable: false,
          },
          {
            name: 'external_id',
            type: 'integer',
            isUnique: true,
          },
          {
            name: 'stripe_url',
            type: 'varchar(150)',
            isNullable: false,
          },
          {
            name: 'last_sync',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: null,
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('pokemons');
  }
}
