import {
  ActionIcon,
  Button,
  Checkbox,
  Divider,
  Indicator,
  Popover,
  SegmentedControl,
  Stack,
  Text,
  Tooltip,
} from '@mantine/core';
import { FunnelSimple } from '@phosphor-icons/react';
import {
  mapRarityEnumToGerman,
  rarityEnumSchema,
  type RarityEnumType,
} from '@shared/index';
import type { ReactNode } from 'react';
import type { MagicFilter } from '../../hooks/useRarityMagicFilter';
import styles from './RarityMagicFilterPopover.module.css';

const ALL_RARITIES = rarityEnumSchema.options;

interface RarityMagicFilterPopoverProps {
  selectedRarities: RarityEnumType[];
  // eslint-disable-next-line no-unused-vars
  onRaritiesChange: (values: RarityEnumType[]) => void;
  magicFilter: MagicFilter;
  // eslint-disable-next-line no-unused-vars
  onMagicFilterChange: (value: MagicFilter) => void;
  onReset: () => void;
  activeFilterCount: number;
  /** Für zusätzliche Filter*/
  extraFilters?: ReactNode;
}

export function RarityMagicFilterPopover({
  selectedRarities,
  onRaritiesChange,
  magicFilter,
  onMagicFilterChange,
  onReset,
  activeFilterCount,
  extraFilters,
}: RarityMagicFilterPopoverProps) {
  return (
    <Popover
      position='bottom-start'
      shadow='md'
      radius={0}
    >
      <Popover.Target>
        <Indicator
          disabled={activeFilterCount === 0}
          label={activeFilterCount}
          size={16}
          color='gold.6'
        >
          <Tooltip label='Filtern'>
            <ActionIcon
              radius={0}
              className={styles['filter-icon']}
              size='lg'
            >
              <FunnelSimple size={18} />
            </ActionIcon>
          </Tooltip>
        </Indicator>
      </Popover.Target>

      <Popover.Dropdown
        w={240}
        className={styles.dropdown}
      >
        <Stack gap='sm'>
          <div>
            <Text
              size='sm'
              fw={500}
              mb={4}
              className={styles['section-label']}
            >
              Magisch
            </Text>
            <SegmentedControl
              fullWidth
              size='xs'
              radius={0}
              value={magicFilter}
              onChange={value => onMagicFilterChange(value as MagicFilter)}
              classNames={{
                root: styles['segmented-root'],
                control: styles['segmented-control'],
                label: styles['segmented-label'],
                indicator: styles['segmented-indicator'],
              }}
              data={[
                { label: 'Alle', value: 'all' },
                { label: 'Magisch', value: 'magic' },
                { label: 'Nicht magisch', value: 'non-magic' },
              ]}
            />
          </div>

          <Divider className={styles.divider} />

          <div>
            <Text
              size='sm'
              fw={500}
              mb={4}
              className={styles['section-label']}
            >
              Seltenheit
            </Text>
            <Checkbox.Group
              value={selectedRarities}
              onChange={values => onRaritiesChange(values as RarityEnumType[])}
            >
              <Stack gap={6}>
                {ALL_RARITIES.map(rarity => (
                  <Checkbox
                    radius={0}
                    key={rarity}
                    value={rarity}
                    label={mapRarityEnumToGerman(rarity)}
                    classNames={{
                      label: styles['checkbox-label'],
                      input: styles['checkbox-input'],
                      icon: styles['checkbox-icon'],
                    }}
                  />
                ))}
              </Stack>
            </Checkbox.Group>
          </div>

          {extraFilters}

          {activeFilterCount > 0 && (
            <Button
              radius={0}
              variant='subtle'
              size='xs'
              onClick={onReset}
              className={styles['reset-button']}
            >
              Filter zurücksetzen
            </Button>
          )}
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
}
