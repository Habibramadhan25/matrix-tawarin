import { QUADRANTS } from '../data/initialIdeas.js';

/**
 * Validates and clamps scores to 1-5 range
 */
export function clampScore(score) {
  const num = parseInt(score, 10);
  if (isNaN(num)) return 1;
  return Math.min(5, Math.max(1, num));
}

/**
 * Calculates total score (Feasibility + Impact)
 */
export function calculateTotalScore(feasibility, impact) {
  return clampScore(feasibility) + clampScore(impact);
}

/**
 * Classifies a score as 'Tinggi' (4-5) or 'Rendah' (1-3)
 */
export function classifyLevel(score) {
  return clampScore(score) >= 4 ? 'Tinggi' : 'Rendah';
}

/**
 * Determines the quadrant based on Feasibility and Impact
 * - Quick Wins: Feasibility 4-5, Impact 4-5
 * - Major Projects: Feasibility 1-3, Impact 4-5
 * - Fill-Ins: Feasibility 4-5, Impact 1-3
 * - Tunda / Hindari: Feasibility 1-3, Impact 1-3
 */
export function getQuadrantKey(feasibility, impact) {
  const f = clampScore(feasibility);
  const i = clampScore(impact);

  if (f >= 4 && i >= 4) return 'QUICK_WINS';
  if (f <= 3 && i >= 4) return 'MAJOR_PROJECTS';
  if (f >= 4 && i <= 3) return 'FILL_INS';
  return 'TUNDA_HINDARI';
}

export function getQuadrant(feasibility, impact) {
  const key = getQuadrantKey(feasibility, impact);
  return QUADRANTS[key];
}

/**
 * Enriches an idea object with calculated properties:
 * - totalScore
 * - quadrantKey
 * - quadrant (full metadata)
 * - feasibilityLevel ('Tinggi' | 'Rendah')
 * - impactLevel ('Tinggi' | 'Rendah')
 */
export function enrichIdea(idea) {
  const feasibility = clampScore(idea.feasibility);
  const impact = clampScore(idea.impact);
  const totalScore = feasibility + impact;
  const quadrantKey = getQuadrantKey(feasibility, impact);
  const quadrant = QUADRANTS[quadrantKey];

  return {
    ...idea,
    feasibility,
    impact,
    totalScore,
    quadrantKey,
    quadrant,
    feasibilityLevel: classifyLevel(feasibility),
    impactLevel: classifyLevel(impact),
  };
}

/**
 * Calculates dashboard statistics from ideas list
 */
export function calculateStats(ideas) {
  const counts = {
    QUICK_WINS: 0,
    MAJOR_PROJECTS: 0,
    FILL_INS: 0,
    TUNDA_HINDARI: 0,
    total: ideas.length,
  };

  ideas.forEach((idea) => {
    const key = getQuadrantKey(idea.feasibility, idea.impact);
    if (counts[key] !== undefined) {
      counts[key]++;
    }
  });

  return counts;
}

/**
 * Returns ideas sorted by total score descending.
 * If scores are equal, preserves the original id order (stable sort).
 */
export function getRankedIdeas(ideas, sortDirection = 'desc') {
  const enriched = ideas.map((idea) => enrichIdea(idea));

  return enriched.sort((a, b) => {
    if (sortDirection === 'asc') {
      if (a.totalScore !== b.totalScore) {
        return a.totalScore - b.totalScore;
      }
      return a.id - b.id;
    }
    // Default: 'desc'
    if (b.totalScore !== a.totalScore) {
      return b.totalScore - a.totalScore;
    }
    return a.id - b.id;
  });
}
