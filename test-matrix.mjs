import { INITIAL_IDEAS, QUADRANTS } from './src/data/initialIdeas.js';
import { enrichIdea, calculateStats, getRankedIdeas, getQuadrantKey } from './src/utils/calculations.js';

console.log('=== IDEA MATRIX VERIFICATION SUITE ===\n');

// 1. Verify 10 Initial Ideas
console.log('1. Checking Initial Ideas Data:');
if (INITIAL_IDEAS.length !== 10) {
  console.error(`FAIL: Expected 10 ideas, got ${INITIAL_IDEAS.length}`);
  process.exit(1);
}

const expectedData = [
  { id: 1, name: 'Slider Takaran Persentase (0% - 100%) (S - Substitute)', f: 5, i: 5, total: 10, quad: 'QUICK_WINS' },
  { id: 2, name: 'Fitur Paket "Es Dipisah" (C - Combine)', f: 5, i: 5, total: 10, quad: 'QUICK_WINS' },
  { id: 3, name: 'Tombol Resep Favorit / MyMix Preset (A - Adapt)', f: 5, i: 5, total: 10, quad: 'QUICK_WINS' },
  { id: 4, name: 'Pratinjau Rasa Visual / Flavor Previewer (M - Modify)', f: 3, i: 4, total: 7, quad: 'MAJOR_PROJECTS' },
  { id: 5, name: 'Garansi Rasa & Porsi / Klaim Otomatis (P - Put to another use)', f: 3, i: 4, total: 7, quad: 'MAJOR_PROJECTS' },
  { id: 6, name: 'Hapus Opsi "Normal/Sedang" (E - Eliminate)', f: 4, i: 4, total: 8, quad: 'QUICK_WINS' },
  { id: 7, name: 'Atur Takaran di Awal / Custom First (R - Reverse)', f: 4, i: 3, total: 7, quad: 'FILL_INS' },
  { id: 8, name: 'Filter Toko Berakuisisi Racikan Tinggi (R - Reverse / Pengembangan)', f: 4, i: 3, total: 7, quad: 'FILL_INS' },
  { id: 9, name: 'Rekomendasi Takaran Otomatis per Menu (A - Adapt / Pengembangan)', f: 3, i: 4, total: 7, quad: 'MAJOR_PROJECTS' },
  { id: 10, name: 'Notifikasi Konfirmasi Takaran ke Barista (E - Eliminate / Pengembangan)', f: 4, i: 3, total: 7, quad: 'FILL_INS' },
];

let allDataMatch = true;
expectedData.forEach((expected, idx) => {
  const actual = INITIAL_IDEAS[idx];
  const enriched = enrichIdea(actual);
  const match = (
    actual.id === expected.id &&
    actual.name === expected.name &&
    actual.feasibility === expected.f &&
    actual.impact === expected.i &&
    enriched.totalScore === expected.total &&
    enriched.quadrantKey === expected.quad
  );

  if (!match) {
    console.error(`FAIL on item #${expected.id}:`, { expected, actual, enriched });
    allDataMatch = false;
  } else {
    console.log(`✓ #${expected.id} "${expected.name.slice(0, 35)}..." -> F:${actual.feasibility}, I:${actual.impact}, Total:${enriched.totalScore}, Kuadran:${enriched.quadrant.name}`);
  }
});

if (!allDataMatch) {
  process.exit(1);
}

// 2. Checking Quadrant Statistics
console.log('\n2. Checking Quadrant Statistics:');
const stats = calculateStats(INITIAL_IDEAS);
console.log('Statistics result:', stats);

const expectedStats = {
  QUICK_WINS: 4,
  MAJOR_PROJECTS: 3,
  FILL_INS: 3,
  TUNDA_HINDARI: 0,
  total: 10,
};

let statsMatch = true;
for (const key of Object.keys(expectedStats)) {
  if (stats[key] !== expectedStats[key]) {
    console.error(`FAIL: Stat ${key} expected ${expectedStats[key]}, got ${stats[key]}`);
    statsMatch = false;
  }
}

if (statsMatch) {
  console.log('✓ Quick Wins: 4 (Lime)');
  console.log('✓ Major Projects: 3 (Blue)');
  console.log('✓ Fill-Ins: 3 (Yellow)');
  console.log('✓ Tunda / Hindari: 0 (Red)');
  console.log('✓ Total ideas: 10');
}

// 3. Checking Ranking Logic
console.log('\n3. Checking Ranking & Stable Sorting Logic:');
const ranked = getRankedIdeas(INITIAL_IDEAS, 'desc');
console.log('Ranked order:');
ranked.forEach((item, index) => {
  console.log(`Rank #${index + 1}: ID #${item.id} (Skor: ${item.totalScore}) - ${item.name.slice(0, 45)}`);
});

// Check tie-breaking: #1, #2, #3 all score 10; they must stay in #1, #2, #3 order
if (ranked[0].id !== 1 || ranked[1].id !== 2 || ranked[2].id !== 3 || ranked[3].id !== 6) {
  console.error('FAIL: Ranking tie-breaking order mismatch!');
  process.exit(1);
} else {
  console.log('✓ Stable tie-breaking: Idea #1, #2, #3 correctly preserve original order at top ranks!');
}

// 4. Testing Edge Cases & Dynamic Calculations
console.log('\n4. Testing Dynamic CRUD & Calculation Boundary:');
// Test adding an idea to Tunda/Hindari
const tundaIdea = enrichIdea({ id: 11, name: 'Test Ide Baru Rendah', feasibility: 2, impact: 2 });
if (tundaIdea.totalScore !== 4 || tundaIdea.quadrantKey !== 'TUNDA_HINDARI') {
  console.error('FAIL on Tunda/Hindari test:', tundaIdea);
  process.exit(1);
}
console.log('✓ Tunda/Hindari test (F:2, I:2) -> Total 4, Kuadran: Tunda / Hindari (PASS)');

// Test boundary at 4 (Tinggi) vs 3 (Rendah)
const boundary1 = enrichIdea({ id: 12, name: 'Boundary 1', feasibility: 4, impact: 3 });
if (boundary1.quadrantKey !== 'FILL_INS') {
  console.error('FAIL on boundary F:4, I:3');
  process.exit(1);
}
console.log('✓ Boundary F:4, I:3 -> FILL_INS (PASS)');

const boundary2 = enrichIdea({ id: 13, name: 'Boundary 2', feasibility: 3, impact: 4 });
if (boundary2.quadrantKey !== 'MAJOR_PROJECTS') {
  console.error('FAIL on boundary F:3, I:4');
  process.exit(1);
}
console.log('✓ Boundary F:3, I:4 -> MAJOR_PROJECTS (PASS)');

console.log('\n=== ALL 4 VERIFICATION SUITES PASSED PERFECTLY! ===');
