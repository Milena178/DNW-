import { Card, Table, ActionIcon, Badge, Text } from '@mantine/core';
import { Info } from '@phosphor-icons/react';
import styles from './SharedInventoryTable.module.css';
import { useMemo, useState } from 'react';
import { ItemInfoModal, type ModalDataType } from './ItemInfoModal';
import type { AnyInventoryItemType } from '@shared/index';

type GeneralInventoryTableProps = {
  isActive: boolean;
  searchQuery?: string;
  inventoryData: AnyInventoryItemType[];
};

export const GeneralInventoryTable = ({
  isActive,
  searchQuery = '',
  inventoryData,
}: GeneralInventoryTableProps) => {
  const [selectedItem, setSelectedItem] = useState<AnyInventoryItemType | null>(null);

  const query = searchQuery.toLowerCase();
  const filteredData = useMemo(() => {
    return inventoryData.filter(item => {
      const nameMatch = item.name?.toLowerCase().includes(query) ?? false;
      const categoryMatch = item.category?.toLowerCase().includes(query) ?? false;
      return nameMatch || categoryMatch;
    });
  }, [inventoryData, query]);

  const rows = filteredData.map(item => (
    <Table.Tr key={item.inventoryId}>
      <Table.Td
        align='left'
        fw={500}
      >
        {item.name}
      </Table.Td>
      <Table.Td>{item.category}</Table.Td>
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
      <Table.Td align='center'>{item.inventorySpace}</Table.Td>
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

  const getModalData = (item: AnyInventoryItemType | null): ModalDataType | null => {
    if (!item) return null;

    return {
      id: item.id,
      name: item.name,
      itemType: item.type,
      rarity: item.rarity,
      attributes: [
        { label: 'Menge', value: item.quantity },
        { label: 'Benötigter Platz', value: item.inventorySpace },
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
              />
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
                        ? 'Keine aktiven Items.'
                        : 'Keine Items im inaktiven Inventar.'}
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
