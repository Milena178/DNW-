import { RaceEnumType } from '../db/schema/enums';

// Age conversion table: maps human ages to each race's equivalent age
const AGE_CONVERSION_TABLE: Record<string, number[]> = {
  Gnome: [1, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10],
  Goblin: [1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  Orkgoblins: [
    1, 1, 2, 3, 4, 6, 8, 10, 12, 13, 14, 16, 18, 19, 20, 22, 24, 25, 26, 28, 30,
  ],
  Feen: [1, 1, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40],
  Halblinge: [
    1, 1, 5, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60,
  ],
  Orks: [1, 5, 9, 13, 18, 22, 27, 30, 35, 40, 45, 50, 54, 59, 63, 68, 72, 77, 81, 86, 90],
  Wertiere: [
    1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100,
  ],
  Halborks: [
    1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100,
  ],
  Menschen: [
    1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100,
  ],
  Tieflinge: [
    1, 5, 10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170,
    180,
  ],
  Halbelfen: [
    1, 5, 10, 15, 20, 35, 50, 65, 80, 95, 110, 125, 140, 155, 170, 185, 200, 215, 230,
    245, 260,
  ],
  Drachengeborene: [
    1, 5, 10, 15, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300,
    320, 340,
  ],
  Hochelfen: [
    1, 5, 10, 15, 20, 45, 70, 95, 120, 145, 170, 195, 220, 245, 270, 295, 320, 345, 370,
    395, 420,
  ],
  Dunkelelfen: [
    1, 5, 10, 15, 20, 45, 70, 95, 120, 145, 170, 195, 220, 245, 270, 295, 320, 345, 370,
    395, 420,
  ],
  Waldelfen: [
    1, 5, 10, 15, 20, 45, 70, 95, 120, 145, 170, 195, 220, 245, 270, 295, 320, 345, 370,
    395, 420,
  ],
  Zwerge: [
    1, 5, 10, 15, 20, 45, 70, 95, 120, 145, 170, 195, 220, 245, 270, 295, 320, 345, 370,
    395, 420,
  ],
  Eulerichs: [
    1, 5, 10, 15, 20, 55, 90, 125, 160, 195, 230, 265, 300, 335, 370, 405, 440, 475, 510,
    545, 580,
  ],
  Engel: [
    1, 5, 10, 15, 20, 65, 110, 155, 200, 245, 290, 335, 380, 425, 470, 515, 560, 605, 650,
    695, 740,
  ],
  Teufel: [
    1, 5, 10, 15, 20, 65, 110, 155, 200, 245, 290, 335, 380, 425, 470, 515, 560, 605, 650,
    695, 740,
  ],
  Dryaden: [
    1, 5, 10, 15, 20, 80, 140, 200, 260, 320, 380, 440, 500, 560, 620, 680, 740, 800, 860,
    920, 980,
  ],
};

// Human age columns from the table
const HUMAN_AGE_COLUMNS = [
  1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100,
];

export function getRelativeAge(race: RaceEnumType, age: number): number | null {
  const raceAges = AGE_CONVERSION_TABLE[race];

  if (!raceAges) {
    return null; // Race not found
  }

  // If the age is less than or equal to the first entry, return the first human age
  if (age <= raceAges[0]) {
    return HUMAN_AGE_COLUMNS[0];
  }

  // Find the matching or closest age in the race's progression
  for (let i = 0; i < raceAges.length; i++) {
    if (raceAges[i] === age) {
      // Exact match found
      return HUMAN_AGE_COLUMNS[i];
    }

    if (i < raceAges.length - 1 && raceAges[i] < age && raceAges[i + 1] > age) {
      // Age is between two values, interpolate
      const age1 = raceAges[i];
      const age2 = raceAges[i + 1];
      const humanAge1 = HUMAN_AGE_COLUMNS[i];
      const humanAge2 = HUMAN_AGE_COLUMNS[i + 1];

      // Linear interpolation
      const interpolatedAge =
        humanAge1 + ((age - age1) / (age2 - age1)) * (humanAge2 - humanAge1);
      return Math.round(interpolatedAge);
    }
  }

  // If age is greater than all values, return the last human age
  return HUMAN_AGE_COLUMNS[HUMAN_AGE_COLUMNS.length - 1];
}

export const getAgeStrength = (relativeAge: number | null) => {
  if (relativeAge === null) return 1;
  return relativeAge >= 14 && relativeAge <= 70 ? 2 : 1;
};
