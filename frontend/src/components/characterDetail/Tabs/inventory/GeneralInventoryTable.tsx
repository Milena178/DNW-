import { Card, Table, ActionIcon, Badge, Text } from '@mantine/core';
import { Info } from '@phosphor-icons/react';
import styles from './SharedInventoryTable.module.css';
import { useState } from 'react';
import { ItemInfoModal, type ModalDataType } from './ItemInfoModal';

export type InventoryItemType = {
  id: string;
  name: string;
  type: string;
  isMagic: boolean;
  rarity: string;
  quantity: number;
  space: number;
  description?: string;
};

type GeneralInventoryTableProps = {
  isActive: boolean;
  searchQuery?: string;
};

export const GeneralInventoryTable = ({
  isActive,
  searchQuery = '',
}: GeneralInventoryTableProps) => {
  const [selectedItem, setSelectedItem] = useState<InventoryItemType | null>(null);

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
          description:
            'Ermöglicht das Nutzen ihres Inhaltes als Bonusaktion. Gibt 45 Platz. Ermöglicht das halten von 3 unterschiedlichen Items',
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
          onClick={() => setSelectedItem(item)}
        >
          <Info size={20} />
        </ActionIcon>
      </Table.Td>
    </Table.Tr>
  ));

  const getModalData = (item: InventoryItemType | null): ModalDataType | null => {
    if (!item) return null;

    return {
      id: item.id,
      name: item.name,
      itemType: item.type,
      rarity: item.rarity,
      attributes: [
        { label: 'Menge', value: item.quantity },
        { label: 'Benötigter Platz', value: item.space },
        { label: 'Magisch', value: item.isMagic ? 'Ja' : 'Nein' },
      ],
      description: item.description,
    };
  };

  return (
    <>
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
                        : 'Keine Ausrüstung im inaktiven Inventar.'}
                  </Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Card>

      <ItemInfoModal
        opened={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        itemData={getModalData(selectedItem)}
        isActive={isActive}
        onEquip={id => console.log('Ausrüsten von Item', id)}
        onUnequip={id => console.log('Ablegen von Item', id)}
        onDrop={id => console.log('Löschen von Item', id)}
      />
    </>
  );
};
