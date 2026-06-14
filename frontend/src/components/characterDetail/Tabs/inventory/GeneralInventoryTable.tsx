import { Card, Table, ActionIcon, Badge, Text } from '@mantine/core';
import { Info } from '@phosphor-icons/react';
import styles from './SharedInventoryTable.module.css';

// später den Type in shared packen
export type InventoryItemType = {
  id: string;
  name: string;
  type: string;
  isMagic: boolean;
  rarity: string;
  quantity: number;
  space: number;
};

type GeneralInventoryTableProps = {
  isActive: boolean;
  searchQuery?: string;
  // später noch data: InventoryItemType[] dazu
};

export const GeneralInventoryTable = ({
  isActive,
  searchQuery = '',
}: GeneralInventoryTableProps) => {
  // DUMMY DATEN
  const dummyData: InventoryItemType[] = isActive
    ? [
        {
          id: '1',
          name: 'Bauchtasche',
          type: 'Transport',
          isMagic: true,
          rarity: 'Rar',
          quantity: 1,
          space: -30,
        },
        {
          id: '2',
          name: 'Mittlerer Heiltrank',
          type: 'Trank',
          isMagic: false,
          rarity: 'Gewöhnlich',
          quantity: 10,
          space: 1,
        },
      ]
    : [
        {
          id: '3',
          name: 'Schlafsack',
          type: 'Ausrüstung',
          isMagic: false,
          rarity: 'Gewöhnlich',
          quantity: 1,
          space: 5,
        },
      ];

  const filteredData = dummyData.filter(item => {
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) || item.type.toLowerCase().includes(query)
    );
  });

  const rows = filteredData.map(item => (
    <Table.Tr key={item.id}>
      <Table.Td
        align='left'
        fw={500}
      >
        {item.name}
      </Table.Td>
      <Table.Td>{item.type}</Table.Td>
      <Table.Td>
        <Badge
          variant='light'
          color={item.isMagic ? 'gold' : 'navy'}
        >
          {item.isMagic ? 'Ja' : 'Nein'}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Badge
          variant='light'
          color='darkblue'
        >
          {item.rarity}
        </Badge>
      </Table.Td>
      <Table.Td align='center'>{item.quantity}</Table.Td>
      <Table.Td align='center'>{item.space}</Table.Td>
      <Table.Td align='right'>
        <ActionIcon
          variant='subtle'
          color='gold.4'
          onClick={() => {
            console.log('Öffne Info-Modal für:', item.name);
          }}
        >
          <Info size={20} />
        </ActionIcon>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Card className={styles['table-wrapper']}>
      <Table
        className='table'
        highlightOnHover
      >
        <Table.Thead className={styles['table-header']}>
          <Table.Tr>
            <Table.Th>Name</Table.Th>
            <Table.Th>Art</Table.Th>
            <Table.Th>Magie</Table.Th>
            <Table.Th>Seltenheit</Table.Th>
            <Table.Th>Menge</Table.Th>
            <Table.Th>Platz</Table.Th>
            <Table.Th
              align='right'
              w={60}
            />{' '}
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
                <Text c='dimmed'>
                  {searchQuery
                    ? 'Keine passenden Items gefunden.'
                    : isActive
                      ? 'Keine Ausrüstung getragen.'
                      : 'Keine Waffen oder Schilde im inaktiven Inventar.'}
                </Text>
              </Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </Card>
  );
};
