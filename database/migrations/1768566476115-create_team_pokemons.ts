import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateTeamPokemons1768566476115 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'team_pokemons',
        columns: [
          {
            name: 'id',
            generationStrategy: 'uuid',
            isPrimary: true,
            type: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'team_id',
            type: 'uuid',
          },
          {
            name: 'pokemon_id',
            type: 'uuid',
            isUnique: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            isNullable: true,
            default: null,
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      'team_pokemons',
      new TableForeignKey({
        name: 'fk_team_id',
        columnNames: ['pokemon_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'teams',
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'team_pokemons',
      new TableForeignKey({
        name: 'fk_team_pokemon_id',
        columnNames: ['pokemon_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'pokemons',
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createIndex(
      'team_pokemons',
      new TableIndex({
        name: 'idx_team_id',
        columnNames: ['team_id'],
      }),
    );

    await queryRunner.createIndex(
      'team_pokemons',
      new TableIndex({
        name: 'idx_pokemon_id',
        columnNames: ['pokemon_id'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('team_pokemons', 'idx_team_id');
    await queryRunner.dropIndex('team_pokemons', 'idx_pokemon_id');
    await queryRunner.dropForeignKey('team_pokemons', 'fk_team_id');
    await queryRunner.dropForeignKey('team_pokemons', 'fk_team_pokemon_id');
    await queryRunner.dropTable('team_pokemons');
  }
}
