import { Card, Table, ActionIcon, Badge, Text } from '@mantine/core';
import { Check, Info, X } from '@phosphor-icons/react';
import styles from './SharedInventoryTable.module.css';
import { useMemo, useState } from 'react';
import {
  canMoveItemToState,
  mapMaterialTypeEnumToGerman,
  mapRarityEnumToColor,
  mapRarityEnumToGerman,
  type AnyInventoryItemType,
  type RarityEnumType,
} from '@shared/index';
import {
  deleteInventoryItem,
  updateInventoryItemStatus,
} from '../../../../api/inventory';
import { notifications } from '@mantine/notifications';
import { ItemInfoModal, type ModalDataType } from './ItemInfoModal';

type GeneralInventoryTableProps = {
  isActive: boolean;
  searchQuery?: string;
  inventoryData: AnyInventoryItemType[];
  fullInventory: AnyInventoryItemType[];
  characterId: number;
  onInventoryChanged: () => void;
};

export const GeneralInventoryTable = ({
  isActive,
  searchQuery = '',
  inventoryData,
  fullInventory,
  characterId,
  onInventoryChanged,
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

  const handleToggleActive = async (
    inventoryId: number,
    targetIsActive: boolean,
    amount: number
  ) => {
    const validation = canMoveItemToState(
      fullInventory,
      inventoryId,
      targetIsActive,
      amount
    );

    if (!validation.allowed) {
      notifications.show({
        title: 'Aktion nicht möglich',
        message: validation.reason,
        color: 'error.5',
        icon: (
          <X
            size={18}
            weight='bold'
          />
        ),
      });
      return;
    }

    try {
      await updateInventoryItemStatus(inventoryId, characterId, targetIsActive, amount);
      onInventoryChanged();

      notifications.show({
        title: targetIsActive ? 'Item ausgerüstet' : 'Item abgelegt',
        message: `Das Item wurde erfolgreich ins ${targetIsActive ? 'aktive' : 'inaktive'} Inventar verschoben.`,
        color: 'gold.4',
        icon: (
          <Check
            size={18}
            weight='bold'
          />
        ),
      });
    } catch (error) {
      console.error(error);

      notifications.show({
        title: 'Fehler aufgetreten',
        message: 'Fehler beim Verschieben des Items.',
        color: 'error.5',
        icon: (
          <X
            size={18}
            weight='bold'
          />
        ),
      });
    }
  };

  const handleDropItem = async (inventoryId: number, amount: number) => {
    try {
      await deleteInventoryItem(inventoryId, characterId, amount);
      onInventoryChanged();
      notifications.show({
        title: 'Item weggeworfen',
        message: `Das Item wurde erfolgreich aus dem Inventar gelöscht`,
        color: 'gold.4',
        icon: (
          <Check
            size={18}
            weight='bold'
          />
        ),
      });
    } catch (error) {
      console.error(error);
      notifications.show({
        title: 'Fehler aufgetreten',
        message: 'Fehler beim Wegwerfen des Items.',
        color: 'error.5',
        icon: (
          <X
            size={18}
            weight='bold'
          />
        ),
      });
    }
  };

  const rows = filteredData.map(item => {
    const rarityValue = item.rarity as RarityEnumType;
    return (
      <Table.Tr key={item.inventoryId}>
        <Table.Td
          align='left'
          fw={500}
        >
          {item.name}
        </Table.Td>
        <Table.Td>{mapMaterialTypeEnumToGerman(item.type as any) || item.type}</Table.Td>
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
            autoContrast
            color={mapRarityEnumToColor(rarityValue)}
          >
            {mapRarityEnumToGerman(rarityValue) || item.rarity}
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
    );
  });

  const getModalData = (item: AnyInventoryItemType | null): ModalDataType | null => {
    if (!item) return null;
    const rarityValue = item.rarity as RarityEnumType;

    return {
      id: item.inventoryId,
      name: item.name,
      itemType: mapMaterialTypeEnumToGerman(item.type as any) || item.type,
      rarity: mapRarityEnumToGerman(rarityValue) || item.rarity,
      rarityColor: mapRarityEnumToColor(rarityValue),
      quantity: item.quantity,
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
        onEquip={(id, amount) => handleToggleActive(id, true, amount)}
        onUnequip={(id, amount) => handleToggleActive(id, false, amount)}
        onDrop={(id, amount) => handleDropItem(id, amount)}
      />
    </>
  );
};
