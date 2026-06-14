import { Card, Table, ActionIcon, Badge, Text } from '@mantine/core';
import { Info } from '@phosphor-icons/react';
import styles from './SharedInventoryTable.module.css';

export type BodyPart = 'Kopf' | 'Oberkörper' | 'Hände' | 'Beine' | 'Füße';

export type ClothingItemType = {
  id: string;
  bodyPart: BodyPart;
  name: string;
  armor: number;
  magicArmor: number;
  armorArea: string;
  rarity: string;
  space?: number;
};

type ClothingTableProps = {
  isActive: boolean;
  searchQuery?: string;
};

export const ClothingTable = ({ isActive, searchQuery = '' }: ClothingTableProps) => {
  // DUMMY DATEN
  const dummyData: ClothingItemType[] = isActive
    ? [
        {
          id: '1',
          bodyPart: 'Oberkörper',
          name: 'Einfaches Hemd',
          armor: 0,
          magicArmor: 0,
          armorArea: 'Oberkörper',
          rarity: 'Gewöhnlich',
        },
        {
          id: '2',
          bodyPart: 'Füße',
          name: 'Schwere Stiefel',
          armor: 1,
          magicArmor: 0,
          armorArea: 'Füße',
          rarity: 'Gewöhnlich',
        },
      ]
    : [
        {
          id: '3',
          bodyPart: 'Kopf',
          name: 'Schattenkapuze',
          armor: 1,
          magicArmor: 2,
          armorArea: 'Kopf',
          rarity: 'Rar',
          space: 2,
        },
        {
          id: '4',
          bodyPart: 'Oberkörper',
          name: 'Einfaches Hemd',
          armor: 0,
          magicArmor: 0,
          armorArea: 'Oberkörper',
          rarity: 'Gewöhnlich',
          space: 1,
        },
      ];

  const activeBodyParts: BodyPart[] = ['Kopf', 'Oberkörper', 'Hände', 'Beine', 'Füße'];

  const filteredData = dummyData.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.bodyPart.toLowerCase().includes(query) ||
      item.armorArea.toLowerCase().includes(query)
    );
  });

  const renderRow = (item: ClothingItemType, displayBodyPart?: BodyPart) => (
    <Table.Tr key={item.id}>
      <Table.Td
        fw={600}
        c='var(--mantine-color-gold-2)'
      >
        {displayBodyPart || item.bodyPart}
      </Table.Td>
      <Table.Td fw={500}>{item.name}</Table.Td>
      <Table.Td align='center'>{item.armor > 0 ? <div>{item.armor}</div> : '-'}</Table.Td>
      <Table.Td align='center'>
        {item.magicArmor > 0 ? <div>{item.magicArmor}</div> : '-'}
      </Table.Td>
      <Table.Td>{item.armorArea}</Table.Td>
      <Table.Td>
        <Badge
          variant='light'
          color='darkblue'
        >
          {item.rarity}
        </Badge>
      </Table.Td>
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
      rows = filteredData.map(item => renderRow(item));
    } else {
      rows = activeBodyParts.map(part => {
        const equippedItem = filteredData.find(item => item.bodyPart === part);

        if (equippedItem) {
          return renderRow(equippedItem, part);
        }

        return (
          <Table.Tr key={`empty-${part}`}>
            <Table.Td
              fw={600}
              c='var(--mantine-color-gold-2)'
            >
              {part}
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
            <Table.Th>Körperteil</Table.Th>
            <Table.Th>Kleidung</Table.Th>
            <Table.Th>Rüstung</Table.Th>
            <Table.Th>Mag. Rüstung</Table.Th>
            <Table.Th>Rüstungsbereich</Table.Th>
            <Table.Th>Seltenheit</Table.Th>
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
                    : 'Keine Kleidung im Inventar.'}
                </Text>
              </Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </Card>
  );
};
