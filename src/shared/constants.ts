import { resolve } from 'node:path';

const cwd = process.cwd();

export const TYPEORM_DEFAULT_ENTITIES_DIR = resolve(
  cwd,
  'dist',
  'modules',
  '**',
  'infrastructure',
  'persistence',
  '*.{js,ts}',
);

export const TYPEORM_DEFAULT_MIGRATIONS_DIR = resolve(
  cwd,
  'database',
  'migrations',
  '*.ts',
);
