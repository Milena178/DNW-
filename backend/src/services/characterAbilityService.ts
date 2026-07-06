import {
  AbilitiesType,
  AbilityTypeEnumType,
  CharacterAbilitiesSelectType,
} from '@shared/index';

type CharacterAbilityType = CharacterAbilitiesSelectType & {
  abilityName: string;
  abilityType: AbilityTypeEnumType;
  parentAbility: string | null;
};

export const createAbilityDataForTables = (abilities: CharacterAbilityType[]) => {
  const responseData: AbilitiesType = [];

  const mainAbilities = abilities.filter(ability => ability.abilityType === 'main');
  for (const mainAbility of mainAbilities) {
    // for now we display only standard abilities
    const allSubAbilities: AbilitiesType = abilities
      .filter(
        sub =>
          sub.abilityType === 'standard' && sub.parentAbility === mainAbility.abilityName
      )
      .map(sub => ({
        id: sub.id,
        name: sub.abilityName,
        stats: {
          start: mainAbility.totalValue,
          increase: sub.increment,
          temporary: sub.temporaryModifier,
        },
      }));

    responseData.push({
      id: mainAbility.id,
      name: mainAbility.abilityName,
      stats: {
        start: mainAbility.initialValue,
        increase: mainAbility.increment,
        temporary: mainAbility.temporaryModifier,
      },
      subAbilities: allSubAbilities,
    });
  }

  return responseData;
};
