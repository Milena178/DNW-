import { randomInt } from 'crypto';

type DiceRollOptionsType = {
  amount?: number;
  advantage?: true;
  disadvantage?: true;
};

export const rollD6 = (opts: DiceRollOptionsType): number[] => {
  return rollDice(() => randomInt(1, 7), opts);
};

export const rollD20 = (opts: DiceRollOptionsType): number[] => {
  return rollDice(() => randomInt(1, 21), opts);
};

export const rollD100 = (opts: DiceRollOptionsType): number[] => {
  return rollDice(() => randomInt(1, 101), opts);
};

const rollDice = (roll: () => number, opts: DiceRollOptionsType): number[] => {
  const { advantage, disadvantage } = opts;
  if (advantage || disadvantage) {
    const diceOne = roll();
    const diceTwo = roll();

    if (advantage) diceOne > diceTwo ? [diceOne] : [diceTwo];

    return diceOne > diceTwo ? [diceTwo] : [diceOne];
  }

  const amount = opts.amount ?? 1;
  const diceThrows: number[] = [];

  for (let i = 0; i < amount; i++) {
    diceThrows.push(roll());
  }

  return diceThrows;
};
