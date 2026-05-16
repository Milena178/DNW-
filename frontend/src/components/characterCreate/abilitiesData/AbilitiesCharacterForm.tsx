import { Card, Paper, Text, Button, Title, Modal, Group } from '@mantine/core';
import { useState } from 'react';
import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateContext';
import styles from './AbilitiesCharacterForm.module.css';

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

export const AbilitiesCharacterForm = () => {
  const form = useCharacterCreateFormContext();
  const rolls = form.values.abilitiesData?.rolls || [];

  const totalRerolls = form.values.abilitiesData?.init[0].rerolls ?? 0;
  const [amountRerolls, setAmountRerolls] = useState<number>(totalRerolls);

  // Each roll is { idx, value }
  const [rollStates, setRollStates] = useState<{ idx: number; value: number }[]>(
    rolls.map((value, idx) => ({ idx, value }))
  );
  // assignments: array of roll idx or null
  const [assignments, setAssignments] = useState<(number | null)[]>(
    Array(MAIN_ABILITIES.length).fill(null)
  );
  // unassigned: array of roll idx
  const [unassigned, setUnassigned] = useState<number[]>(rollStates.map(r => r.idx));
  // draggedRoll: roll idx or null
  const [draggedRoll, setDraggedRoll] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalRollIdx, setModalRollIdx] = useState<number | null>(null);

  const getRollByIdx = (idx: number) => rollStates.find(r => r.idx === idx)?.value;

  // Reset assignments
  const handleReset = () => {
    setAssignments(Array(MAIN_ABILITIES.length).fill(null));
    setUnassigned(rollStates.map(r => r.idx));
    setDraggedRoll(null);
    setDragOverIdx(null);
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
      // Remove this roll from any previous assignment
      const newArr = prev.map(v => (v === draggedRoll ? null : v));
      newArr[idx] = draggedRoll;
      return newArr;
    });
    setDraggedRoll(null);
    setDragOverIdx(null);
  };

  // Allow re-dragging from assigned slot
  const handleAssignedDragStart = (idx: number) => {
    const rollIdx = assignments[idx];
    if (rollIdx == null) return;
    setDraggedRoll(rollIdx);
    setAssignments(prev => {
      const newArr = [...prev];
      newArr[idx] = null;
      return newArr;
    });
    setUnassigned(prev => [...prev, rollIdx]);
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

      <Card
        withBorder
        shadow='sm'
        radius='md'
        p='xl'
        className={styles['form-card']}
      >
        <Title
          order={3}
          mb='md'
          ta='center'
        >
          Hauptfähigkeiten Werte zuweisen
        </Title>

        <Group>
          <p>
            verfügbare Rerolls {amountRerolls} / {totalRerolls}
          </p>
          <Button onClick={handleReset}>Reset</Button>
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
          {MAIN_ABILITIES.map((ability, idx) => (
            <div
              key={ability}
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
              <Text fw={600}>{ability}</Text>

              {assignments[idx] != null ? (
                <Paper
                  className={styles['roll-chip']}
                  draggable
                  onDragStart={() => handleAssignedDragStart(idx)}
                  onDragEnd={onDragEnd}
                  tabIndex={0}
                  aria-label={`Assigned roll value ${getRollByIdx(assignments[idx]!)}`}
                  onContextMenu={e => {
                    e.preventDefault();
                    setModalRollIdx(assignments[idx]!);
                    setModalOpen(true);
                  }}
                >
                  {getRollByIdx(assignments[idx]!)}
                </Paper>
              ) : (
                <Text
                  c='dimmed'
                  size='sm'
                >
                  Drop roll here
                </Text>
              )}
            </div>
          ))}
        </div>
      </Card>
    </>
  );
};
