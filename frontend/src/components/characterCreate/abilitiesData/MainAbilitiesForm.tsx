import { useState, type Dispatch, type SetStateAction, useEffect } from 'react';
import {
  ActionIcon,
  Button,
  Group,
  Modal,
  Paper,
  Select,
  Text,
  Tooltip,
} from '@mantine/core';
import styles from './AbilitiesCharacterForm.module.css';
import { useAbilitiesSelection } from '../../../contexts/AbilitiesSelectionContext';
import { ArrowRightIcon } from '@phosphor-icons/react';

const MAIN_ABILITIES = [
  'willpower',
  'intelligence',
  'charisma',
  'initiative',
  'dexterity',
  'strength',
  'resistance',
  'agility',
  'ballistic skills',
  'combat skills',
  'spell casting',
];

type AbilityAssignment = {
  id: string;
  ability: string | null;
  rollIdx: number | null;
  modifier: number;
  total: number | null;
};

type MainAbilitiesFormProps = {
  changeFormState: Dispatch<SetStateAction<'main' | 'sub'>>;
  assignments: AbilityAssignment[];
  setAssignments: Dispatch<SetStateAction<AbilityAssignment[]>>;
};

export const MainAbilitiesForm = ({
  changeFormState,
  assignments,
  setAssignments,
}: MainAbilitiesFormProps) => {
  const abilitiesData = useAbilitiesSelection();
  const { rolls } = abilitiesData;

  const totalRerolls = abilitiesData.init.rerolls ?? 0;
  const [amountRerolls, setAmountRerolls] = useState<number>(totalRerolls);

  const modifiers = abilitiesData.init.modifier;
  const modifierArray = Object.entries(modifiers || {}).flatMap(([key, value]) =>
    value != null ? Array(value).fill(Number(key)) : []
  );

  // Each roll is { idx, value }
  const [rollStates, setRollStates] = useState<{ idx: number; value: number }[]>(
    rolls.map((value, idx) => ({ idx, value }))
  );

  // Initialize assignments on first render if empty
  useEffect(() => {
    if (assignments.length === 0) {
      setAssignments(
        Array(MAIN_ABILITIES.length)
          .fill(null)
          .map((_, idx) => ({
            id: `assignment-${idx}`,
            ability: null,
            rollIdx: null,
            modifier: modifierArray[idx] || 0,
            total: modifierArray[idx] || 0,
          }))
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // unassigned: array of roll idx
  const [unassigned, setUnassigned] = useState<number[]>(rollStates.map(r => r.idx));
  // draggedRoll: roll idx or null
  const [draggedRoll, setDraggedRoll] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalRollIdx, setModalRollIdx] = useState<number | null>(null);

  const getRollByIdx = (idx: number) => rollStates.find(r => r.idx === idx)?.value;

  const getSelectedAbilities = () => {
    return assignments
      .map(a => a.ability)
      .filter((ability): ability is string => ability !== null);
  };

  // Get available abilities for a slot (excluding already selected ones)
  const getAvailableAbilities = (currentSlotIdx: number) => {
    const selectedAbilities = getSelectedAbilities();
    const currentAbility = assignments[currentSlotIdx].ability;

    return MAIN_ABILITIES.filter(
      ability => !selectedAbilities.includes(ability) || ability === currentAbility
    );
  };

  // Drag handlers
  const onDragStart = (rollIdx: number) => setDraggedRoll(rollIdx);
  const onDragEnd = () => setDraggedRoll(null);
  const onDragOver = (idx: number) => setDragOverIdx(idx);
  const onDragLeave = () => setDragOverIdx(null);

  const onDrop = (idx: number) => {
    if (draggedRoll == null) return;

    setUnassigned(prev => prev.filter(ridx => ridx !== draggedRoll));
    setAssignments(prev => {
      const newArr = [...prev];
      // Remove this roll from any previous assignment
      newArr.forEach(a => {
        if (a.rollIdx === draggedRoll) {
          a.rollIdx = null;
          a.total = a.modifier;
        }
      });

      const { modifier } = newArr[idx];
      newArr[idx].rollIdx = draggedRoll;
      newArr[idx].total = modifier + (getRollByIdx(draggedRoll) ?? 0);

      return newArr;
    });

    setDraggedRoll(null);
    setDragOverIdx(null);
  };

  // Allow re-dragging from assigned slot
  const handleAssignedDragStart = (idx: number) => {
    const rollIdx = assignments[idx].rollIdx;
    if (rollIdx == null) return;

    setDraggedRoll(rollIdx);
    setAssignments(prev => {
      const newArr = [...prev];
      newArr[idx].rollIdx = null;
      newArr[idx].total = newArr[idx].modifier;

      return newArr;
    });

    setUnassigned(prev => [...prev, rollIdx]);
  };

  // Handle ability selection from dropdown
  const handleAbilityChange = (idx: number, ability: string | null) => {
    setAssignments(prev => {
      const newArr = [...prev];
      newArr[idx].ability = ability;

      return newArr;
    });
  };

  return (
    <>
      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title='Reroll Value'
        centered
      >
        <Group justify='space-between'>
          <Text
            size='lg'
            fw={600}
          >
            Aktueller Würfelwert:{' '}
            {modalRollIdx !== null ? getRollByIdx(modalRollIdx) : ''}
          </Text>

          <Button
            onClick={() => {
              if (modalRollIdx === null) return;

              const newValue = Math.floor(Math.random() * 20) + 1;
              setRollStates(prev =>
                prev.map(r => (r.idx === modalRollIdx ? { ...r, value: newValue } : r))
              );
              setAmountRerolls(prev => prev - 1);
              setModalOpen(false);
            }}
            color='blue'
          >
            Reroll
          </Button>
        </Group>
      </Modal>

      <Group>
        <p>
          verfügbare Rerolls {amountRerolls} / {totalRerolls}
        </p>
      </Group>

      <div className={styles['rolls-list']}>
        {unassigned.map(rollIdx => (
          <Paper
            key={rollIdx}
            className={
              styles['roll-chip'] +
              (draggedRoll === rollIdx ? ' ' + styles['dragging'] : '')
            }
            draggable
            onDragStart={() => onDragStart(rollIdx)}
            onDragEnd={onDragEnd}
            tabIndex={0}
            aria-label={`Roll value ${getRollByIdx(rollIdx)}`}
            onContextMenu={e => {
              e.preventDefault();
              if (amountRerolls === 0) return;

              setModalRollIdx(rollIdx);
              setModalOpen(true);
            }}
          >
            {getRollByIdx(rollIdx)}
          </Paper>
        ))}
      </div>

      <div className={styles['abilities-grid']}>
        {assignments.map((assignment, idx) => (
          <div
            key={idx}
            className={
              styles['ability-slot'] +
              (dragOverIdx === idx ? ' ' + styles['drag-over'] : '')
            }
            onDragOver={e => {
              e.preventDefault();
              onDragOver(idx);
            }}
            onDragLeave={onDragLeave}
            onDrop={() => onDrop(idx)}
          >
            <Select
              label='Main Ability'
              placeholder='Select an ability'
              data={getAvailableAbilities(idx).map(ability => ({
                value: ability,
                label: ability.charAt(0).toUpperCase() + ability.slice(1),
              }))}
              value={assignment.ability}
              onChange={value => handleAbilityChange(idx, value)}
              searchable
              clearable
            />

            {assignment.rollIdx != null ? (
              <Paper
                className={styles['roll-chip']}
                draggable
                onDragStart={() => handleAssignedDragStart(idx)}
                onDragEnd={onDragEnd}
                tabIndex={0}
                aria-label={`Assigned roll value ${getRollByIdx(assignment.rollIdx)}`}
                onContextMenu={e => {
                  e.preventDefault();
                  setModalRollIdx(assignment.rollIdx);
                  setModalOpen(true);
                }}
              >
                {getRollByIdx(assignment.rollIdx)}
              </Paper>
            ) : (
              <Text
                c='dimmed'
                size='sm'
              >
                Drop roll here
              </Text>
            )}

            <Text>{`+ ${assignments[idx].modifier}`}</Text>

            <Text
              fw='bolder'
              size='xl'
            >{`${assignments[idx].total}`}</Text>
          </div>
        ))}
      </div>

      <Tooltip
        label='Weiter zu Nebenfähigkeiten'
        withArrow
      >
        <ActionIcon
          onClick={() => {
            changeFormState('sub');
          }}
          size={'input-md'}
          mr={32}
        >
          <ArrowRightIcon size={32} />
        </ActionIcon>
      </Tooltip>
    </>
  );
};
