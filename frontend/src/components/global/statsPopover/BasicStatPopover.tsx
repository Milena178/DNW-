import {
  Text,
  ActionIcon,
  Group,
  NumberInput,
  Popover,
  Progress,
  Stack,
} from '@mantine/core';
import { MinusCircleIcon, PlusCircleIcon } from '@phosphor-icons/react';
import styles from './BasicStatPopover.module.css';
import { useState } from 'react';

type BasicStatPopoverProps = {
  label: string;
  totalValue?: number;
  initialValue: number;
};

export const BasicStatPopover = ({
  initialValue,
  totalValue,
  label,
}: BasicStatPopoverProps) => {
  const [value, setValue] = useState<number>(initialValue);
  const [selectedNumber, setSelectedNumber] = useState(0);

  return (
    <Popover
      position='top'
      withArrow
    >
      <Popover.Target>
        <Stack className={styles['basic-stat-target']}>
          <Text className={styles['stat-label']}>{label}</Text>
          <Group className={styles['basic-stat']}>
            {totalValue && (
              <Progress
                className={styles['stat-progress']}
                value={(value / totalValue) * 100}
              />
            )}
            <Text className={styles['stat-score']}>
              {totalValue ? `${value}/${totalValue}` : `${value}`}
            </Text>
          </Group>
        </Stack>
      </Popover.Target>

      <Popover.Dropdown>
        <Group>
          <NumberInput
            allowNegative={false}
            allowLeadingZeros={false}
            min={0}
            value={selectedNumber}
            onChange={e => {
              const val = e.valueOf();
              setSelectedNumber(typeof val === 'string' ? 0 : val);
            }}
          />

          <ActionIcon
            variant='subtle'
            color='green'
            onClick={() => {
              setValue(prev => prev + selectedNumber);
            }}
          >
            <PlusCircleIcon size='32px' />
          </ActionIcon>

          <ActionIcon
            variant='subtle'
            color='red'
            onClick={() => {
              setValue(prev => prev - selectedNumber);
            }}
          >
            <MinusCircleIcon size='32px' />
          </ActionIcon>
        </Group>
      </Popover.Dropdown>
    </Popover>
  );
};
