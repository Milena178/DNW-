import { useState } from 'react';
import { SegmentedControl, Tabs, Group, Text, Stack, Box } from '@mantine/core';
import { Cube, TShirt, Shield, Sword, Diamond } from '@phosphor-icons/react';

const DummyTable = ({ category, isActive }: { category: string; isActive: boolean }) => (
  <Box p='md'>
    <Text
      c='dimmed'
      ta='center'
    >
      Tabelle für <b>{category}</b> im <b>{isActive ? 'aktiven' : 'inaktiven'}</b>{' '}
      Inventar
    </Text>
  </Box>
);

export const InventoryTabTemp = () => {
  //aktiven/inaktiven Toggle
  const [inventoryState, setInventoryState] = useState<'active' | 'inactive'>('active');

  const isActive = inventoryState === 'active';

  return (
    <Stack
      gap='md'
      mt='md'
    >
      {/* Toggle zwischen aktiven und inaktiven Inventar */}
      <Group justify='center'>
        <SegmentedControl
          value={inventoryState}
          onChange={val => setInventoryState(val as 'active' | 'inactive')}
          data={[
            { label: 'aktives Inventar', value: 'active' },
            { label: 'inaktives Inventar', value: 'inactive' },
          ]}
          radius='xs'
          size='sm'
          color='darkblue.9'
        />
      </Group>

      {/* Verfügbarer Platz */}
      <Group px='xs'>
        <Text
          size='sm'
          fw={500}
        >
          Verfügbarer Platz:{' '}
          <Text
            span
            fw={700}
          >
            10
          </Text>{' '}
          von 30
        </Text>
      </Group>

      {/* Tabs: Kategorien */}
      <Tabs
        defaultValue='inventory'
        variant='default'
      >
        <Tabs.List>
          <Tabs.Tab
            value='inventory'
            leftSection={<Cube size={16} />}
          >
            Inventar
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

        {/* Panels: TODO echte Komponenten einfügen */}
        <Tabs.Panel
          value='inventory'
          pt='md'
        >
          <DummyTable
            category='Inventar (Allgemein)'
            isActive={isActive}
          />
        </Tabs.Panel>

        <Tabs.Panel
          value='clothing'
          pt='md'
        >
          <DummyTable
            category='Kleidung'
            isActive={isActive}
          />
        </Tabs.Panel>

        <Tabs.Panel
          value='armor'
          pt='md'
        >
          <DummyTable
            category='Rüstung'
            isActive={isActive}
          />
        </Tabs.Panel>

        <Tabs.Panel
          value='weapons'
          pt='md'
        >
          <DummyTable
            category='Waffen'
            isActive={isActive}
          />
        </Tabs.Panel>

        <Tabs.Panel
          value='jewelry'
          pt='md'
        >
          <DummyTable
            category='Schmuck'
            isActive={isActive}
          />
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
};
