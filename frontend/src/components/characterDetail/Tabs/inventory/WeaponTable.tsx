import { Card, Table, ActionIcon, Badge, Text, Group } from '@mantine/core';
import { Info } from '@phosphor-icons/react';
import styles from './SharedInventoryTable.module.css';
import { useState } from 'react';
import { ItemInfoModal, type ModalDataType } from './ItemInfoModal';

export type WeaponItemType = {
  id: string;
  name: string;
  type: 'Nahkampf' | 'Fernkampf' | 'Schild' | 'Munition' | 'Zubehör';
  combatValue: string;
  effects: string[];
  effectDescription?: string;
  range: number;
  quantity: number;
  rarity: string;
  space: number;
  description?: string;
};

type WeaponTableProps = {
  isActive: boolean;
  searchQuery?: string;
};

export const WeaponTable = ({ isActive, searchQuery = '' }: WeaponTableProps) => {
  const [selectedItem, setSelectedItem] = useState<WeaponItemType | null>(null);

  const dummyData: WeaponItemType[] = isActive
    ? [
        {
          id: '1',
          name: 'Flammenschwert',
          type: 'Nahkampf',
          combatValue: '1d8 + 2',
          effects: ['Feuermagie'],
          effectDescription:
            'Feuermagiekristall: Schaden von Feuermagie *1,1. Zauber können Brennen auf Zauberlevel verursachen.',
          range: 0,
          quantity: 1,
          rarity: 'Rar',
          space: 5,
        },
        {
          id: '2',
          name: 'Rundschild',
          type: 'Schild',
          combatValue: '+4 Blocken',
          effects: [],
          range: 0,
          quantity: 1,
          rarity: 'Gewöhnlich',
          space: 3,
        },
        {
          id: '3',
          name: 'Eisenpfeile',
          type: 'Munition',
          combatValue: '8d50 + 202',
          effects: [],
          range: 0,
          quantity: 12,
          rarity: 'Gewöhnlich',
          space: 2,
        },
      ]
    : [
        {
          id: '4',
          name: 'Runenbogen',
          type: 'Fernkampf',
          combatValue: '2',
          effects: ['Luftmagie'],
          effectDescription:
            'Luftmagiekristall: erhält 10% weniger Schaden von Luftmagie. Kann kleine Projektile blocken.',
          range: 20,
          quantity: 1,
          rarity: 'Rar',
          space: 4,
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
      <Table.Td fw={500}>
        {item.name}
        <Text
          size='xs'
          c='dimmed'
        >
          {item.type}
        </Text>
      </Table.Td>
      <Table.Td>{item.combatValue}</Table.Td>
      <Table.Td>
        {item.effects.length > 0 ? (
          <Group gap='xs'>
            {item.effects.map(effect => (
              <Badge
                key={effect}
                variant='light'
                color='navy'
                size='sm'
              >
                {effect}
              </Badge>
            ))}
          </Group>
        ) : (
          '-'
        )}
      </Table.Td>
      <Table.Td align='center'>{item.range}</Table.Td>
      <Table.Td align='center'>{item.quantity}</Table.Td>
      <Table.Td>
        <Badge
          variant='light'
          color='darkblue'
        >
          {item.rarity}
        </Badge>
      </Table.Td>
      {!isActive && <Table.Td>{item.space ?? 0}</Table.Td>}
      <Table.Td ta='right'>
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

  const getModalData = (item: WeaponItemType | null): ModalDataType | null => {
    if (!item) return null;

    const effectsBadges =
      item.effects.length > 0 ? (
        <Group
          gap='xs'
          justify='flex-end'
        >
          {item.effects.map(effect => (
            <Badge
              key={effect}
              variant='light'
              color='navy'
              size='sm'
            >
              {effect}
            </Badge>
          ))}
        </Group>
      ) : (
        '-'
      );

    let finalDescription = item.description || '';
    if (item.effectDescription) {
      finalDescription = finalDescription
        ? `${finalDescription}\n\nEffekte & Regeln:\n${item.effectDescription}`
        : item.effectDescription;
    }
    return {
      id: item.id,
      name: item.name,
      itemType: `Ausrüstung (${item.type})`,
      rarity: item.rarity,
      attributes: [
        { label: 'Kampfwert', value: item.combatValue },
        { label: 'Reichweite', value: item.range },
        { label: 'Menge', value: item.quantity },
        { label: 'Effekte', value: effectsBadges },
        { label: 'Benötigter Platz', value: item.space ?? 0 },
      ],
      description: finalDescription,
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
              <Table.Th>Ausrüstung</Table.Th>
              <Table.Th>Kampfwert</Table.Th>
              <Table.Th>Effekte</Table.Th>
              <Table.Th>Reichweite</Table.Th>
              <Table.Th>Menge</Table.Th>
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
