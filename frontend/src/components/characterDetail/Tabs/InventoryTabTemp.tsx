import { useState, useMemo } from 'react';
import {
  Box,
  Table,
  Badge,
  Group,
  Title,
  Card,
  ScrollArea,
  Text,
  ActionIcon,
  TextInput,
  Tooltip,
} from '@mantine/core';
import { Backpack, Sparkle, MagnifyingGlass } from '@phosphor-icons/react';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  rarity: string;
  isMagic: boolean;
  description: string;
  quantity: number;
}

const DUMMY_INVENTORY: InventoryItem[] = [
  {
    id: '1',
    name: 'Mysteriöser Apfel',
    category: 'Nahrung',
    rarity: 'Sehr Selten',
    isMagic: true,
    description: 'Effekt: ???',
    quantity: 3,
  },
  {
    id: '2',
    name: 'Schattenumhang',
    category: 'Kleidung',
    rarity: 'Ungewöhnlich',
    isMagic: false,
    description: 'Kleidungseffekt: Schleichen temporär (+5)',
    quantity: 1,
  },
];

const getRarityColor = (rarity: string) => {
  switch (rarity.toLowerCase()) {
    case 'sehr selten':
      return 'grape';
    case 'ungewöhnlich':
      return 'blue';
    default:
      return 'gray';
  }
};

export function InventoryTabTemp() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInventory = useMemo(() => {
    const query = searchQuery.toLowerCase();

    return DUMMY_INVENTORY.filter(item => {
      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  const rows = filteredInventory.map(item => (
    <Table.Tr key={item.id}>
      <Table.Td
        ta='left'
        fw={600}
        c='var(--mantine-color-gold-4)'
      >
        {item.name}
      </Table.Td>

      <Table.Td ta='left'>{item.category}</Table.Td>

      <Table.Td
        ta='left'
        style={{ maxWidth: '160px' }}
      >
        <Tooltip
          label={item.rarity}
          withArrow
        >
          <Badge
            variant='light'
            color={getRarityColor(item.rarity)}
            style={{
              maxWidth: '100%',
              minWidth: '90px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {item.rarity}
          </Badge>
        </Tooltip>
      </Table.Td>

      <Table.Td ta='center'>
        {item.isMagic ? (
          <Sparkle
            size={18}
            color='var(--mantine-color-gold-4)'
            weight='fill'
          />
        ) : (
          <Text c='dimmed'>-</Text>
        )}
      </Table.Td>

      <Table.Td ta='left'>
        <Text
          size='sm'
          lh={1.4}
          style={{ minWidth: '180px', whiteSpace: 'normal', overflowWrap: 'break-word' }}
        >
          {item.description}
        </Text>
      </Table.Td>

      <Table.Td ta='center'>
        <Badge
          size='md'
          variant='outline'
          color='gold'
          circle
        >
          {item.quantity}
        </Badge>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Box p='md'>
      <Group
        mb='xl'
        align='center'
      >
        <ActionIcon
          variant='transparent'
          color='gold'
          size='xl'
        >
          <Backpack
            size={32}
            weight='duotone'
          />
        </ActionIcon>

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

      <Card
        p='md'
        style={{
          backgroundColor: 'var(--mantine-color-navy-9)',
        }}
      >
        <TextInput
          className='textInput'
          placeholder='Nach Items suchen...'
          value={searchQuery}
          onChange={e => setSearchQuery(e.currentTarget.value)}
          leftSection={<MagnifyingGlass size={16} />}
          mb='md'
        />

        <ScrollArea>
          <Table
            className='table'
            verticalSpacing='sm'
            horizontalSpacing='sm'
            style={{ minWidth: 500 }}
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Name</Table.Th>
                <Table.Th w={100}>Kategorie</Table.Th>
                <Table.Th w={160}>Seltenheit</Table.Th>
                <Table.Th
                  w={60}
                  ta='center'
                >
                  Magie
                </Table.Th>
                <Table.Th ta='left'>Beschreibung</Table.Th>
                <Table.Th
                  w={60}
                  ta='left'
                >
                  Menge
                </Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {filteredInventory.length > 0 ? (
                rows
              ) : (
                <Table.Tr>
                  <Table.Td
                    colSpan={6}
                    align='center'
                    py='xl'
                  >
                    <Text c='dimmed'>Keine Items gefunden.</Text>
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
