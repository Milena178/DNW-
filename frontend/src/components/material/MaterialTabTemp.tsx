import { useMemo, useState } from 'react';
import {
  Box,
  Title,
  Text,
  Group,
  TextInput,
  ActionIcon,
  Select,
  Table,
  ScrollArea,
  Badge,
  Card,
  Tooltip,
  Loader,
  Alert,
  Center,
} from '@mantine/core';
import { MagnifyingGlass, Info } from '@phosphor-icons/react';
import { useQuery } from '@tanstack/react-query';
import { fetchAllMaterials } from '../../api/material';
import {
  mapMaterialTypeEnumToGerman,
  mapRarityEnumToColor,
  mapRarityEnumToGerman,
  type MaterialSelectType,
  type MaterialTypeEnumType,
} from '@shared/index';
import { RarityMagicFilterPopover } from './RarityMagicFilterPopover';
import { useRarityMagicFilter } from '../../hooks/useRarityMagicFilter';
import {
  ItemInfoModal,
  type ModalDataType,
} from '../characterDetail/tabs/inventory/ItemInfoModal';

const ALL_CATEGORIES = 'Alle';

function materialToModalData(material: MaterialSelectType | null): ModalDataType | null {
  if (!material) return null;

  return {
    id: material.id,
    name: material.name,
    itemType: mapMaterialTypeEnumToGerman(material.type),
    rarity: mapRarityEnumToGerman(material.rarity),
    rarityColor: mapRarityEnumToColor(material.rarity),
    attributes: [
      { label: 'Magisch', value: material.isMagic ? 'Ja' : 'Nein' },
      { label: 'Preis', value: `${material.price}` },
      { label: 'Platz', value: material.inventorySpace },
    ],
    description: material.description,
  };
}

function RarityBadge({ rarity }: { rarity: MaterialSelectType['rarity'] }) {
  return (
    <Badge
      autoContrast
      color={mapRarityEnumToColor(rarity)}
    >
      {mapRarityEnumToGerman(rarity)}
    </Badge>
  );
}

function MaterialRow({
  material,
  onInfoClick,
}: {
  material: MaterialSelectType;
  // eslint-disable-next-line no-unused-vars
  onInfoClick: (material: MaterialSelectType) => void;
}) {
  return (
    <Table.Tr>
      <Table.Td fw={500}>{material.name}</Table.Td>
      <Table.Td>{mapMaterialTypeEnumToGerman(material.type)}</Table.Td>
      <Table.Td>
        <RarityBadge rarity={material.rarity} />
      </Table.Td>
      <Table.Td>
        <Badge
          variant='light'
          color={material.isMagic ? 'gold' : 'navy'}
        >
          {material.isMagic ? 'Ja' : 'Nein'}
        </Badge>
      </Table.Td>
      <Table.Td>{material.price}</Table.Td>
      <Table.Td>{material.inventorySpace}</Table.Td>
      <Table.Td>
        <Tooltip label='Details ansehen'>
          <ActionIcon
            variant='subtle'
            color='gold.4'
            onClick={() => onInfoClick(material)}
          >
            <Info size={20} />
          </ActionIcon>
        </Tooltip>
      </Table.Td>
    </Table.Tr>
  );
}

export function MaterialTabTemp() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(ALL_CATEGORIES);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialSelectType | null>(
    null
  );

  const {
    data: materials,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['materials'],
    queryFn: fetchAllMaterials,
  });

  const {
    filtered: rarityMagicFiltered,
    selectedRarities,
    setSelectedRarities,
    magicFilter,
    setMagicFilter,
    activeFilterCount,
    reset: resetRarityMagicFilter,
  } = useRarityMagicFilter(materials);

  const categoryOptions = useMemo(() => {
    if (!materials) return [{ value: ALL_CATEGORIES, label: ALL_CATEGORIES }];

    const uniqueTypes = Array.from(new Set(materials.map(m => m.type)));

    return [
      { value: ALL_CATEGORIES, label: ALL_CATEGORIES },
      ...uniqueTypes.map(type => ({
        value: type,
        label: mapMaterialTypeEnumToGerman(type as MaterialTypeEnumType),
      })),
    ];
  }, [materials]);

  const filteredMaterials = useMemo(() => {
    return rarityMagicFiltered.filter(mat => {
      const matchesSearch = mat.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === ALL_CATEGORIES || mat.type === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [rarityMagicFiltered, searchQuery, selectedCategory]);

  if (isLoading) {
    return (
      <Center p='xl'>
        <Loader />
      </Center>
    );
  }

  if (error || !materials) {
    return (
      <Box p='xl'>
        <Alert
          title='Fehler'
          color='red'
        >
          {error instanceof Error
            ? error.message
            : 'Materialien konnten nicht geladen werden'}
        </Alert>
      </Box>
    );
  }

  return (
    <Box p='xl'>
      <Title
        order={1}
        ta='center'
        mb='xl'
        style={{ fontFamily: 'var(--mantine-font-family-headings)' }}
      >
        Verfügbare Materialien
      </Title>

      <Group
        mb='lg'
        wrap='nowrap'
        align='center'
      >
        <TextInput
          className='textInput'
          placeholder='Suche nach Material...'
          leftSection={<MagnifyingGlass size={16} />}
          value={searchQuery}
          onChange={e => setSearchQuery(e.currentTarget.value)}
          style={{ flex: 1 }}
        />

        <RarityMagicFilterPopover
          selectedRarities={selectedRarities}
          onRaritiesChange={setSelectedRarities}
          magicFilter={magicFilter}
          onMagicFilterChange={setMagicFilter}
          onReset={resetRarityMagicFilter}
          activeFilterCount={activeFilterCount}
        />

        <Select
          aria-label='Kategorie'
          classNames={{
            input: 'selectInput',
            dropdown: 'selectDropdown',
            option: 'selectOption',
          }}
          data={categoryOptions}
          value={selectedCategory}
          onChange={setSelectedCategory}
          style={{ width: '250px' }}
        />
      </Group>

      <Card className='table-wrapper'>
        <ScrollArea h='calc(100vh - 280px)'>
          <Table
            className='table'
            highlightOnHover
          >
            <Table.Thead className='table-header'>
              <Table.Tr>
                <Table.Th>Name</Table.Th>
                <Table.Th>Kategorie</Table.Th>
                <Table.Th>Seltenheit</Table.Th>
                <Table.Th>Magisch</Table.Th>
                <Table.Th>Preis</Table.Th>
                <Table.Th>Platz</Table.Th>
                <Table.Th w={50}></Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {filteredMaterials.length > 0 ? (
                filteredMaterials.map(material => (
                  <MaterialRow
                    key={material.id}
                    material={material}
                    onInfoClick={setSelectedMaterial}
                  />
                ))
              ) : (
                <Table.Tr>
                  <Table.Td
                    colSpan={7}
                    align='left'
                    py='xl'
                  >
                    <Text>Keine Materialien gefunden.</Text>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Card>

      <ItemInfoModal
        opened={selectedMaterial !== null}
        onClose={() => setSelectedMaterial(null)}
        itemData={materialToModalData(selectedMaterial)}
      />
    </Box>
  );
}
