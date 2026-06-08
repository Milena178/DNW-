export const calculateMovement = (base: number, ageStrength: number, level: number) => {
  return base * (ageStrength / 2) + (level - 1);
};

export const calculateJumpHeight = (initiative: number) => {
  return Math.floor((initiative * 4) / 100);
};

export const calculateJumpWidth = (movement: number) => {
  return Math.floor(movement / 3);
};

export const calculateThrowingDistance = (initiative: number) => {
  return Math.floor(initiative / 10);
};

export const calculateInitiativeBonus = (initiative: number) => {
  return Math.floor(initiative / 10);
};

// (widerstand -tmp)³/400 + (stärke - tmp)²/10 + (gewandtheit - tmp)²/10 + (willenskraft - tmp)²/10
export const calculateHealthTotal = (
  resistance: number,
  strength: number,
  agility: number,
  willpower: number,
  level: number,
  healthTmp: number | null
) => {
  const resistanceCalc = Math.pow(resistance, 3) / 400;
  const strengthCalc = Math.pow(strength, 2) / 10;
  const agilityCalc = Math.pow(agility, 2) / 10;
  const willpowerCalc = Math.pow(willpower, 2) / 10;

  let total = resistanceCalc + strengthCalc + agilityCalc + willpowerCalc;
  switch (level) {
    case 1:
      total -= 368;
      break;
    case 2:
      total -= 248;
      break;
    case 3:
      total -= 200;
      break;
    case 4:
      total -= 148;
      break;
    case 5:
      break;
    case 6:
      total += 130;
      break;
    case 7:
      total += 837;
      break;
    case 8:
      total += 870;
      break;
    case 9:
      total += 1170;
      break;
    case 10:
    default:
      total += 2710;
      break;
  }

  return total < 100 ? 100 + (healthTmp ?? 0) : Math.ceil(total) + (healthTmp ?? 0);
};

export const calculateManaTotal = (
  willpower: number,
  level: number,
  manaTmp: number | null
) => {
  let total = Math.pow(willpower, 2) / 10;
  switch (level) {
    case 1:
      total -= 17;
      break;
    case 2:
      total -= 11;
      break;
    case 3:
      total += 4;
      break;
    case 4:
      total += 17;
      break;
    case 5:
      total += 31;
      break;
    case 6:
      total += 56;
      break;
    case 7:
      total += 100;
      break;
    case 8:
      total += 151;
      break;
    case 9:
      total += 191;
      break;
    case 10:
    default:
      total += 245;
      break;
  }

  return (total <= 0 ? 0 + (manaTmp ?? 0) : Math.ceil(total) + (manaTmp ?? 0)) + 1;
};

export const calculateFocusTotal = (
  agility: number,
  level: number,
  focusTmp: number | null
) => {
  let total = Math.pow(agility, 2) / 10;
  switch (level) {
    case 1:
      total -= 17;
      break;
    case 2:
      total -= 11;
      break;
    case 3:
      total += 4;
      break;
    case 4:
      total += 17;
      break;
    case 5:
      total += 31;
      break;
    case 6:
      total += 56;
      break;
    case 7:
      total += 100;
      break;
    case 8:
      total += 151;
      break;
    case 9:
      total += 191;
      break;
    case 10:
    default:
      total += 245;
      break;
  }

  return total <= 0 ? 0 + (focusTmp ?? 0) : Math.ceil(total) + (focusTmp ?? 0);
};

export const calculateAngerTotal = (
  strength: number,
  level: number,
  angerTmp: number | null
) => {
  let total = Math.pow(strength, 2) / 10;
  switch (level) {
    case 1:
      total -= 17;
      break;
    case 2:
      total -= 11;
      break;
    case 3:
      total += 4;
      break;
    case 4:
      total += 17;
      break;
    case 5:
      total += 31;
      break;
    case 6:
      total += 56;
      break;
    case 7:
      total += 100;
      break;
    case 8:
      total += 151;
      break;
    case 9:
      total += 191;
      break;
    case 10:
    default:
      total += 245;
      break;
  }

  return (total <= 0 ? 0 + (angerTmp ?? 0) : Math.ceil(total) + (angerTmp ?? 0)) + 1;
};

export const getGermanLabel = (statType: 'health' | 'mana' | 'focus' | 'anger') => {
  switch (statType) {
    case 'health':
      return 'Leben';
    case 'mana':
      return 'Mana';
    case 'focus':
      return 'Fokus';
    case 'anger':
      return 'Zorn';
  }
};
