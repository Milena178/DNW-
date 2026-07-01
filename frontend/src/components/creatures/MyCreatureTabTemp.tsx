import { useState } from 'react';
import {
  ActionIcon,
  Container,
  Divider,
  Image,
  Tabs,
  Text,
  Title,
  Tooltip,
} from '@mantine/core';
import {
  ArrowRight,
  BookmarkSimple,
  CaretLeft,
  CaretRight,
  ChartBar,
} from '@phosphor-icons/react';
import { CharacterAbilitiesTable } from '../characterDetail/CharacterAttributesTable';
import { StyledCard } from '../global/styledCard/StyledCard';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import styles from './MyCreatureTabTemp.module.css';
import { BasicStatPopover } from '../global/statsPopover/BasicStatPopover';
import { DUMMY_CREATURES, type CreatureResourceKey } from './creatureDummyData';
import { GeneralTabTemp } from './tabs/GeneralTabTemp';

type FloatingStatType = {
  key: string;
  label: string;
  value: number;
  Icon: typeof ArrowRight;
};

type ResourceType = {
  key: CreatureResourceKey;
  current: number;
  max: number;
};

type PlaceholderTabType = {
  value: 'talents' | 'inventory';
  text: string;
};

const PLACEHOLDER_TABS: PlaceholderTabType[] = [
  { value: 'talents', text: 'Noch keine Talente vorhanden.' },
  { value: 'inventory', text: 'Inventar ist leer.' },
];

// Mapping von Creature resource keys zu BasicStatPopover statTypes
const STAT_TYPE_MAP: Record<CreatureResourceKey, 'health' | 'mana' | 'focus' | 'anger'> =
  {
    health: 'health',
    mana: 'mana',
    focus: 'focus',
    wrath: 'anger',
  };

export function MyCreatureTabTemp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCreature = DUMMY_CREATURES[currentIndex];
  const totalCreatures = DUMMY_CREATURES.length;
  const hasMultipleCreatures = totalCreatures > 1;
  const creaturePositionLabel = `${currentIndex + 1} von ${totalCreatures}`;

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % DUMMY_CREATURES.length);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + DUMMY_CREATURES.length) % DUMMY_CREATURES.length);
  };

  const floatingStats: FloatingStatType[] = [
    {
      key: 'speed',
      label: `Geschwindigkeit ${currentCreature.stats.floating.speed}`,
      value: currentCreature.stats.floating.speed,
      Icon: ArrowRight,
    },
    {
      key: 'rank',
      label: `Rang ${currentCreature.stats.floating.rank}`,
      value: currentCreature.stats.floating.rank,
      Icon: BookmarkSimple,
    },
    {
      key: 'threat',
      label: `Bedrohung ${currentCreature.stats.floating.threat}`,
      value: currentCreature.stats.floating.threat,
      Icon: ChartBar,
    },
  ];

  const resources: ResourceType[] = [
    {
      key: 'health',
      current: currentCreature.stats.resources.health.current,
      max: currentCreature.stats.resources.health.max,
    },
    {
      key: 'mana',
      current: currentCreature.stats.resources.mana.current,
      max: currentCreature.stats.resources.mana.max,
    },
    {
      key: 'focus',
      current: currentCreature.stats.resources.focus.current,
      max: currentCreature.stats.resources.focus.max,
    },
    {
      key: 'wrath',
      current: currentCreature.stats.resources.wrath.current,
      max: currentCreature.stats.resources.wrath.max,
    },
  ];

  return (
    <>
      <div className={styles['creature-name-wrapper']}>
        <div className={styles['creature-name-controls']}>
          {hasMultipleCreatures ? (
            <ActionIcon
              variant='subtle'
              color='var(--mantine-color-gold-6)'
              size='lg'
              onClick={handlePrev}
              aria-label='Vorherige Kreatur'
            >
              <CaretLeft
                size={24}
                weight='bold'
              />
            </ActionIcon>
          ) : null}
          <div style={{ width: '100%' }}>
            <StyledDivider />

            <Title
              order={2}
              className={styles['creature-name']}
            >
              {currentCreature.name}
            </Title>
            <Text
              ta='center'
              size='sm'
              c='var(--mantine-color-greyblue-6)'
              mb='xs'
            >
              {creaturePositionLabel}
            </Text>
            <StyledDivider />
          </div>

          {hasMultipleCreatures ? (
            <ActionIcon
              variant='subtle'
              color='var(--mantine-color-gold-6)'
              size='lg'
              onClick={handleNext}
              aria-label='Nächste Kreatur'
            >
              <CaretRight
                size={24}
                weight='bold'
              />
            </ActionIcon>
          ) : null}
        </div>
      </div>

      <section className={styles['overview-wrapper']}>
        <div className={styles['left-panel']}>
          <Container className={styles['image-wrapper']}>
            <StyledCard>
              <Image
                src={currentCreature.imageUrl}
                alt={currentCreature.name}
                fit='contain'
              />
            </StyledCard>

            <div className={styles['floating-stats']}>
              {floatingStats.map(({ key, label, value, Icon }) => (
                <Tooltip
                  key={key}
                  label={label}
                >
                  <StyledCard
                    variant='simple'
                    shadow='xl'
                    className={styles['floating-card']}
                  >
                    <Icon size={30} />
                    <Text
                      size='xl'
                      fw='bold'
                    >
                      {value}
                    </Text>
                  </StyledCard>
                </Tooltip>
              ))}
            </div>
          </Container>

          <StyledCard variant='simple'>
            {resources.map(resource => (
              <BasicStatPopover
                key={resource.key}
                statType={STAT_TYPE_MAP[resource.key]}
                initialValue={resource.current}
                totalValue={resource.max}
              />
            ))}
          </StyledCard>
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
            variant='default'
            defaultValue='general'
            className={styles['stats-tabs']}
          >
            <Tabs.List className={styles['stats-tabs-list']}>
              <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
              <Tabs.Tab value='abilities'>Fähigkeiten</Tabs.Tab>
              <Tabs.Tab value='talents'>Talente</Tabs.Tab>
              <Tabs.Tab value='inventory'>Inventar</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value='general'>
              <GeneralTabTemp creature={currentCreature} />
            </Tabs.Panel>

            <Tabs.Panel
              value='abilities'
              className={styles['creature-abilities-panel']}
            >
              <CharacterAbilitiesTable showSearchbar />
            </Tabs.Panel>

            {PLACEHOLDER_TABS.map(tab => (
              <Tabs.Panel
                key={tab.value}
                value={tab.value}
              >
                <Text
                  c='var(--mantine-color-greyblue-6)'
                  ta='center'
                  mt='xl'
                >
                  {tab.text}
                </Text>
              </Tabs.Panel>
            ))}
          </Tabs>
        </div>
      </section>
    </>
  );
}
