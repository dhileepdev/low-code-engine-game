import { PuzzleLevel } from '../types/puzzle';

export interface LevelStats {
  totalCells: number;
  walkableCells: number;
  entityCount: number;
  entityDensityPercent: number;
  complexityScore: number; // 0 to 100
  complexityRating: 'Simple' | 'Moderate' | 'Complex' | 'Mastermind';
  mechanicsBreakdown: {
    lasers: number;
    mirrors: number;
    plates: number;
    doors: number;
    cubes: number;
    gems: number;
    rules: number;
    hazards: number;
  };
}

export function calculateLevelStats(level: PuzzleLevel): LevelStats {
  const totalCells = level.width * level.height;
  let walkableCells = 0;
  let hazards = 0;

  for (let z = 0; z < level.height; z++) {
    for (let x = 0; x < level.width; x++) {
      const f = level.floors[z]?.[x] || 'stone';
      if (f !== 'void' && f !== 'lava') {
        walkableCells++;
      }
      if (f === 'lava') {
        hazards++;
      }
    }
  }

  const entityCount = level.entities.length;
  const entityDensityPercent = Math.round((entityCount / Math.max(1, totalCells)) * 100);

  // Breakdown of entities
  let lasers = 0;
  let mirrors = 0;
  let plates = 0;
  let doors = 0;
  let cubes = 0;
  let gems = 0;

  level.entities.forEach((ent) => {
    if (ent.type === 'laser_emitter') lasers++;
    else if (ent.type === 'mirror') mirrors++;
    else if (ent.type === 'pressure_plate' || ent.type === 'laser_target') plates++;
    else if (ent.type === 'door' || ent.type === 'forcefield') doors++;
    else if (ent.type === 'push_cube') cubes++;
    else if (ent.type === 'gem' || ent.type === 'key') gems++;
  });

  const rules = level.rules ? level.rules.length : 0;

  // Path Complexity Formula:
  // Weighted sum of mirrors (5pts), lasers (8pts), doors/forcefields (6pts), pressure plates (5pts), push cubes (4pts), low-code rules (10pts), hazards (3pts)
  const rawComplexity =
    mirrors * 6 +
    lasers * 8 +
    doors * 7 +
    plates * 5 +
    cubes * 5 +
    rules * 10 +
    hazards * 3;

  // Normalize complexity score out of 100
  const complexityScore = Math.min(100, Math.round((rawComplexity / 40) * 100));

  let complexityRating: 'Simple' | 'Moderate' | 'Complex' | 'Mastermind' = 'Simple';
  if (complexityScore >= 75) {
    complexityRating = 'Mastermind';
  } else if (complexityScore >= 50) {
    complexityRating = 'Complex';
  } else if (complexityScore >= 25) {
    complexityRating = 'Moderate';
  }

  return {
    totalCells,
    walkableCells,
    entityCount,
    entityDensityPercent,
    complexityScore,
    complexityRating,
    mechanicsBreakdown: {
      lasers,
      mirrors,
      plates,
      doors,
      cubes,
      gems,
      rules,
      hazards,
    },
  };
}
