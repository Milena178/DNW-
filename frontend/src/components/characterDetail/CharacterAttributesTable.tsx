import { Card, Table, Text, TextInput, Badge } from '@mantine/core';
import { useState, useMemo, type ReactNode } from 'react';
import styles from './CharacterAttributesTable.module.css';
import { StyledCard } from '../global/styledCard/StyledCard';

type AbilitiesType = Array<{
  name: string;
  stats: { start: number; increase?: number; temporary?: number };
  subAbilities?: AbilitiesType;
}>;

const ABILITIES_MOCK: AbilitiesType = [
  {
    name: 'Willenskraft',
    stats: { start: 43, increase: 30, temporary: 3 },
    subAbilities: [
      { name: 'Ausdauer', stats: { start: 76, increase: 14 } },
      { name: 'Körperbeherrschung', stats: { start: 76 } },
      { name: 'Besonnenheit', stats: { start: 76, increase: 4 } },
      { name: 'Zähmen', stats: { start: 76, increase: 30 } },
    ],
  },
  {
    name: 'Intelligenz',
    stats: { start: 44, increase: 26, temporary: 3 },
    subAbilities: [
      { name: 'Sprachkunde', stats: { start: 73 } },
      { name: 'Wissen (Tiere)', stats: { start: 73, increase: 10 } },
      { name: 'Wissen (Koch)', stats: { start: 73, increase: 30 } },
      { name: 'Naturkunde', stats: { start: 73, increase: 10 } },
    ],
  },
  {
    name: 'Charisma',
    stats: { start: 33, increase: 17, temporary: 3 },
    subAbilities: [
      { name: 'Feilschen', stats: { start: 53 } },
      { name: 'Tiere pflegen', stats: { start: 53, increase: 30 } },
      { name: 'Verführen', stats: { start: 63 } },
      { name: 'Singen', stats: { start: 53 } },
      { name: 'Anführen', stats: { start: 53 } },
      { name: 'Tauschen', stats: { start: 53 } },
    ],
  },
  {
    name: 'Initiave',
    stats: { start: 50, increase: 30, temporary: 3 },
    subAbilities: [
      { name: 'Schätzen', stats: { start: 83 } },
      { name: 'Orientierung', stats: { start: 93 } },
      { name: 'Spurenlesen', stats: { start: 83 } },
      { name: 'Wahrnehmung', stats: { start: 93, increase: 20 } },
    ],
  },
  {
    name: 'Geschick',
    stats: { start: 46, increase: 38, temporary: 3 },
    subAbilities: [
      { name: 'Handwerk (Rüstungsschmied)', stats: { start: 87, increase: 15 } },
      { name: 'Handwerk (Kochen)', stats: { start: 87, increase: 31 } },
      { name: 'Segeln', stats: { start: 89, increase: 4 } },
      { name: 'Musizieren (Flöte)', stats: { start: 87, increase: 20 } },
      { name: 'Reiten', stats: { start: 87, increase: 20 } },
    ],
  },
  {
    name: 'Stärke',
    stats: { start: 36, increase: 17, temporary: 3 },
    subAbilities: [
      { name: 'Einschüchtern', stats: { start: 56, increase: 1 } },
      { name: 'Foltern', stats: { start: 56, increase: 1 } },
    ],
  },
  {
    name: 'Widerstand',
    stats: { start: 35, increase: 30, temporary: 3 },
    subAbilities: [
      { name: 'Überleben', stats: { start: 68, increase: 32 } },
      { name: 'Zechen', stats: { start: 68 } },
    ],
  },
  {
    name: 'Gewandtheit',
    stats: { start: 53, increase: 45, temporary: 18 },
    subAbilities: [
      { name: 'Tanzen', stats: { start: 116 } },
      { name: 'Klettern', stats: { start: 116, increase: 15 } },
      { name: 'Ausweichen', stats: { start: 116, increase: 39 } },
      { name: 'Schleichen', stats: { start: 116, increase: 34 } },
    ],
  },
  {
    name: 'Ballistische Fähigkeiten',
    stats: { start: 58, increase: 40, temporary: 3 },
    subAbilities: [
      { name: 'Fernkampf (Kompositbogen)', stats: { start: 121, increase: 50 } },
      { name: 'Werfen', stats: { start: 101 } },
    ],
  },
  {
    name: 'Kampfgeschick',
    stats: { start: 25, temporary: 3 },
    subAbilities: [{ name: 'Freihand', stats: { start: 28 } }],
  },
  {
    name: 'Magie wirken',
    stats: { start: 44, increase: 35, temporary: 3 },
    subAbilities: [
      { name: 'Magiegespür', stats: { start: 82, increase: 1 } },
      { name: 'Magie wirken (Bestien)', stats: { start: 82, increase: 40 } },
    ],
  },
];

