// Generates the 72 slip-kind modules and 36 hall modules under game/src/,
// plus their index aggregators. Run: node tools/generate-modules.mjs
// Every kind is one named way the Eclipse Clerk's copy can differ from the
// true chart; every hall holds 24 plates (36 x 24 = 864 plates).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'game', 'src');

// [name, glyph, true-chart reading, copy reading]
export const FAMILIES = [
  ['Stars', [
    ['Pole Star', 'star', 'eight points', 'six points'],
    ['Twin Star', 'star', 'gold twin', 'silver twin'],
    ['Falling Star', 'comet', 'long tail', 'short tail'],
    ['Harbour Star', 'star', 'steady halo', 'no halo'],
    ['Widow Star', 'star', 'red heart', 'pale heart'],
    ['Sailor Star', 'cross', 'cross upright', 'cross tilted'],
    ['Orchard Star', 'star', 'five points', 'seven points'],
    ['Bell Star', 'bell', 'bell rung', 'bell silent'],
    ['Key Star', 'key', 'key turned left', 'key turned right'],
    ['Diamond Star', 'diamond', 'cut diamond', 'rough diamond'],
    ['Lantern Star', 'lamp', 'lamp lit', 'lamp dark'],
    ['Veiled Star', 'moon', 'thin veil', 'thick veil'],
  ]],
  ['Rings', [
    ['Brass Rings', 'ring', 'four rings', 'three rings'],
    ['Silver Ring', 'ring', 'silver ring', 'copper ring'],
    ['Wedding Ring', 'ring', 'ring whole', 'ring cracked'],
    ['Orbit Ring', 'ring', 'ring tilted up', 'ring tilted down'],
    ['Halo Ring', 'ring', 'double halo', 'single halo'],
    ['Signet Ring', 'diamond', 'red signet', 'blue signet'],
    ['Moon Ring', 'moon', 'ringed moon', 'bare moon'],
    ['Comet Ring', 'comet', 'ringed comet', 'bare comet'],
    ['Anchor Ring', 'cross', 'anchor down', 'anchor raised'],
    ['Bell Ring', 'bell', 'three bells', 'two bells'],
    ['Key Ring', 'key', 'two keys', 'one key'],
    ['Lamp Ring', 'lamp', 'ring of lamps', 'one lamp out'],
  ]],
  ['Ink', [
    ['Ink Blot', 'diamond', 'round blot', 'star blot'],
    ['Red Underline', 'flag', 'red underline', 'no underline'],
    ['Margin Note', 'numeral', 'note VII', 'note VI'],
    ['Crossed Name', 'cross', 'name crossed', 'name clean'],
    ['Sealed Corner', 'diamond', 'wax seal', 'no seal'],
    ['Faded Ink', 'star', 'ink dark', 'ink faded'],
    ['Double Line', 'ring', 'double line', 'single line'],
    ['Question Mark', 'numeral', 'mark ?', 'mark !'],
    ['Ledger Total', 'numeral', 'total 864', 'total 846'],
    ['Date Slip', 'numeral', 'year 1874', 'year 1847'],
    ['Initials', 'flag', 'initials E.C.', 'initials C.E.'],
    ['Watermark', 'moon', 'comet watermark', 'moon watermark'],
  ]],
  ['Instruments', [
    ['Brass Telescope', 'comet', 'scope raised', 'scope lowered'],
    ['Sextant', 'cross', 'arc open', 'arc closed'],
    ['Astrolabe', 'ring', 'disc turned', 'disc still'],
    ['Hourglass', 'diamond', 'sand up', 'sand down'],
    ['Oil Lamp', 'lamp', 'flame tall', 'flame low'],
    ['Star Compass', 'star', 'needle north', 'needle east'],
    ['Plumb Line', 'key', 'line true', 'line swung'],
    ['Chronometer', 'numeral', 'hands at XII', 'hands at XI'],
    ['Dividers', 'cross', 'points wide', 'points narrow'],
    ['Quadrant', 'moon', 'quarter marked', 'quarter bare'],
    ['Signal Bell', 'bell', 'bell polished', 'bell tarnished'],
    ['Chart Weight', 'diamond', 'weight on chart', 'weight missing'],
  ]],
  ['Domes', [
    ['Great Dome', 'moon', 'dome open', 'dome shut'],
    ['Dome Flag', 'flag', 'gold flag', 'red flag'],
    ['Lit Window', 'window', 'window lit', 'window dark'],
    ['Chimney Smoke', 'comet', 'smoke curling', 'smoke straight'],
    ['Weather Vane', 'cross', 'vane west', 'vane south'],
    ['Roof Lantern', 'lamp', 'lantern burning', 'lantern out'],
    ['Stone Steps', 'numeral', 'nine steps', 'eight steps'],
    ['Iron Gate', 'key', 'gate locked', 'gate ajar'],
    ['Bell Tower', 'bell', 'tower bell up', 'tower bell down'],
    ['Glass Roof', 'diamond', 'pane whole', 'pane cracked'],
    ['Dome Star', 'star', 'star above dome', 'no star'],
    ['Night Watch', 'window', 'watchman present', 'watchman gone'],
  ]],
  ['Labels', [
    ['Comet Name', 'flag', 'name in gold', 'name in silver'],
    ['Plate Numeral', 'numeral', 'plate 731', 'plate 713'],
    ['Hall Crest', 'diamond', 'crest crowned', 'crest bare'],
    ['North Arrow', 'cross', 'arrow north', 'arrow north-east'],
    ['Scale Bar', 'numeral', 'scale 10 leagues', 'scale 9 leagues'],
    ['Legend Key', 'key', 'key complete', 'key missing a line'],
    ['Border Stars', 'star', 'border of stars', 'border plain'],
    ['Corner Moon', 'moon', 'moon waxing', 'moon waning'],
    ['Title Ribbon', 'flag', 'ribbon tied', 'ribbon loose'],
    ['Proven Seal', 'ring', 'seal stamped', 'seal absent'],
    ['Copyist Mark', 'bell', 'mark present', 'mark erased'],
    ['Ledger Chain', 'ring', 'chain linked', 'chain broken'],
  ]],
];

