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
import { QueryClient, useMutation } from '@tanstack/react-query';
import { updateBasicStats } from '../../../api/basicStats';
import { useParams } from 'react-router';
import { useSession } from '../../../api/authClient';

type BasicStatPopoverProps = {
  totalValue?: number;
  initialValue?: number;
  characterId?: number;
  label?: string;
  currentValue?: number;
  statType?: 'health' | 'mana' | 'focus' | 'anger';
};

const statLabels = {
  health: 'Leben',
  mana: 'Mana',
  focus: 'Fokus',
  anger: 'Zorn',
} as const;

export const BasicStatPopover = ({
  initialValue,
  totalValue,
  characterId,
  statType,
}: BasicStatPopoverProps) => {
  const [value, setValue] = useState<number>(initialValue!);
  const [selectedNumber, setSelectedNumber] = useState(0);
  const params = useParams();
  const { data: currentUser } = useSession();

  const queryClient = new QueryClient();
  const mutation = useMutation({
    mutationKey: ['update', statType, characterId],
    mutationFn: async (data: { type: 'increment' | 'decrement'; amount: number }) => {
      if (!characterId || !statType) return;

      const response = await updateBasicStats(
        characterId,
        statType,
        data.type,
        data.amount
      );

      if (response) {
        queryClient.invalidateQueries({
          queryKey: ['character', currentUser?.user.name, params.id],
        });
      }
    },
  });

  return (
    <Popover
      position='top'
      withArrow
    >
      <Popover.Target>
        <Stack className={styles['basic-stat-target']}>
          <Text className={styles['stat-label']}>
            {statType ? statLabels[statType] : 'Stat'}
          </Text>
          <Group className={styles['basic-stat']}>
            {totalValue && (
              <Progress
                className={styles['stat-progress']}
                value={Math.min(100, (value / totalValue) * 100)}
              />
            )}
            <Text className={styles['stat-score']}>
              {totalValue ? `${value}/${totalValue}` : `${value}`}
            </Text>
          </Group>
        </Stack>
      </Popover.Target>

      <Popover.Dropdown
        className={styles['popover']}
        hidden={!characterId}
      >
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
          onChange={e => {
            const val = e.valueOf();
            setSelectedNumber(typeof val === 'string' ? 0 : val);
          }}
        />

        <ActionIcon
          variant='subtle'
          color='green'
          disabled={!characterId}
          onClick={() => {
            if (selectedNumber === 0) return;

            setValue(prev => prev + selectedNumber);
            mutation.mutate({ type: 'increment', amount: selectedNumber });
          }}
        >
          <PlusCircleIcon size='32px' />
        </ActionIcon>

        <ActionIcon
          variant='subtle'
          color='red'
          disabled={!characterId}
          onClick={() => {
            if (selectedNumber === 0) return;

            setValue(prev => prev - selectedNumber);
            mutation.mutate({ type: 'decrement', amount: selectedNumber });
          }}
        >
          <MinusCircleIcon size='32px' />
        </ActionIcon>
      </Popover.Dropdown>
    </Popover>
  );
};
