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
  Title,
} from '@mantine/core';
import styles from './GeneralOverviewTab.module.css';
import hero from '../../../assets/hero-fallback.jpg';
import type { CharacterSelectType } from '@shared/db/schema/characters';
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
import { StyledCard } from '../../global/styledCard/StyledCard';
import { useState } from 'react';
import { TalentsTabTemp } from './TalentsTabTemp';

type GeneralOverviewTabProps = {
  character: CharacterSelectType;
  abilities: AbilitiesType;
};

export const GeneralOverviewTab = ({ character, abilities }: GeneralOverviewTabProps) => {
  if (character == null) return null;

  return (
    <section className={styles['overview-wrapper']}>
      <div className={styles['left-panel']}>
        <Title
          order={2}
          style={{
            fontFamily: 'var(--mantine-font-family-headings)',
            fontSize: '2rem',
            marginBottom: '1rem',
          }}
        >
          {character.name}
        </Title>

        <Container
          className={styles['image-wrapper']}
          p='md'
        >
          <StyledCard>
            <Image
              src={hero}
              alt={character.name}
              fit='contain'
            />
          </StyledCard>

          <div className={styles['floating-stats']}>
            <Tooltip label='CharakterLevel 6'>
              <StyledCard
                variant='simple'
                shadow='xl'
                className={styles['floating-card']}
              >
                <StarIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  6
                </Text>
              </StyledCard>
            </Tooltip>

            <Tooltip label='Sozialer Status Geachteter (505)'>
              <StyledCard
                variant='simple'
                shadow='xl'
                className={styles['floating-card']}
              >
                <UsersThreeIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  505
                </Text>
              </StyledCard>
            </Tooltip>

            <Tooltip label='Abenteurerrang A'>
              <StyledCard
                variant='simple'
                shadow='xl'
                className={styles['floating-card']}
              >
                <ShieldChevronIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  A
                </Text>
              </StyledCard>
            </Tooltip>
          </div>
        </Container>

        <div className={styles['basic-stats-wrapper']}>
          <Card className={styles['basic-stats-card']}>
            <BasicStatPopover
              label='Leben'
              totalValue={2591}
              initialValue={2591}
            />
            <BasicStatPopover
              label='Mana'
              totalValue={201}
              initialValue={142}
            />
            <BasicStatPopover
              label='Fokus'
              totalValue={175}
              initialValue={102}
            />
            <BasicStatPopover
              label='Zorn'
              totalValue={86}
              initialValue={50}
            />
          </Card>
        </div>
      </div>

      <Divider
        mx='xl'
        size='sm'
        h='100%'
        orientation='vertical'
        color='var(--mantine-color-navy-9)'
      />

      <div className={styles['right-panel']}>
        <Tabs
          defaultValue='abilities'
          className={styles['stats-tabs']}
        >
          <Tabs.List className={styles['stats-tabs-list']}>
            <Tabs.Tab value='abilities'>Fähigkeiten</Tabs.Tab>
            <Tabs.Tab value='talents'>Talente</Tabs.Tab>
            <Tabs.Tab value='inventory'>Inventar</Tabs.Tab>
            <Tabs.Tab value='craft'>Handwerke</Tabs.Tab>
            <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel
            className={styles['character-abilities-panel']}
            value='abilities'
          >
            <CharacterAbilitiesTable
              data={abilities}
              showSearchbar
            />
          </Tabs.Panel>
          <Tabs.Panel value='talents'>
            <TalentsTabTemp />
          </Tabs.Panel>
          <Tabs.Panel value='inventory'>
            <InventoryTabTemp />
          </Tabs.Panel>
          <Tabs.Panel value='craft'>
            <CraftTabTemp />
          </Tabs.Panel>
          <Tabs.Panel value='general'>
            <GeneralTabTemp character={character} />
          </Tabs.Panel>
        </Tabs>
      </div>
    </section>
  );
};

type BasicStatPopoverProps = {
  label: 'Leben' | 'Mana' | 'Fokus' | 'Zorn';
  totalValue: number;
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
            <Progress
              className={styles['stat-progress']}
              color='var(--mantine-color-gold-6)'
              value={(value / totalValue) * 100}
            />
            <Text className={styles['stat-score']}>{`${value}/${totalValue}`}</Text>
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
