import {
  Text,
  Card,
  Container,
  Divider,
  Image,
  Tooltip,
  Progress,
  Tabs,
  Popover,
  Group,
  NumberInput,
  ActionIcon,
  Stack,
} from '@mantine/core';
import styles from './GeneralOverviewTab.module.css';
import hero from '../../../assets/hero-fallback.jpg';
import {
  MinusCircleIcon,
  PlusCircleIcon,
  ShieldChevronIcon,
  StarIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react';
import { CharacterAbilitiesTable, type AbilitiesType } from '../CharacterAttributesTable';
import { GeneralTabTemp } from './GeneralTabTemp';
import { InventoryTabTemp } from './InventoryTabTemp';
import { CraftTabTemp } from './CraftTabTemp';
import { useState } from 'react';
import type { CharacterWithBasicStatsType } from '../../../api/character';

type GeneralOverviewTabProps = {
  character: CharacterWithBasicStatsType;
  abilities: AbilitiesType;
};

export const GeneralOverviewTab = ({ character, abilities }: GeneralOverviewTabProps) => {
  if (character == null) return null;
  const { basicStats } = character;

  return (
    <section className={styles['overview-wrapper']}>
      <div className={styles['left-panel']}>
        <Container
          className={styles['image-wrapper']}
          p='md'
        >
          <Image
            src={hero}
            alt={character.name}
            fit='contain'
          />

          <div className={styles['floating-stats']}>
            <Tooltip label='CharakterLevel 6'>
              <Card
                className={styles['floating-card']}
                shadow='xl'
              >
                <StarIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  {character.level}
                </Text>
              </Card>
            </Tooltip>

            <Tooltip
              label={`Sozialer Status ${basicStats.socialStatusRank} (${basicStats.socialStatusPoints})`}
            >
              <Card
                className={styles['floating-card']}
                shadow='xl'
              >
                <UsersThreeIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  {basicStats.socialStatusPoints}
                </Text>
              </Card>
            </Tooltip>

            <Tooltip label='Abenteurerrang A'>
              <Card
                className={styles['floating-card']}
                shadow='xl'
              >
                <ShieldChevronIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  {character.adventureRank ?? '-'}
                </Text>
              </Card>
            </Tooltip>
          </div>
        </Container>

        <Card className={styles['basic-stats-card']}>
          <BasicStatPopover
            label='Leben'
            totalValue={basicStats.healthTotal}
            initialValue={basicStats.healthCurrently}
          />
          <BasicStatPopover
            label='Mana'
            totalValue={basicStats.manaTotal}
            initialValue={basicStats.manaCurrently}
          />
          <BasicStatPopover
            label='Fokus'
            totalValue={basicStats.focusTotal}
            initialValue={basicStats.focusCurrently}
          />
          <BasicStatPopover
            label='Zorn'
            totalValue={basicStats.angerTotal}
            initialValue={basicStats.angerCurrently}
          />
        </Card>
      </div>

      <Divider
        mx='xl'
        size='sm'
        h='100%'
        orientation='vertical'
      />

      <div className={styles['right-panel']}>
        <Tabs
          defaultValue='general'
          className={styles['stats-tabs']}
        >
          <Tabs.List className={styles['stats-tabs-list']}>
            <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
            <Tabs.Tab value='abilities'>Fähigkeiten</Tabs.Tab>
            <Tabs.Tab value='talents'>Talente</Tabs.Tab>
            <Tabs.Tab value='inventory'>Inventar</Tabs.Tab>
            <Tabs.Tab value='craft'>Deine Handwerke</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value='general'>
            <GeneralTabTemp character={character} />
          </Tabs.Panel>
          <Tabs.Panel
            className={styles['character-abilities-panel']}
            value='abilities'
          >
            <CharacterAbilitiesTable
              data={abilities}
              showSearchbar
            />
          </Tabs.Panel>
          <Tabs.Panel value='talents'>EMPTY</Tabs.Panel>
          <Tabs.Panel value='inventory'>
            <InventoryTabTemp />
          </Tabs.Panel>
          <Tabs.Panel value='craft'>
            <CraftTabTemp />
          </Tabs.Panel>
        </Tabs>
      </div>
    </section>
  );
};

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
