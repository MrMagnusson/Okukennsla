import * as migration_20261210_232451_initial from './20261210_232451_initial';
import * as migration_20261212_121903_myndageymsla from './20261212_121903_myndageymsla';
import * as migration_20261212_122002_enska_utgafa from './20261212_122002_enska_utgafa';
import * as migration_20261212_122100_forsida_punktar from './20261212_122100_forsida_punktar';
import * as migration_20261212_122200_forsida_kaflar from './20261212_122200_forsida_kaflar';
import * as migration_20261212_122300_bilar from './20261212_122300_bilar';
import * as migration_20261212_122400_myndir_hofundur from './20261212_122400_myndir_hofundur';
import * as migration_20261212_122500_seed_content from './20261212_122500_seed_content';
import * as migration_20261212_130000_ensk_thyding from './20261212_130000_ensk_thyding';
import * as migration_20261212_140000_ensk_thyding_lagfaering from './20261212_140000_ensk_thyding_lagfaering';
import * as migration_20261213_001000_forsida_texti from './20261213_001000_forsida_texti';
import * as migration_20261213_100000_forsida_kaflar_efni from './20261213_100000_forsida_kaflar_efni';
import * as migration_20261213_110000_bilamyndir from './20261213_110000_bilamyndir';

// Röðin skiptir máli: gagnabreytingar (upphafsefni, þýðing) nota nýjasta skipulag gagnagrunnsins,
// svo töflubreytingar verða að koma á undan þeim. Payload keyrir allar breytingar sem hafa ekki
// verið keyrðar, líka þær sem raðast framar en þær sem þegar hafa keyrt.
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
    up: migration_20261212_122100_forsida_punktar.up,
    down: migration_20261212_122100_forsida_punktar.down,
    name: '20261212_122100_forsida_punktar',
  },
  {
    up: migration_20261212_122200_forsida_kaflar.up,
    down: migration_20261212_122200_forsida_kaflar.down,
    name: '20261212_122200_forsida_kaflar',
  },
  {
    up: migration_20261212_122300_bilar.up,
    down: migration_20261212_122300_bilar.down,
    name: '20261212_122300_bilar',
  },
  {
    up: migration_20261212_122400_myndir_hofundur.up,
    down: migration_20261212_122400_myndir_hofundur.down,
    name: '20261212_122400_myndir_hofundur',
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
  {
    up: migration_20261213_001000_forsida_texti.up,
    down: migration_20261213_001000_forsida_texti.down,
    name: '20261213_001000_forsida_texti',
  },
  {
    up: migration_20261213_100000_forsida_kaflar_efni.up,
    down: migration_20261213_100000_forsida_kaflar_efni.down,
    name: '20261213_100000_forsida_kaflar_efni',
  },
  {
    up: migration_20261213_110000_bilamyndir.up,
    down: migration_20261213_110000_bilamyndir.down,
    name: '20261213_110000_bilamyndir',
  },
];
