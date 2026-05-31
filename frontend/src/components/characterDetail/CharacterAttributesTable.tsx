import {
  Card,
  Table,
  Text,
  TextInput,
  Badge,
  Group,
  ActionIcon,
  Popover,
  Stack,
  NumberInput,
  Title,
} from '@mantine/core';
import { useState, useMemo, type ReactNode } from 'react';
import styles from './CharacterAttributesTable.module.css';
import {
  LightbulbFilamentIcon,
  MagnifyingGlass,
  MinusCircleIcon,
  PlusCircleIcon,
} from '@phosphor-icons/react';
import { mapMainAbilitiesToGerman, mapSubAbilitiesToGerman } from '@shared/index';

export type AbilitiesType = Array<{
  name: string;
  stats: { start: number; increase?: number; temporary?: number };
  subAbilities?: AbilitiesType;
}>;

type CharacterAbilitiesTableProps = {
  data?: AbilitiesType;
  showSearchbar?: boolean;
  extraButtons?: {
    // eslint-disable-next-line no-unused-vars
    removeFunc: (level: 'sub' | 'main', name: string) => void;
    // eslint-disable-next-line no-unused-vars
    addFunc: (level: 'sub' | 'main', name: string) => void;
    mainExtraPoints: Record<string, number>;
    subExtraPoints: Record<string, number>;
  };
};

export const CharacterAbilitiesTable = ({
  data,
  showSearchbar = false,
  extraButtons,
}: CharacterAbilitiesTableProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [value, setValue] = useState<number>(0);

  const filteredAbilities = useMemo(() => {
    const query = searchQuery.toLowerCase();

    const filterAbilities = (
      abilities: AbilitiesType,
      isSubAbility: boolean = false
    ): AbilitiesType => {
      return abilities
        ?.filter(ability => {
          const translatedName = isSubAbility
            ? mapSubAbilitiesToGerman(ability.name)
            : mapMainAbilitiesToGerman(ability.name);

          const matchesQuery =
            translatedName.toLowerCase().includes(query) ||
            ability.name.toLowerCase().includes(query);

          const hasMatchingSubAbilities =
            ability.subAbilities &&
            filterAbilities(ability.subAbilities, true)?.length > 0;

          return matchesQuery || hasMatchingSubAbilities;
        })
        .map(ability => ({
          ...ability,
          subAbilities: ability.subAbilities
            ? filterAbilities(ability.subAbilities, true)
            : undefined,
        }));
    };

    return filterAbilities(data!);
  }, [searchQuery, data]);

  const calculateTotal = (stats: {
    start: number;
    increase?: number;
    temporary?: number;
  }) => {
    return stats.start + (stats.increase || 0) + (stats.temporary || 0) + value;
  };

  const renderAbilityRows = (
    ability: AbilitiesType[number],
    isSubAbility: boolean = false
  ): ReactNode[] => {
    const translatedName = isSubAbility
      ? mapSubAbilitiesToGerman(ability.name)
      : mapMainAbilitiesToGerman(ability.name);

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
          {extraButtons ? (
            <Group justify='space-between'>
              {translatedName}

              <Group gap='xs'>
                <ActionIcon
                  variant='subtle'
                  color='green'
                  onClick={() =>
                    extraButtons.addFunc(isSubAbility ? 'sub' : 'main', ability.name)
                  }
                >
                  <PlusCircleIcon size='16px' />
                </ActionIcon>

                <ActionIcon
                  variant='subtle'
                  color='red'
                  onClick={() =>
                    extraButtons.removeFunc(isSubAbility ? 'sub' : 'main', ability.name)
                  }
                >
                  <MinusCircleIcon size='16px' />
                </ActionIcon>
              </Group>
            </Group>
          ) : (
            translatedName
          )}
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
          {ability.stats.increase ? ability.stats.increase : '-'}
        </Table.Td>

        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles['parentCell']}
        >
          <Badge variant='light'>{calculateTotal(ability.stats)}</Badge>
        </Table.Td>

        {/* <Table.Td
          align='center'
          className={isSubAbility ? '' : styles.parentCell}
        >
          {ability.stats.temporary ?? '-'}
        </Table.Td> */}
        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles.parentCell}
        >
          <BasicStatPopover
            value={value}
            abilityName={ability.name}
            initialValue={ability.stats.temporary ?? 0}
          />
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

  type BasicStatPopoverProps = {
    value: number;
    abilityName: string;
    initialValue: number;
  };

  const BasicStatPopover = ({ value, abilityName }: BasicStatPopoverProps) => {
    const [selectedNumber, setSelectedNumber] = useState(0);

    return (
      <Popover
        position='top'
        withArrow
      >
        <Popover.Target>
          <Stack className={styles['basic-stat-target']}>
            <Text className={styles['stat-label']}>
              {abilityName === 'spell casting' ? value : 0}
            </Text>
          </Stack>
        </Popover.Target>

        <Popover.Dropdown>
          <Group>
            <NumberInput
              allowNegative={false}
              allowLeadingZeros={false}
              min={0}
              value={selectedNumber}
              onChange={e => {
                const val = e.valueOf();
                setSelectedNumber(typeof val === 'string' ? 0 : val);
              }}
            />

            <ActionIcon
              variant='subtle'
              color='green'
              onClick={() => {
                setValue(prev => prev + selectedNumber);
              }}
            >
              <PlusCircleIcon size='32px' />
            </ActionIcon>

            <ActionIcon
              variant='subtle'
              color='red'
              onClick={() => {
                setValue(prev => prev - selectedNumber);
              }}
            >
              <MinusCircleIcon size='32px' />
            </ActionIcon>
          </Group>
        </Popover.Dropdown>
      </Popover>
    );
  };

  return (
    <>
      <Group
        mb='xl'
        align='center'
      >
        <ActionIcon
          variant='transparent'
          color='gold'
          size='xl'
        >
          <LightbulbFilamentIcon
            size={32}
            weight='duotone'
          />
        </ActionIcon>

        <Title
          order={2}
          style={{
            fontFamily: 'var(--mantine-font-family-headings)',
          }}
        >
          Fähigkeiten
        </Title>
      </Group>

      <Card className={styles['table-card-wrapper']}>
        {showSearchbar && (
          <TextInput
            className='textInput'
            placeholder='nach Fähigkeiten suchen...'
            value={searchQuery}
            onChange={e => setSearchQuery(e.currentTarget.value)}
            leftSection={<MagnifyingGlass size={16} />}
            mb='md'
          />
        )}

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
            {filteredAbilities?.length > 0 ? (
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
    </>
  );
};
