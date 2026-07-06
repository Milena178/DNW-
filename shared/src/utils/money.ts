/**
 * Base currency: Bronze (B)
 * 1 000 B = 1 Silver (S)
 * 1 000 000 B = 1 Gold (G)
 * 1 000 000 000 B = 1 Platin (P)
 */

export type MoneyBreakdown = {
  platin: number;
  gold: number;
  silver: number;
  bronze: number;
};

export type MoneyDisplay = {
  formatted: string;
  breakdown: MoneyBreakdown;
};

const BRONZE_PER_SILVER = 1_000;
const BRONZE_PER_GOLD = 1_000_000;
const BRONZE_PER_PLATIN = 1_000_000_000;

export const formatMoney = (bronze: number): MoneyDisplay => {
  if (!Number.isInteger(bronze) || bronze < 0) {
    throw new Error('Der Wert muss ein positiver Integer sein!');
  }

  let remaining = bronze;

  const platin = Math.floor(remaining / BRONZE_PER_PLATIN);
  remaining %= BRONZE_PER_PLATIN;

  const gold = Math.floor(remaining / BRONZE_PER_GOLD);
  remaining %= BRONZE_PER_GOLD;

  const silver = Math.floor(remaining / BRONZE_PER_SILVER);
  const bronzeRemainder = remaining % BRONZE_PER_SILVER;

  const breakdown: MoneyBreakdown = {
    platin,
    gold,
    silver,
    bronze: bronzeRemainder,
  };

  const formatted = formatMoneyString(breakdown);

  return {
    formatted,
    breakdown,
  };
};

export const formatMoneyString = (breakdown: MoneyBreakdown): string => {
  const parts: string[] = [];

  if (breakdown.platin > 0) parts.push(`${breakdown.platin} P`);
  if (breakdown.gold > 0) parts.push(`${breakdown.gold} G`);
  if (breakdown.silver > 0) parts.push(`${breakdown.silver} S`);
  if (breakdown.bronze > 0) parts.push(`${breakdown.bronze} B`);

  return parts.length > 0 ? parts.join(' ') : '0 B';
};

export const parseMoney = (input: string): number => {
  const normalized = input.trim().toUpperCase();

  if (normalized === '0 B' || normalized === '') {
    return 0;
  }

  let total = 0;

  const patterns = [
    { suffix: 'P', multiplier: BRONZE_PER_PLATIN },
    { suffix: 'G', multiplier: BRONZE_PER_GOLD },
    { suffix: 'S', multiplier: BRONZE_PER_SILVER },
    { suffix: 'B', multiplier: 1 },
  ];

  for (const { suffix, multiplier } of patterns) {
    const regex = new RegExp(`(\\d+)\\s*${suffix}`, 'g');
    let match;

    while ((match = regex.exec(normalized)) !== null) {
      total += parseInt(match[1], 10) * multiplier;
    }
  }

  if (total === 0) {
    throw new Error(
      `Invalid money format: "${input}".Benutze einen Input wie "1 P 5 G 20 S 100 B"`
    );
  }

  return total;
};

export const addMoney = (...amounts: number[]): number => {
  const sum = amounts.reduce((acc, amount) => {
    if (!Number.isInteger(amount) || amount < 0) {
      throw new Error('Alle Werte müssen positive Integer sein!');
    }
    return acc + amount;
  }, 0);

  return sum;
};

export const subtractMoney = (from: number, ...amounts: number[]): number => {
  if (!Number.isInteger(from) || from < 0) {
    throw new Error('Der Startwert muss ein positiver Integer sein!');
  }

  const total = amounts.reduce((acc, amount) => {
    if (!Number.isInteger(amount) || amount < 0) {
      throw new Error('Alle anderen Werte müssen positive Integer sein!');
    }
    return acc + amount;
  }, 0);

  const result = from - total;

  if (result < 0) {
    throw new Error(
      `Insufficient funds: Du hast ${from} B und versuchst ${total} B abzusziehen!`
    );
  }

  return result;
};
export class Money {
  private bronze: number;

  constructor(bronze: number) {
    if (!Number.isInteger(bronze) || bronze < 0) {
      throw new Error('Money muss ein positiver Integer sein!');
    }
    this.bronze = bronze;
  }

  static fromString(input: string): Money {
    return new Money(parseMoney(input));
  }

  toNumber(): number {
    return this.bronze;
  }

  display(): MoneyDisplay {
    return formatMoney(this.bronze);
  }

  toString(): string {
    return this.display().formatted;
  }

  add(amount: number | Money): Money {
    const toAdd = amount instanceof Money ? amount.bronze : amount;

    return new Money(addMoney(this.bronze, toAdd));
  }

  subtract(amount: number | Money): Money {
    const toSubtract = amount instanceof Money ? amount.bronze : amount;

    return new Money(subtractMoney(this.bronze, toSubtract));
  }

  isGreaterThan(other: Money | number): boolean {
    const otherBronze = other instanceof Money ? other.bronze : other;

    return this.bronze > otherBronze;
  }

  isLessThan(other: Money | number): boolean {
    const otherBronze = other instanceof Money ? other.bronze : other;

    return this.bronze < otherBronze;
  }

  isEqual(other: Money | number): boolean {
    const otherBronze = other instanceof Money ? other.bronze : other;

    return this.bronze === otherBronze;
  }
}
