import { useState } from 'react';
import {
  ActionIcon,
  Container,
  Divider,
  Image,
  Progress,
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
import creature1 from '../../assets/placeholder/Creature1.png';
import creature2 from '../../assets/placeholder/Creature2.png';
import { StyledCard } from '../global/styledCard/StyledCard';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import styles from './MyCreatureTabTemp.module.css';

type FloatingStatType = {
  key: string;
  label: string;
  value: number;
  Icon: typeof ArrowRight;
};

type ResourceType = {
  key: string;
  label: string;
  current: number;
  max: number;
};

type CreatureType = {
  id: string;
  name: string;
  imageUrl: string;
  stats: {
    floating: {
      speed: number;
      rank: number;
      threat: number;
    };
    resources: {
      health: { current: number; max: number };
      mana: { current: number; max: number };
      focus: { current: number; max: number };
      wrath: { current: number; max: number };
    };
  };
};

type PlaceholderTabType = {
  value: 'talents' | 'inventory';
  text: string;
};

const DUMMY_CREATURES: CreatureType[] = [
  {
    id: '1',
    name: 'Feuerkralle',
    imageUrl: creature1,
    stats: {
      floating: { speed: 9, rank: 28, threat: 3 },
      resources: {
        health: { current: 1337, max: 1500 },
        mana: { current: 37, max: 100 },
        focus: { current: 21, max: 50 },
        wrath: { current: 9, max: 10 },
      },
    },
  },
  {
    id: '2',
    name: 'Schattenweber',
    imageUrl: creature2,
    stats: {
      floating: { speed: 12, rank: 15, threat: 5 },
      resources: {
        health: { current: 850, max: 850 },
        mana: { current: 120, max: 200 },
        focus: { current: 40, max: 50 },
        wrath: { current: 2, max: 10 },
      },
    },
  },
];

const PLACEHOLDER_TABS: PlaceholderTabType[] = [
  { value: 'talents', text: 'Noch keine Talente vorhanden.' },
  { value: 'inventory', text: 'Inventar ist leer.' },
];

const ResourceBar = ({ label, current, max }: Omit<ResourceType, 'key'>) => (
  <div className={styles['resource-row']}>
    <Text
      fw='bold'
      className={styles['resource-label']}
    >
      {label}
    </Text>
    <Progress
      value={Math.min(100, (current / max) * 100)}
      color='gold'
      className={styles['resource-progress']}
      size='md'
      radius='xl'
    />
    <Text
      c='dimmed'
      className={styles['resource-value']}
    >
      {`${current}/${max}`}
    </Text>
  </div>
);

export function MyCreatureTabTemp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCreature = DUMMY_CREATURES[currentIndex];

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
      label: 'Leben',
      current: currentCreature.stats.resources.health.current,
      max: currentCreature.stats.resources.health.max,
    },
    {
      key: 'mana',
      label: 'Mana',
      current: currentCreature.stats.resources.mana.current,
      max: currentCreature.stats.resources.mana.max,
    },
    {
      key: 'focus',
      label: 'Fokus',
      current: currentCreature.stats.resources.focus.current,
      max: currentCreature.stats.resources.focus.max,
    },
    {
      key: 'wrath',
      label: 'Zorn',
      current: currentCreature.stats.resources.wrath.current,
      max: currentCreature.stats.resources.wrath.max,
    },
  ];

  return (
    <>
      <div className={styles['creature-name-wrapper']}>
        <div className={styles['creature-name-controls']}>
          <ActionIcon
            variant='subtle'
            color='var(--mantine-color-gold-6)'
            size='lg'
            onClick={handlePrev}
          >
            <CaretLeft
              size={24}
              weight='bold'
            />
          </ActionIcon>
          <div style={{ width: '100%' }}>
            <StyledDivider />
            <Title
              order={2}
              className={styles['creature-name']}
            >
              {currentCreature.name}
            </Title>
            <StyledDivider />
          </div>
          <ActionIcon
            variant='subtle'
            color='var(--mantine-color-gold-6)'
            size='lg'
            onClick={handleNext}
          >
            <CaretRight
              size={24}
              weight='bold'
            />
          </ActionIcon>
        </div>
      </div>

      <section className={styles['overview-wrapper']}>
        <div className={styles['left-panel']}>
          <Container
            className={styles['image-wrapper']}
            p='md'
          >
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
                    <Icon
                      size={30}
                      weight='bold'
                    />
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
              <ResourceBar
                key={resource.key}
                label={resource.label}
                current={resource.current}
                max={resource.max}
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
              <Text
                c='dimmed'
                ta='center'
                mt='xl'
              >
                Allgemeine Infos folgen hier.
              </Text>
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
                  c='dimmed'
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
