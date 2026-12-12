import * as migration_20261210_232451_initial from './20261210_232451_initial';
import * as migration_20261210_232500_seed_content from './20261210_232500_seed_content';

export const migrations = [
  {
    up: migration_20261210_232451_initial.up,
    down: migration_20261210_232451_initial.down,
    name: '20261210_232451_initial',
  },
  {
    up: migration_20261210_232500_seed_content.up,
    down: migration_20261210_232500_seed_content.down,
    name: '20261210_232500_seed_content',
  },
];
