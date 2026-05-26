import { useState } from 'react';
import {
  Box,
  Text,
  Card,
  Image,
  Progress,
  Tabs,
  Group,
  ActionIcon,
  Grid,
  Title,
  ScrollArea,
} from '@mantine/core';
import {
  CaretLeft,
  CaretRight,
  ArrowRight,
  BookmarkSimple,
  ChartBar,
} from '@phosphor-icons/react';
import { CharacterAbilitiesTable } from '../characterDetail/CharacterAttributesTable';
import creature1 from '../../assets/placeholder/Creature1.png';
import creature2 from '../../assets/placeholder/Creature2.png';

const DUMMY_CREATURES = [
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

const ResourceBar = ({
  label,
  current,
  max,
  color = 'gold',
}: {
  label: string;
  current: number;
  max: number;
  color?: string;
}) => (
  <Group
    wrap='nowrap'
    mb='md'
  >
    <Text
      fw='bold'
      w={50}
      ta='left'
    >
      {label}
    </Text>
    <Progress
      value={(current / max) * 100}
      color={color}
      style={{ flex: 1 }}
      size='md'
      radius='xl'
    />
    <Text
      w={40}
      ta='right'
      c='dimmed'
    >
      {current}
    </Text>
  </Group>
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

  return (
    <Box p='xl'>
      {/* --- HEADER: Navigation --- */}
      <Group
        justify='space-between'
        mb='xl'
        px='xl'
      >
        <ActionIcon
          variant='subtle'
          color='gold'
          size='xl'
          onClick={handlePrev}
        >
          <CaretLeft
            size={32}
            weight='bold'
          />
        </ActionIcon>

        <Title
          order={2}
          style={{ fontFamily: 'var(--mantine-font-family-headings)' }}
        >
          {currentCreature.name}
        </Title>

        <ActionIcon
          variant='subtle'
          color='gold'
          size='xl'
          onClick={handleNext}
        >
          <CaretRight
            size={32}
            weight='bold'
          />
        </ActionIcon>
      </Group>

      {/* --- MAIN CONTENT --- */}
      <Grid gap={{ base: 'xl', lg: '3xl' }}>
        {/* LINKE SPALTE: Bild & Stats */}
        <Grid.Col
          span={{ base: 12, sm: 5, md: 4 }}
          style={{
            borderRight: '1px solid var(--mantine-color-gray-8)',
          }}
          pr={{ sm: 'xl', lg: '2xl' }}
        >
          {/* Bild und schwebende Icons */}
          <Box
            style={{ position: 'relative' }}
            mb={70}
          >
            <Image
              src={currentCreature.imageUrl}
              alt={currentCreature.name}
              fallbackSrc='https://placehold.co/400x400?text=Kreatur'
              radius='md'
              style={{ border: '1px solid var(--mantine-color-gold-7)' }}
            />

            <Group
              justify='center'
              gap='sm'
              style={{
                position: 'absolute',
                bottom: '-60px',
                width: '100%',
                zIndex: 2,
              }}
            >
              <Card
                shadow='xl'
                p='xs'
                radius='sm'
                withBorder
                style={{ backgroundColor: 'var(--mantine-color-navy-9)', width: '70px' }}
              >
                <Box
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <ArrowRight
                    size={20}
                    color='var(--mantine-color-gold-4)'
                  />
                  <Text
                    fw='bold'
                    ta='center'
                  >
                    {currentCreature.stats.floating.speed}
                  </Text>
                </Box>
              </Card>

              <Card
                shadow='xl'
                p='xs'
                radius='sm'
                withBorder
                style={{ backgroundColor: 'var(--mantine-color-navy-9)', width: '70px' }}
              >
                <Box
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <BookmarkSimple
                    size={20}
                    color='var(--mantine-color-gold-4)'
                  />
                  <Text
                    fw='bold'
                    ta='center'
                  >
                    {currentCreature.stats.floating.rank}
                  </Text>
                </Box>
              </Card>

              <Card
                shadow='xl'
                p='xs'
                radius='sm'
                withBorder
                style={{ backgroundColor: 'var(--mantine-color-navy-9)', width: '70px' }}
              >
                <Box
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <ChartBar
                    size={20}
                    color='var(--mantine-color-gold-4)'
                  />
                  <Text
                    fw='bold'
                    ta='center'
                  >
                    {currentCreature.stats.floating.threat}
                  </Text>
                </Box>
              </Card>
            </Group>
          </Box>

          {/* Ressourcen-Kasten */}
          <Card
            p='xl'
            mt='xl'
            style={{
              backgroundColor: 'var(--mantine-color-navy-9)',
              border: '1px solid var(--mantine-color-gold-7)',
            }}
          >
            <ResourceBar
              label='Leben'
              current={currentCreature.stats.resources.health.current}
              max={currentCreature.stats.resources.health.max}
            />
            <ResourceBar
              label='Mana'
              current={currentCreature.stats.resources.mana.current}
              max={currentCreature.stats.resources.mana.max}
            />
            <ResourceBar
              label='Fokus'
              current={currentCreature.stats.resources.focus.current}
              max={currentCreature.stats.resources.focus.max}
            />
            <ResourceBar
              label='Zorn'
              current={currentCreature.stats.resources.wrath.current}
              max={currentCreature.stats.resources.wrath.max}
            />
          </Card>
        </Grid.Col>

        {/* RECHTE SPALTE: Tabs & Tabelle */}
        <Grid.Col
          span={{ base: 12, sm: 7, md: 8 }}
          pl={{ sm: 'xl', lg: '2xl' }}
        >
          <Tabs
            defaultValue='abilities'
            color='gold'
          >
            <Tabs.List
              grow
              mb='xl'
            >
              <Tabs.Tab value='abilities'>Fähigkeiten</Tabs.Tab>
              <Tabs.Tab value='talents'>Talente</Tabs.Tab>
              <Tabs.Tab value='inventory'>Inventar</Tabs.Tab>
              <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value='abilities'>
              <ScrollArea
                h='calc(100vh - 250px)'
                offsetScrollbars
              >
                <CharacterAbilitiesTable />
              </ScrollArea>
            </Tabs.Panel>

            <Tabs.Panel value='talents'>
              <Text
                c='dimmed'
                ta='center'
                mt='xl'
              >
                Noch keine Talente vorhanden.
              </Text>
            </Tabs.Panel>

            <Tabs.Panel value='inventory'>
              <Text
                c='dimmed'
                ta='center'
                mt='xl'
              >
                Inventar ist leer.
              </Text>
            </Tabs.Panel>

            <Tabs.Panel value='general'>
              <Text
                c='dimmed'
                ta='center'
                mt='xl'
              >
                Allgemeine Infos folgen hier.
              </Text>
            </Tabs.Panel>
          </Tabs>
        </Grid.Col>
      </Grid>
    </Box>
  );
}
