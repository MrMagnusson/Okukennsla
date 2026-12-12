import * as migration_20261210_232451_initial from './20261210_232451_initial';
import * as migration_20261212_121903_myndageymsla from './20261212_121903_myndageymsla';
import * as migration_20261212_122500_seed_content from './20261212_122500_seed_content';
import * as migration_20261212_122002_enska_utgafa from './20261212_122002_enska_utgafa';
import * as migration_20261212_130000_ensk_thyding from './20261212_130000_ensk_thyding';
import * as migration_20261212_140000_ensk_thyding_lagfaering from './20261212_140000_ensk_thyding_lagfaering';

export const migrations = [
  {
    up: migration_20261210_232451_initial.up,
    down: migration_20261210_232451_initial.down,
    name: '20261210_232451_initial',
  },
  {
    up: migration_20261212_121903_myndageymsla.up,
    down: migration_20261212_121903_myndageymsla.down,
    name: '20261212_121903_myndageymsla',
  },
  {
    up: migration_20261212_122002_enska_utgafa.up,
    down: migration_20261212_122002_enska_utgafa.down,
    name: '20261212_122002_enska_utgafa',
  },
  {
    up: migration_20261212_122500_seed_content.up,
    down: migration_20261212_122500_seed_content.down,
    name: '20261212_122500_seed_content',
  },
  {
    up: migration_20261212_130000_ensk_thyding.up,
    down: migration_20261212_130000_ensk_thyding.down,
    name: '20261212_130000_ensk_thyding',
  },
  {
    up: migration_20261212_140000_ensk_thyding_lagfaering.up,
    down: migration_20261212_140000_ensk_thyding_lagfaering.down,
    name: '20261212_140000_ensk_thyding_lagfaering',
  },
];
