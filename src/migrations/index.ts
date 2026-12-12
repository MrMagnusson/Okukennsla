import * as migration_20261210_232451_initial from './20261210_232451_initial';
import * as migration_20261210_232500_seed_content from './20261210_232500_seed_content';
import * as migration_20261212_121708_enska_utgafa from './20261212_121708_enska_utgafa';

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
  {
    up: migration_20261212_121708_enska_utgafa.up,
    down: migration_20261212_121708_enska_utgafa.down,
    name: '20261212_121708_enska_utgafa'
  },
];