export function CharacterAbilitiesTable() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAbilities = useMemo(() => {
    const query = searchQuery.toLowerCase();

    const filterAbilities = (abilities: AbilitiesType): AbilitiesType => {
      return abilities
        .filter(ability => {
          const matchesQuery = ability.name.toLowerCase().includes(query);
          const hasMatchingSubAbilities =
            ability.subAbilities && filterAbilities(ability.subAbilities).length > 0;
          return matchesQuery || hasMatchingSubAbilities;
        })
        .map(ability => ({
          ...ability,
          subAbilities: ability.subAbilities
            ? filterAbilities(ability.subAbilities)
            : undefined,
        }));
    };

    return filterAbilities(ABILITIES_MOCK);
  }, [searchQuery]);

  const calculateTotal = (stats: {
    start: number;
    increase?: number;
    temporary?: number;
  }) => {
    const total = stats.start + (stats.increase || 0) + (stats.temporary || 0);
    return total;
  };

  const renderAbilityRows = (
    ability: (typeof ABILITIES_MOCK)[0],
    isSubAbility: boolean = false
  ): ReactNode[] => {
    const rows: ReactNode[] = [
      <Table.Tr
        key={ability.name}
        className={isSubAbility ? '' : styles['parentRow']}
      >
        <Table.Td
          align='left'
          className={isSubAbility ? '' : styles['parentCell']}
          style={{ paddingLeft: isSubAbility ? '2.5rem' : '1rem' }}
        >
          {ability.name}
        </Table.Td>

        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles['parentCell']}
        >
          {ability.stats.start}
        </Table.Td>

        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles['parentCell']}
        >
          {ability.stats.increase ?? '-'}
        </Table.Td>

        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles['parentCell']}
        >
          <Badge variant='light'>{calculateTotal(ability.stats)}</Badge>
        </Table.Td>

        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles.parentCell}
        >
          {ability.stats.temporary ?? '-'}
        </Table.Td>
      </Table.Tr>,
    ];

    if (ability.subAbilities) {
      ability.subAbilities.forEach(subAbility => {
        rows.push(...renderAbilityRows(subAbility, true));
      });
    }

    return rows;
  };

  return (
    <Card className={styles['table-card-wrapper']}>
      <TextInput
        className='textInput'
        placeholder='nach Fähigkeiten suchen...'
        value={searchQuery}
        onChange={e => setSearchQuery(e.currentTarget.value)}
      />

      <Table
        className='table'
        highlightOnHover
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th align='left'>Fähigkeit</Table.Th>
            <Table.Th>Anfangswert</Table.Th>
            <Table.Th>Steigerung</Table.Th>
            <Table.Th>Insgesamt</Table.Th>
            <Table.Th>Temporär</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {filteredAbilities.length > 0 ? (
            filteredAbilities.flatMap(ability => renderAbilityRows(ability))
          ) : (
            <Table.Tr>
              <Table.Td
                colSpan={5}
                align='center'
              >
                <Text c='dimmed'>No abilities found</Text>
              </Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </Card>
  );
}
