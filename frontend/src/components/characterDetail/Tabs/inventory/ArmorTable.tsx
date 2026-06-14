import { Card, Table, ActionIcon, Badge, Text } from '@mantine/core';
import { Info } from '@phosphor-icons/react';
import styles from './SharedInventoryTable.module.css';

export const activeArmorSlots = [
  'leichter Helm',
  'schwerer Helm',
  'leichte Brustplatte',
  'schwere Brustplatte',
  'leichte Armschienen',
  'schwere Armschienen',
  'leichte Handschuhe',
  'schwere Handschuhe',
  'leichte Hosen',
  'schwere Hosen',
  'leichte Stiefel',
  'schwere Stiefel',
] as const;

export type ArmorSlot = (typeof activeArmorSlots)[number];

export type ArmorItemType = {
  id: string;
  armorSlot: ArmorSlot;
  name: string;
  armor: number;
  magicArmor: number;
  rarity: string;
  strength: number;
  space?: number;
};

type ArmorTableProps = {
  isActive: boolean;
  searchQuery?: string;
};

export const ArmorTable = ({ isActive, searchQuery = '' }: ArmorTableProps) => {
  // DUMMY DATEN
  const dummyData: ArmorItemType[] = isActive
    ? [
        {
          id: '1',
          armorSlot: 'schwere Brustplatte',
          name: 'schwere Titan - Plattenbrustplatte',
          armor: 6,
          magicArmor: 1,
          rarity: 'Rar',
          strength: 16,
        },
        {
          id: '2',
          armorSlot: 'leichter Helm',
          name: 'leichter rauer Karethleder - Helm',
          armor: 1,
          magicArmor: 0,
          rarity: 'Gewöhnlich',
          strength: 8,
        },
      ]
    : [
        {
          id: '3',
          armorSlot: 'leichte Hosen',
          name: 'leichte raue erhabene Leder - Hose',
          armor: 2,
          magicArmor: 0,
          rarity: 'Gewöhnlich',
          strength: 10,
          space: 3,
        },
        {
          id: '4',
          armorSlot: 'schwere Stiefel',
          name: 'schwere raue Karethleder - Stiefel',
          armor: 2,
          magicArmor: 0,
          rarity: 'Sehr Selten',
          strength: 14,
          space: 4,
        },
      ];

  const filteredData = dummyData.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.armorSlot.toLowerCase().includes(query)
    );
  });
  const renderRow = (item: ArmorItemType, displaySlot?: string) => (
    <Table.Tr key={item.id}>
      <Table.Td
        fw={600}
        c='var(--mantine-color-gold-2)'
      >
        {displaySlot || item.armorSlot}
      </Table.Td>
      <Table.Td fw={500}>{item.name}</Table.Td>
      <Table.Td align='center'>{item.armor > 0 ? <div>{item.armor}</div> : '-'}</Table.Td>
      <Table.Td align='center'>
        {item.magicArmor > 0 ? <div>{item.magicArmor}</div> : '-'}
      </Table.Td>
      <Table.Td>
        <Badge
          variant='light'
          color='darkblue'
        >
          {item.rarity}
        </Badge>
      </Table.Td>
      <Table.Td align='center'>{item.strength}</Table.Td>
      {!isActive && <Table.Td align='center'>{item.space ?? 0}</Table.Td>}
      <Table.Td ta='right'>
        <ActionIcon
          variant='subtle'
          color='gold.4'
          onClick={() => console.log('Öffne Info-Modal für:', item.name)}
        >
          <Info size={20} />
        </ActionIcon>
      </Table.Td>
    </Table.Tr>
  );

  let rows;

  if (isActive) {
    if (searchQuery) {
      rows = filteredData.map(item => renderRow(item, item.armorSlot));
    } else {
      rows = activeArmorSlots.map(slot => {
        const equippedItem = filteredData.find(item => item.armorSlot === slot);

        if (equippedItem) {
          return renderRow(equippedItem, slot);
        }

        // Leerer Slot
        return (
          <Table.Tr key={`empty-${slot}`}>
            <Table.Td
              fw={600}
              c='var(--mantine-color-gold-2)'
            >
              {slot}
            </Table.Td>
            <Table.Td
              ta='center'
              colSpan={6}
            >
              <Text
                c='dimmed'
                fs='italic'
              >
                - Frei -
              </Text>
            </Table.Td>
            <Table.Td ta='right' />
          </Table.Tr>
        );
      });
    }
  } else {
    rows = filteredData.map(item => renderRow(item));
  }

  return (
    <Card className={styles['table-wrapper']}>
      <Table
        className='table'
        highlightOnHover
      >
        <Table.Thead className={styles['table-header']}>
          <Table.Tr>
            <Table.Th>Rüstungsteil</Table.Th>
            <Table.Th>Name</Table.Th>
            <Table.Th>Rüstung</Table.Th>
            <Table.Th>Mag. Rüstung</Table.Th>
            <Table.Th>Seltenheit</Table.Th>
            <Table.Th>Stärke</Table.Th>
            {!isActive && <Table.Th>Platz</Table.Th>}
            <Table.Th
              ta='right'
              w={60}
            />
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {rows.length > 0 ? (
            rows
          ) : (
            <Table.Tr>
              <Table.Td
                colSpan={isActive ? 7 : 8}
                ta='center'
                py='xl'
              >
                <Text c='dimmed'>
                  {searchQuery
                    ? 'Keine passenden Items gefunden.'
                    : 'Keine Rüstung im Inventar.'}
                </Text>
              </Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </Card>
  );
};
