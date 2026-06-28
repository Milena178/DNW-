import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  SegmentedControl,
  Tabs,
  Group,
  Text,
  Stack,
  Box,
  TextInput,
  Title,
  Center,
  Loader,
} from '@mantine/core';
import {
  Cube,
  TShirt,
  Shield,
  Sword,
  Diamond,
  MagnifyingGlass,
} from '@phosphor-icons/react';
import styles from './InventoryTabTemp.module.css';
import { calculateInventorySpace, type AnyInventoryItemType } from '@shared/index';
import { fetchInventoryByCharacterId } from '../../../../api/inventory';
import { GeneralInventoryTable } from './GeneralInventoryTable';
import { ClothingTable } from './ClothingTable';
import { ArmorTable } from './ArmorTable';
import { WeaponTable } from './WeaponTable';

type InventoryTabProps = {
  characterId: number;
};

export const InventoryTabTemp = ({ characterId }: InventoryTabProps) => {
  const [inventoryState, setInventoryState] = useState<'active' | 'inactive'>('active');
  const [searchQuery, setSearchQuery] = useState('');
  const [inventoryData, setInventoryData] = useState<AnyInventoryItemType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isActive = inventoryState === 'active';

  const loadInventory = useCallback(async () => {
    if (!characterId) return;
    setIsLoading(true);
    const data = await fetchInventoryByCharacterId(characterId);
    setInventoryData(data || []);
    setIsLoading(false);
  }, [characterId]);

  useEffect(() => {
    loadInventory();
  }, [loadInventory]);

  const inventorySpaceInfo = useMemo(() => {
    return calculateInventorySpace(inventoryData);
  }, [inventoryData]);

  const currentInventory = useMemo(() => {
    return inventoryData.filter(item => item.isActive === isActive);
  }, [inventoryData, isActive]);

  const materialItems = useMemo(() => {
    return currentInventory.filter(item => item.category === 'material');
  }, [currentInventory]);

  const allMaterialItems = useMemo(() => {
    return inventoryData.filter(item => item.category === 'material');
  }, [inventoryData]);

  if (isLoading) {
    return (
      <Center mt='xl'>
        <Loader color='gold' />
      </Center>
    );
  }

  const currentSpace = isActive ? inventorySpaceInfo.active : inventorySpaceInfo.inactive;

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
          <Text
            size='sm'
            fw={500}
          >
            Verbrauchter Platz:{' '}
            <Text
              span
              fw={700}
              c={
                currentSpace.used >= currentSpace.total
                  ? 'red.5'
                  : 'var(--mantine-color-gold-4)'
              }
            >
              {currentSpace.used}
            </Text>{' '}
            von {currentSpace.total}
          </Text>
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
              inventoryData={materialItems}
              fullInventory={allMaterialItems}
              characterId={characterId}
              onInventoryChanged={loadInventory}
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
