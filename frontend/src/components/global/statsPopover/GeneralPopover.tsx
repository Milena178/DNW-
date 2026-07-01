import { Text, ActionIcon, Group, NumberInput, Popover } from '@mantine/core';
import { MinusCircleIcon, PlusCircleIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import styles from './GeneralPopover.module.css';

type GeneralPopoverProps = {
  currentValue: number;
  // eslint-disable-next-line no-unused-vars
  onChange: (newValue: number) => void;
};

export const GeneralPopover = ({ currentValue, onChange }: GeneralPopoverProps) => {
  const [selectedNumber, setSelectedNumber] = useState(0);

  return (
    <Popover
      position='top'
      withArrow
    >
      <Popover.Target>
        <Text style={{ cursor: 'pointer' }}>{currentValue}</Text>
      </Popover.Target>
      <Popover.Dropdown className={styles['popover']}>
        <Group>
          <NumberInput
            styles={{
              input: {
                backgroundColor: 'var(--mantine-color-gold-4)',
                borderRadius: 0,
                color: 'var(--mantine-color-navy-9)',
              },
            }}
            allowNegative={false}
            allowLeadingZeros={false}
            min={0}
            value={selectedNumber}
            onChange={e => setSelectedNumber(typeof e === 'string' ? 0 : e)}
          />
          <ActionIcon
            variant='subtle'
            color='green'
            onClick={() => onChange(currentValue + selectedNumber)}
          >
            <PlusCircleIcon size='32px' />
          </ActionIcon>
          <ActionIcon
            variant='subtle'
            color='red'
            onClick={() => onChange(currentValue - selectedNumber)}
          >
            <MinusCircleIcon size='32px' />
          </ActionIcon>
        </Group>
      </Popover.Dropdown>
    </Popover>
  );
};
