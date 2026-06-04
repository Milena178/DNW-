import {
  Card,
  Table,
  Text,
  TextInput,
  Badge,
  Group,
  ActionIcon,
  Popover,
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

type BasicStatPopoverProps = {
  currentValue: number;
  // eslint-disable-next-line no-unused-vars
  onChange: (newValue: number) => void;
};

export const BasicStatPopover = ({ currentValue, onChange }: BasicStatPopoverProps) => {
  const [selectedNumber, setSelectedNumber] = useState(0);

  return (
    <Popover
      position='top'
      withArrow
    >
      <Popover.Target>
        <Text style={{ cursor: 'pointer' }}>{currentValue}</Text>
      </Popover.Target>
      <Popover.Dropdown>
        <Group>
          <NumberInput
            allowNegative={false}
            allowLeadingZeros={false}
            min={0}
            value={selectedNumber}
            onChange={e => setSelectedNumber(typeof e === 'string' ? 0 : e)}
          />
          <ActionIcon
            variant='subtle'
            color='green'
            onClick={() => onChange(currentValue + selectedNumber)}
          >
            <PlusCircleIcon size='32px' />
          </ActionIcon>
          <ActionIcon
            variant='subtle'
            color='red'
            onClick={() => onChange(currentValue - selectedNumber)}
          >
            <MinusCircleIcon size='32px' />
          </ActionIcon>
        </Group>
      </Popover.Dropdown>
    </Popover>
  );
};

const initStartValues = (abilities: AbilitiesType): Record<string, number> => {
  const result: Record<string, number> = {};

  const traverse = (list: AbilitiesType) => {
    list.forEach(ability => {
      result[ability.name] = ability.stats.start;
      if (ability.subAbilities) traverse(ability.subAbilities);
    });
  };

  traverse(abilities);
  return result;
};

const initIncreaseValues = (abilities: AbilitiesType): Record<string, number> => {
  const result: Record<string, number> = {};

  const traverse = (list: AbilitiesType) => {
    list.forEach(ability => {
      result[ability.name] = ability.stats.increase ?? 0;
      if (ability.subAbilities) traverse(ability.subAbilities);
    });
  };

  traverse(abilities);
  return result;
};

const initTemporaryValues = (abilities: AbilitiesType): Record<string, number> => {
  const result: Record<string, number> = {};
  const traverse = (list: AbilitiesType) => {
    list.forEach(ability => {
      result[ability.name] = ability.stats.temporary ?? 0;
      if (ability.subAbilities) traverse(ability.subAbilities);
    });
  };
  traverse(abilities);
  return result;
};

export const CharacterAbilitiesTable = ({
  data,
  showSearchbar = false,
  extraButtons,
}: CharacterAbilitiesTableProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const [startValues, setStartValues] = useState<Record<string, number>>(() =>
    initStartValues(data ?? [])
  );

  const [increaseValues, setIncreaseValues] = useState<Record<string, number>>(() =>
    initIncreaseValues(data ?? [])
  );

  const [temporaryValues, setTemporaryValues] = useState<Record<string, number>>(() =>
    initTemporaryValues(data ?? [])
  );

  const handleStartChange = (abilityName: string, newValue: number) => {
    setStartValues(prev => ({ ...prev, [abilityName]: newValue }));
  };

  const handleIncreaseChange = (abilityName: string, newValue: number) => {
    setIncreaseValues(prev => ({ ...prev, [abilityName]: newValue }));
  };

  const handleTemporaryChange = (abilityName: string, newValue: number) => {
    setTemporaryValues(prev => ({ ...prev, [abilityName]: newValue }));
  };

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

  // These functions also add the main ability values to their sub abilities
  const calculateStart = (abilityName: string, parentAbilityName?: string) => {
    const ownStart = startValues[abilityName] ?? 0;

    const parentStart =
      parentAbilityName !== undefined ? (startValues[parentAbilityName] ?? 0) : 0;

    return ownStart + parentStart;
  };

  const calculateIncrease = (abilityName: string, parentAbilityName?: string) => {
    const ownIncrease = increaseValues[abilityName] ?? 0;

    const parentIncrease =
      parentAbilityName !== undefined ? (increaseValues[parentAbilityName] ?? 0) : 0;

    return ownIncrease + parentIncrease;
  };

  const calculateTemporary = (abilityName: string, parentAbilityName?: string) => {
    const ownTemporary = temporaryValues[abilityName] ?? 0;

    const parentTemporary =
      parentAbilityName !== undefined ? (temporaryValues[parentAbilityName] ?? 0) : 0;

    return ownTemporary + parentTemporary;
  };

  const calculateTotal = (abilityName: string, parentAbilityName?: string) => {
    return (
      calculateStart(abilityName, parentAbilityName) +
      calculateIncrease(abilityName, parentAbilityName) +
      calculateTemporary(abilityName, parentAbilityName)
    );
  };

  const renderAbilityRows = (
    ability: AbilitiesType[number],
    isSubAbility: boolean = false,
    parentAbilityName?: string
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
          <BasicStatPopover
            currentValue={startValues[ability.name] ?? 0}
            onChange={newValue => handleStartChange(ability.name, newValue)}
          />
        </Table.Td>

        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles['parentCell']}
        >
          <BasicStatPopover
            currentValue={increaseValues[ability.name] ?? 0}
            onChange={newValue => handleIncreaseChange(ability.name, newValue)}
          />
        </Table.Td>

        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles['parentCell']}
        >
          <Badge variant='light'>{calculateTotal(ability.name, parentAbilityName)}</Badge>
        </Table.Td>
        <Table.Td
          align='center'
          className={isSubAbility ? '' : styles.parentCell}
        >
          <BasicStatPopover
            currentValue={temporaryValues[ability.name] ?? 0}
            onChange={newValue => handleTemporaryChange(ability.name, newValue)}
          />
        </Table.Td>
      </Table.Tr>,
    ];

    if (ability.subAbilities) {
      ability.subAbilities.forEach(subAbility => {
        rows.push(...renderAbilityRows(subAbility, true, ability.name));
      });
    }

    return rows;
  };

  return (
    <>
      <Group
        mb='xl'
        align='center'
      >
        <LightbulbFilamentIcon
          size={32}
          weight='duotone'
          color='var(--mantine-color-gold-6)'
        />
        <Title
          order={2}
          style={{ fontFamily: 'var(--mantine-font-family-headings)' }}
        >
          Fähigkeiten
        </Title>
      </Group>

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

      <Card className={styles['table-wrapper']}>
        <Table
          className='table'
          highlightOnHover
        >
          <Table.Thead className='table-header'>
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
                  <Text c='dimmed'>Keine Fähigkeiten gefunden</Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Card>
    </>
  );
};
