import 'reflect-metadata';
import { register } from 'tsconfig-paths';
import * as tsConfig from '../../tsconfig.json';
import dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import {
  TYPEORM_DEFAULT_MIGRATIONS_DIR,
  TYPEORM_DEFAULT_ENTITIES_DIR,
} from '../shared/constants';

dotenv.config();

register({
  baseUrl: './',
  paths: tsConfig.compilerOptions.paths,
});

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  synchronize: false,
  logging: true,
  entities: [TYPEORM_DEFAULT_ENTITIES_DIR],
  migrations: [TYPEORM_DEFAULT_MIGRATIONS_DIR],
  namingStrategy: new SnakeNamingStrategy(),
});
