import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateTrainerAddresses1768573613184 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'trainer_addresses',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
            isPrimary: true,
          },
          {
            name: 'trainer_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'cep',
            type: 'varchar(12)',
            isNullable: false,
          },
          {
            name: 'street',
            type: 'varchar(120)',
            isNullable: false,
          },
          {
            name: 'neighborhood',
            type: 'varchar(120)',
            isNullable: false,
          },
          {
            name: 'city',
            type: 'varchar(120)',
            isNullable: false,
          },
          {
            name: 'state',
            type: 'varchar(120)',
            isNullable: false,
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
            isNullable: true,
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      'trainer_addresses',
      new TableForeignKey({
        name: 'fk_trainer_address',
        columnNames: ['trainer_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'trainers',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropForeignKey('trainer_addresses', 'fk_trainer_address');
    await queryRunner.dropTable('trainer_addresses');
  }
}
