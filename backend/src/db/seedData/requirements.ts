import {
  AbilityConditionTypeEnumType,
  AbilityRequirementsSelectType,
} from '@shared/index';

export const requirements = [
  {
    conditionType: 'level' as AbilityConditionTypeEnumType,
    minLevel: 5,
    requiredTalent: null,
    requiredAbility: null,
    requiredScore: null,
  },
  {
    conditionType: 'talent' as AbilityConditionTypeEnumType,
    minLevel: null,
    requiredTalent: 'Meditation (Mana)',
    requiredAbility: null,
    requiredScore: null,
  },
  {
    conditionType: 'abilityScore' as AbilityConditionTypeEnumType,
    minLevel: null,
    requiredTalent: null,
    requiredAbility: 'Verführen',
    requiredScore: 90,
  },
] as AbilityRequirementsSelectType[];
