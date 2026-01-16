import { resolve } from 'node:path';

export const TYPEORM_DEFAULT_ENTITIES_DIR = resolve(
  process.cwd(),
  'dist',
  'modules',
  '**',
  'infrastructure',
  'persistence',
  '*.{js,ts}',
);