export const HALLS = [
  'Hall of the First Comet', 'Hall of Brass Rings', 'Hall of Quiet Ink',
  'Hall of the Night Watch', 'Hall of Silver Domes', 'Hall of Lost Labels',
  'Hall of the Pole Star', 'Hall of Twin Moons', 'Hall of the Sextant',
  'Hall of Red Underlines', 'Hall of the Great Dome', 'Hall of Lanterns',
  'Hall of the Ledger Chain', 'Hall of Faded Years', 'Hall of the Astrolabe',
  'Hall of Harbour Stars', 'Hall of the Iron Gate', 'Hall of Wax Seals',
  'Hall of the Chronometer', 'Hall of Veiled Stars', 'Hall of the Plumb Line',
  'Hall of Signal Bells', 'Hall of the Glass Roof', 'Hall of Margin Notes',
  'Hall of the Star Compass', 'Hall of Copper Rings', 'Hall of the Weather Vane',
  'Hall of Diamond Stars', 'Hall of the Oil Lamp', 'Hall of Crossed Names',
  'Hall of the North Arrow', 'Hall of Quiet Bells', 'Hall of the Dividers',
  'Hall of Watermarks', 'Hall of the Last Comet', 'Hall of the Proven Seal',
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function main() {
  mkdirSync(join(src, 'kinds'), { recursive: true });
  mkdirSync(join(src, 'halls'), { recursive: true });
  const kindImports = [];
  let id = 0;
  for (const [family, kinds] of FAMILIES) {
    for (const [name, glyph, before, after] of kinds) {
      const file = `kind-${String(id).padStart(2, '0')}-${slug(name)}.js`;
      const hue = (id * 47) % 360;
      writeFileSync(join(src, 'kinds', file),
        `// Slip kind ${id + 1} of 72 (${family}): ${name}.\n` +
        `// The true chart reads "${before}"; the Eclipse Clerk's copy reads "${after}".\n` +
        `export default {\n  id: ${id},\n  name: ${JSON.stringify(name)},\n` +
        `  family: ${JSON.stringify(family)},\n  glyph: ${JSON.stringify(glyph)},\n` +
        `  hue: ${hue},\n  before: ${JSON.stringify(before)},\n  after: ${JSON.stringify(after)},\n` +
        `  log: ${JSON.stringify(`${name.toLowerCase()}: ${before} → ${after}`)},\n};\n`);
      kindImports.push([id, file]);
      id += 1;
    }
  }
  writeFileSync(join(src, 'kinds-index.js'),
    '// All 72 slip kinds, one module each under kinds/.\n' +
    kindImports.map(([i, f]) => `import k${i} from './kinds/${f}';`).join('\n') +
    '\nexport const KINDS = [' + kindImports.map(([i]) => `k${i}`).join(', ') + '];\n');

  const hallImports = [];
  HALLS.forEach((name, i) => {
    const file = `hall-${String(i).padStart(2, '0')}-${slug(name)}.js`;
    writeFileSync(join(src, 'halls', file),
      `// Hall ${i + 1} of 36: ${name}. Holds plates ${i * 24 + 1}–${i * 24 + 24} of 864.\n` +
      `export default {\n  id: ${i},\n  name: ${JSON.stringify(name)},\n` +
      `  palette: ${i % 6},\n  firstPlate: ${i * 24},\n  plates: 24,\n};\n`);
    hallImports.push([i, file]);
  });
  writeFileSync(join(src, 'halls-index.js'),
    '// All 36 halls, one module each under halls/ (36 x 24 = 864 plates).\n' +
    hallImports.map(([i, f]) => `import h${i} from './halls/${f}';`).join('\n') +
    '\nexport const HALLS = [' + hallImports.map(([i]) => `h${i}`).join(', ') + '];\n');
  console.log(`generated ${id} kind modules + ${HALLS.length} hall modules`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
