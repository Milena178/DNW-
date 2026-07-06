import { useState, type Dispatch, type SetStateAction } from 'react';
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
import { mapMainAbilitiesToGerman } from '@shared/index';
import { useAbilitiesDnD } from '../../../hooks/useAbilitiesDnD';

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
  const { init } = useAbilitiesSelection();
  const {
    dragHandler,
    handleAssignedDragStart,
    handleAbilityChange,
    getAvailableAbilities,
    getRollByIdx,
    setRollStates,
    unassigned,
    draggedRoll,
    dragOverIdx,
  } = useAbilitiesDnD(assignments, setAssignments);

  const totalAmountOfRerolls = init.rerolls ?? 0;
  const [amountRerolls, setAmountRerolls] = useState<number>(totalAmountOfRerolls);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalRollIdx, setModalRollIdx] = useState<number | null>(null);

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
                prev.map(roll =>
                  roll.idx === modalRollIdx ? { ...roll, value: newValue } : roll
                )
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
          verfügbare Rerolls {amountRerolls} / {totalAmountOfRerolls}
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
            onDragStart={() => dragHandler.onDragStart(rollIdx)}
            onDragEnd={dragHandler.onDragEnd}
            tabIndex={0}
            aria-label={`Würfelwert ${getRollByIdx(rollIdx)}`}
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
              dragHandler.onDragOver(idx);
            }}
            onDragLeave={dragHandler.onDragLeave}
            onDrop={() => dragHandler.onDrop(idx)}
          >
            <Select
              placeholder='Select an ability'
              data={getAvailableAbilities(idx).map(ability => ({
                value: ability,
                label: mapMainAbilitiesToGerman(ability),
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
                onDragEnd={dragHandler.onDragEnd}
                tabIndex={0}
                aria-label={`Zugewiesener Würfelwert ${getRollByIdx(assignment.rollIdx)}`}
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
                bd='1px solid grey'
                bdrs='md'
                p='0.25rem 0.5rem'
                c='dimmed'
                size='sm'
              >
                Drop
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

      <div className={styles['button-wrapper']}>
        <Tooltip
          label='Weiter zu Fähigkeiten anpassen'
          withArrow
        >
          <ActionIcon
            onClick={() => {
              changeFormState('sub');
            }}
            size={'input-md'}
            styles={{
              root: {
                backgroundColor: 'var(--mantine-color-gold-4)',
                color: 'var(--mantine-color-navy-9)',
              },
            }}
          >
            <ArrowRightIcon size={32} />
          </ActionIcon>
        </Tooltip>
      </div>
    </>
  );
};
