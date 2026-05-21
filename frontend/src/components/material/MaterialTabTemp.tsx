import { useState } from 'react';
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
} from '@mantine/core';
import { MagnifyingGlass, Info } from '@phosphor-icons/react';

// 1. Typisierung für die Dummy-Materialien
interface Material {
  id: string;
  name: string;
  category: string;
  rarity: string;
  isMagic: boolean;
  price: number;
  space: number;
}

// 2. Mock-Data für den Playtest
const MOCK_MATERIALS: Material[] = [
  {
    id: '1',
    name: 'Eisenbarren',
    category: 'Metall',
    rarity: 'Häufig',
    isMagic: false,
    price: 50,
    space: 1,
  },
  {
    id: '2',
    name: 'Drachenschuppe',
    category: 'Monsterteil',
    rarity: 'Episch',
    isMagic: true,
    price: 1500,
    space: 2,
  },
  {
    id: '3',
    name: 'Sternenblüte',
    category: 'Pflanze',
    rarity: 'Selten',
    isMagic: true,
    price: 120,
    space: 0.5,
  },
  {
    id: '4',
    name: 'Gegerbtes Leder',
    category: 'Allgemeines',
    rarity: 'Häufig',
    isMagic: false,
    price: 10,
    space: 1,
  },
  {
    id: '5',
    name: 'Mithril-Erz',
    category: 'Metall',
    rarity: 'Selten',
    isMagic: false,
    price: 800,
    space: 1.5,
  },
  {
    id: '6',
    name: 'Phönixfeder',
    category: 'Material',
    rarity: 'Legendär',
    isMagic: true,
    price: 5000,
    space: 0.1,
  },
  {
    id: '7',
    name: 'Kupfererz',
    category: 'Metall',
    rarity: 'Häufig',
    isMagic: false,
    price: 15,
    space: 1,
  },
  {
    id: '8',
    name: 'Goblin-Ohr',
    category: 'Monsterteil',
    rarity: 'Gewöhnlich',
    isMagic: false,
    price: 5,
    space: 0.2,
  },
];

export function MaterialTabTemp() {
  // States für Suche und Kategorie-Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>('Alle');

  // Dynamisches Filtern der Mock-Daten
  const filteredMaterials = MOCK_MATERIALS.filter(mat => {
    const matchesSearch = mat.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'Alle' || mat.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Alle einzigartigen Kategorien für das Dropdown aus den Daten extrahieren
  const categories = [
    'Alle',
    ...Array.from(new Set(MOCK_MATERIALS.map(m => m.category))),
  ];

  // Tabellen-Zeilen generieren
  const rows = filteredMaterials.map(material => (
    <Table.Tr key={material.id}>
      <Table.Td fw={500}>{material.name}</Table.Td>
      <Table.Td>{material.category}</Table.Td>
      <Table.Td>
        {/* Ein kleines Badge für die Seltenheit sieht oft gut aus */}
        <Badge
          variant='light'
          color={
            material.rarity === 'Legendär'
              ? 'orange'
              : material.rarity === 'Episch'
                ? 'grape'
                : 'gray'
          }
        >
          {material.rarity}
        </Badge>
      </Table.Td>
      <Table.Td>{material.isMagic ? 'Ja' : 'Nein'}</Table.Td>
      <Table.Td>{material.price} Münzen</Table.Td>
      <Table.Td>{material.space}</Table.Td>
      <Table.Td>
        <Tooltip label='Details ansehen'>
          <ActionIcon
            variant='subtle'
            color='gold'
          >
            <Info size={20} />
          </ActionIcon>
        </Tooltip>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Box p='xl'>
      {/* 1. Titel (Zentriert wie im Wireframe) */}
      <Title
        order={1}
        ta='center'
        mb='xl'
        style={{ fontFamily: 'var(--mantine-font-family-headings)' }}
      >
        Verfügbare Materialien
      </Title>

      {/* 2. Steuerungs-Leiste (Suche, Icons, Dropdown) */}
      <Group
        mb='lg'
        wrap='nowrap'
        align='center'
      >
        {/* Suchebalken nimmt den restlichen Platz ein (flex: 1) */}
        <TextInput
          placeholder='Suche nach Material...'
          leftSection={<MagnifyingGlass size={16} />}
          value={searchQuery}
          onChange={e => setSearchQuery(e.currentTarget.value)}
          style={{ flex: 1 }}
        />

        {/* Das Kategorie-Dropdown */}
        <Select
          data={categories}
          value={selectedCategory}
          onChange={setSelectedCategory}
          style={{ width: '250px' }} // Feste Breite für das Dropdown
        />
      </Group>

      {/* 3. Die Tabelle */}
      <Card
        p={0}
        withBorder
        style={{
          backgroundColor: 'var(--mantine-color-navy-9)',
          border: '1px solid var(--mantine-color-gold-7)',
        }}
      >
        <ScrollArea h='calc(100vh - 280px)'>
          {/* Mantine Table: striped sorgt für das graue abwechselnde Muster aus dem Wireframe */}
          <Table
            stickyHeader
            striped
            highlightOnHover
            verticalSpacing='sm'
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Name</Table.Th>
                <Table.Th>Kategorie</Table.Th>
                <Table.Th>Seltenheit</Table.Th>
                <Table.Th>Magisch</Table.Th>
                <Table.Th>Preis</Table.Th>
                <Table.Th>Platz</Table.Th>
                <Table.Th w={50}></Table.Th> {/* Schmale Spalte für den Info-Button */}
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {rows.length > 0 ? (
                rows
              ) : (
                <Table.Tr>
                  <Table.Td
                    colSpan={7}
                    align='center'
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
    </Box>
  );
}
