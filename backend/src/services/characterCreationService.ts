import {
  CharacterInsertType,
  CreateCharacterRequestType,
  GeneralDataValidationRequest,
  GeneralDataValidationResponse,
  getAgeStrength,
  getRelativeAge,
  InitialRaceStatsSelectType,
  CharacterAbilitiesInsertType,
  calculateSocialStatusPoints,
  getRankFromSocialStatusPoints,
  calculateHealthTotal,
  calculateJumpHeight,
  calculateMovement,
  calculateManaTotal,
  calculateFocusTotal,
  calculateAngerTotal,
} from '@shared/index';
import { CharacterBasicStatsInsertType } from '@shared/db/schema/characterBasicStats';
import { getAbilityByName } from '../db/queries/abilityQueries';

const HEIGHT_RANGE_VALUE = 20;

export const isGeneralCharacterDataValid = (
  data: GeneralDataValidationRequest,
  stats: InitialRaceStatsSelectType
): GeneralDataValidationResponse => {
  if (!stats.isPlayable) {
    return { valid: false, message: 'Diese Rasse ist nicht spielbar.' };
  }

  if (data.height < stats.height - HEIGHT_RANGE_VALUE) {
    return {
      valid: false,
      message: `Dein Charakter ist zu klein, die Größe muss min. ${stats.height - HEIGHT_RANGE_VALUE} cm sein`,
    };
  }

  if (data.height > stats.height + HEIGHT_RANGE_VALUE) {
    return {
      valid: false,
      message: `Dein Charakter ist zu groß, die Größe darf max. ${stats.height + HEIGHT_RANGE_VALUE} cm sein`,
    };
  }

  if (stats.hasMaxAge && data.age > stats.maxAge!) {
    return {
      valid: false,
      message: `Dein Charakter ist zu alt, das Alter darf max. ${stats.maxAge} Jahre sein`,
    };
  }

  if (data.languages.length === 0) {
    return {
      valid: false,
      message: 'Wähle mindestens eine Sprache aus.',
    };
  }

  return { valid: true };
};

export const createCharacterForInsert = (
  generalData: CreateCharacterRequestType['generalData'],
  userId: string
) => {
  const calculatedRelativeAge = getRelativeAge(generalData.race, generalData.age);
  const calculatedAgeStrength = getAgeStrength(calculatedRelativeAge);

  const characterData: CharacterInsertType = {
    name: generalData.name,
    level: 1,
    adventureRank: null,
    userId: userId,
    sex: generalData.sex,
    age: generalData.age,
    relativeAge: calculatedRelativeAge,
    height: generalData.height,
    maritalStatus: generalData.maritalStatus || null,
    religion: generalData.religion,
    birthDate: generalData.birthDate || null,
    ageStrength: calculatedAgeStrength,
    occupation: generalData.occupation,
    race: generalData.race,
  };

  return { calculatedRelativeAge, calculatedAgeStrength, characterData } as const;
};

export const prepareCharacterAbilitiesData = async (
  characterId: number,
  assignments: CreateCharacterRequestType['assignments'],
  mainAbilityExtraPoints: CreateCharacterRequestType['mainAbilityExtraPoints'],
  subAbilityExtraPoints: CreateCharacterRequestType['subAbilityExtraPoints']
) => {
  const characterAbilitiesData: CharacterAbilitiesInsertType[] = [];
  const mainAbilitiesForCalcData: Record<string, number> = {
    willpower: 0,
    agility: 0,
    strength: 0,
    resistance: 0,
    initiative: 0,
  };

  const mainAbilitiesForCalc = [
    'willpower',
    'agility',
    'strength',
    'resistance',
    'initiative',
  ];

  const processAbility = async (
    name: string,
    stats: (typeof assignments)[number]['stats']
  ) => {
    const ability = await getAbilityByName(name);
    if (!ability) return;

    const { start, increase, temporary } = stats;
    const increment = mainAbilityExtraPoints[name] || subAbilityExtraPoints[name] || 0;
    const totalIncrement = (increase ?? 0) + increment;
    const totalValue = start + totalIncrement + (temporary ?? 0);

    characterAbilitiesData.push({
      characterId,
      abilityId: ability.id,
      initialValue: start,
      increment: totalIncrement,
      temporaryModifier: temporary ?? 0,
      totalValue,
    });

    if (mainAbilitiesForCalc.includes(name)) {
      mainAbilitiesForCalcData[name] = totalValue - (temporary ?? 0);
    }

    return totalValue;
  };

  for (const assignment of assignments) {
    await processAbility(assignment.name, assignment.stats);

    for (const sub of assignment.subAbilities ?? []) {
      await processAbility(sub.name, sub.stats);
    }
  }

  return { characterAbilitiesData, mainAbilitiesForCalcData };
};

export const calculateCharacterBasicStats = (
  characterId: number,
  mainAbilitiesData: Record<string, number>,
  calculatedAgeStrength: number,
  initialStats: {
    socialStatus: number;
    movement: number;
    destinyPoints: number;
    toughnessPoints: number;
  }
): CharacterBasicStatsInsertType => {
  const { willpower, agility, strength, resistance, initiative } = mainAbilitiesData;

  const calculatedMovement = Math.round(
    calculateMovement(initialStats.movement, calculatedAgeStrength, 1)
  );
  const calculatedJumpHeight = Math.round(calculateJumpHeight(initiative));
  const calculatedJumpWidth = Math.round(calculateJumpHeight(calculatedMovement));
  const calculatedThrowingDistance = Math.round(calculateJumpHeight(initiative));
  const calculatedInitiativeBonus = Math.round(calculateJumpHeight(initiative));

  const calculatedHealthTotal = Math.round(
    calculateHealthTotal(resistance, strength, agility, willpower, 1, null)
  );
  const calculatedManaTotal = Math.round(calculateManaTotal(willpower, 1, null));
  const calculatedFocusTotal = Math.round(calculateFocusTotal(agility, 1, null));
  const calculatedAngerTotal = Math.round(calculateAngerTotal(strength, 1, null));

  const socialStatusPoints = calculateSocialStatusPoints(initialStats.socialStatus, 'F');

  return {
    characterId,
    toughnessPoints: initialStats.toughnessPoints,
    destinyPoints: initialStats.destinyPoints,
    socialStatusPoints,
    socialStatusRank: getRankFromSocialStatusPoints(socialStatusPoints),
    movement: calculatedMovement,
    jumpHeight: calculatedJumpHeight,
    jumpWidth: calculatedJumpWidth,
    throwingDistance: calculatedThrowingDistance,
    initiativeBonus: calculatedInitiativeBonus,
    healthTotal: calculatedHealthTotal,
    healthCurrently: calculatedHealthTotal,
    healthTemp: null,
    manaTotal: calculatedManaTotal,
    manaCurrently: calculatedManaTotal,
    manaTemp: null,
    focusTotal: calculatedFocusTotal,
    focusCurrently: calculatedFocusTotal,
    focusTemp: null,
    angerTotal: calculatedAngerTotal,
    angerCurrently: calculatedAngerTotal,
    angerTemp: null,
  };
};
