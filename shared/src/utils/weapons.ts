import { RarityEnumType } from '../db/schema/enums';
import { MaterialSelectType } from '../db/schema/materials';
import { WeaponsSelectType } from '../db/schema/weapons';
import { Money, parseMoney } from './money';

const mapRarityToPointsAndDices = (
  rarityType: RarityEnumType
): { points: number; dice: number } => {
  switch (rarityType) {
    case 'common':
      return { points: 525, dice: 6 };
    case 'uncommon':
      return { points: 835, dice: 6 };
    case 'rare':
      return { points: 1101, dice: 8 };
    case 'scant':
      return { points: 1445, dice: 10 };
    case 'exquisite':
      return { points: 1912, dice: 20 };
    case 'extremely rare':
      return { points: 2493, dice: 20 };
    case 'sublime':
      return { points: 4272, dice: 50 };
    case 'epic':
      return { points: 7933, dice: 100 };
    case 'legendary':
      return { points: 14125, dice: 200 };
    case 'mythical':
      return { points: 33895, dice: 500 };
    default:
      throw Error('Used invalid Rarity type: ' + rarityType);
  }
};

export const calculateDamageForWeapon = (
  material: MaterialSelectType,
  weapon: WeaponsSelectType
) => {
  const { rarity, weaponStrengthmelee, weaponStrengthRange } = material;
  const { weaponType, hitModifier } = weapon;
  const hitModifierValue = Number(hitModifier);

  const { dice, points } = mapRarityToPointsAndDices(rarity);

  if (weaponType === 'meele') {
    if (weaponStrengthmelee == null)
      throw Error('Invalid weapon strength for meele weapon');

    const weaponStrengthMeleeValue = Number(weaponStrengthmelee);

    const baseValue =
      Math.round(points / (hitModifierValue / weaponStrengthMeleeValue)) / 2;
    const dicePart = `${Math.round(baseValue / (dice / 2) + 0.5)}d${dice}`;
    const modifierPart = Math.ceil(baseValue / 2);

    return `${dicePart} + ${modifierPart}`;
  }

  if (weaponStrengthRange == null || Number(weaponStrengthRange) <= 0) {
    throw Error('Invalid weapon strength for ranged weapon');
  }

  return `${hitModifierValue * Number(weaponStrengthRange)}`;
};

export const calculatePrice = (materialPrice: string, weapon: WeaponsSelectType) => {
  const { craftingModifier, amountMaterial } = weapon;
  const materialPriceInBronze = parseMoney(materialPrice);
  const craftingModifierValue = Number(craftingModifier);

  const finalPrice = Math.round(
    materialPriceInBronze * amountMaterial * craftingModifierValue
  );

  return new Money(finalPrice).display().formatted;
};

export const calculateAverageDamage = (damage: string) => {
  const flatAddOn = Number(damage.split(' + ')[1]);
  const diceAndAmount = damage.split(' + ')[0];

  const amount = Number(diceAndAmount.split('d')[0]);
  const dice = Number(diceAndAmount.split('d')[1]);

  return `${amount * ((1 + dice) / 2) + flatAddOn}`;
};
