import { useMemo, useState } from 'react';
import type { RarityEnumType } from '@shared/index';

export type MagicFilter = 'all' | 'magic' | 'non-magic';

interface FilterableEntity {
  rarity: RarityEnumType;
  isMagic: boolean;
}

export function useRarityMagicFilter<T extends FilterableEntity>(items: T[] | undefined) {
  const [selectedRarities, setSelectedRarities] = useState<RarityEnumType[]>([]);
  const [magicFilter, setMagicFilter] = useState<MagicFilter>('all');

  const filtered = useMemo(() => {
    if (!items) return [];

    return items.filter(item => {
      const matchesRarity =
        selectedRarities.length === 0 || selectedRarities.includes(item.rarity);
      const matchesMagic =
        magicFilter === 'all' ||
        (magicFilter === 'magic' && item.isMagic) ||
        (magicFilter === 'non-magic' && !item.isMagic);

      return matchesRarity && matchesMagic;
    });
  }, [items, selectedRarities, magicFilter]);

  const activeFilterCount = selectedRarities.length + (magicFilter !== 'all' ? 1 : 0);

  const reset = () => {
    setSelectedRarities([]);
    setMagicFilter('all');
  };

  return {
    filtered,
    selectedRarities,
    setSelectedRarities,
    magicFilter,
    setMagicFilter,
    activeFilterCount,
    reset,
  };
}
