import { useState } from 'react';
import {
  SegmentedControl,
  Tabs,
  Group,
  Text,
  Stack,
  Box,
  TextInput,
  Title,
} from '@mantine/core';
import {
  Cube,
  TShirt,
  Shield,
  Sword,
  Diamond,
  MagnifyingGlass,
  Hammer,
} from '@phosphor-icons/react';
import { GeneralInventoryTable } from './GeneralInventoryTable';
import { ClothingTable } from './ClothingTable';
import { ArmorTable } from './ArmorTable';
import { WeaponTable } from './WeaponTable';
import styles from './InventoryTabTemp.module.css';

export const InventoryTabTemp = () => {
  const [inventoryState, setInventoryState] = useState<'active' | 'inactive'>('active');
  const [searchQuery, setSearchQuery] = useState('');
  const isActive = inventoryState === 'active';

  return (
    <Box p='md'>
      {/* --- HEADER --- */}
      <Group
        mb='xl'
        align='center'
      >
        <Cube
          size={32}
          weight='duotone'
          color='var(--mantine-color-gold-6)'
        />

        <Title
          order={2}
          style={{
            fontFamily: 'var(--mantine-font-family-headings)',
            fontSize: '2rem',
          }}
        >
          Inventar
        </Title>
      </Group>
      <Stack
        gap='md'
        mt='md'
      >
        {/* Toggle zwischen aktiven und inaktiven Inventar */}
        <Group justify='left'>
          <SegmentedControl
            value={inventoryState}
            onChange={val => setInventoryState(val as 'active' | 'inactive')}
            data={[
              { label: 'aktives Inventar', value: 'active' },
              { label: 'inaktives Inventar', value: 'inactive' },
            ]}
            radius='xs'
            size='sm'
            classNames={{
              root: styles.segmentedRoot,
              indicator: styles.segmentedIndicator,
              label: styles.segmentedLabel,
            }}
          />
        </Group>

        {/* Verfügbarer Platz */}
        <Group px='xs'>
          {isActive ? (
            <Text
              size='sm'
              fw={500}
            >
              Verfügbarer Platz:{' '}
              <Text
                span
                fw={700}
                c='var(--mantine-color-gold-4)'
              >
                20
              </Text>{' '}
              von 30
            </Text>
          ) : (
            <Text
              size='sm'
              fw={500}
            >
              Verfügbarer Platz:{' '}
              <Text
                span
                fw={700}
                c='var(--mantine-color-gold-4)'
              >
                1046
              </Text>{' '}
              von 3700
            </Text>
          )}
        </Group>

        {/* Tabs: Kategorien */}
        <Tabs
          defaultValue='inventory'
          variant='default'
          classNames={{
            root: styles.tabsRoot,
            list: styles.tabsList,
            tab: styles.tab,
          }}
        >
          <Tabs.List>
            <Tabs.Tab
              value='inventory'
              leftSection={<Cube size={16} />}
            >
              Allgemein
            </Tabs.Tab>
            <Tabs.Tab
              value='clothing'
              leftSection={<TShirt size={16} />}
            >
              Kleidung
            </Tabs.Tab>
            <Tabs.Tab
              value='armor'
              leftSection={<Shield size={16} />}
            >
              Rüstung
            </Tabs.Tab>
            <Tabs.Tab
              value='weapons'
              leftSection={<Sword size={16} />}
            >
              Waffen
            </Tabs.Tab>
            <Tabs.Tab
              value='jewelry'
              leftSection={<Diamond size={16} />}
            >
              Schmuck
            </Tabs.Tab>
          </Tabs.List>

          {/* Suchen */}
          <TextInput
            placeholder='Inventar durchsuchen...'
            leftSection={<MagnifyingGlass size={16} />}
            value={searchQuery}
            onChange={e => setSearchQuery(e.currentTarget.value)}
            mt='md'
            mb='sm'
          />

          <Tabs.Panel
            value='inventory'
            pt='md'
          >
            <GeneralInventoryTable
              isActive={isActive}
              searchQuery={searchQuery}
            />
          </Tabs.Panel>

          <Tabs.Panel
            value='clothing'
            pt='md'
          >
            <ClothingTable
              isActive={isActive}
              searchQuery={searchQuery}
            />
          </Tabs.Panel>

          <Tabs.Panel
            value='armor'
            pt='md'
          >
            <ArmorTable
              isActive={isActive}
              searchQuery={searchQuery}
            />
          </Tabs.Panel>

          <Tabs.Panel
            value='weapons'
            pt='md'
          >
            <WeaponTable
              isActive={isActive}
              searchQuery={searchQuery}
            />
          </Tabs.Panel>

          <Tabs.Panel
            value='jewelry'
            pt='md'
          >
            <Box p='md'>
              <Text ta='center'>Schmuck kommt noch irgendwann...</Text>
            </Box>
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </Box>
  );
};
