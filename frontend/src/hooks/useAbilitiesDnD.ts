import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { useAbilitiesSelection } from '../contexts/AbilitiesSelectionContext';
import type { AbilityAssignment } from '../components/characterCreate/abilitiesData/SubAbilitiesForm';
import { mainAbilitiesEnumSchema } from '@shared/index';

const NUMBER_OF_MAIN_ABILITIES = mainAbilitiesEnumSchema.options.length;

export const useAbilitiesDnD = (
  assignments: AbilityAssignment[],
  setAssignments: Dispatch<SetStateAction<AbilityAssignment[]>>
) => {
  const { init, rolls } = useAbilitiesSelection();

  const [rollStates, setRollStates] = useState<{ idx: number; value: number }[]>(
    rolls.map((value, idx) => ({ idx, value }))
  );
  const [unassigned, setUnassigned] = useState<number[]>(
    rollStates.map(roll => roll.idx)
  );

  const [draggedRoll, setDraggedRoll] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  const modifierArray = Object.entries(init.modifier || {}).flatMap(([key, value]) =>
    value != null ? Array(value).fill(Number(key)) : []
  );

  useEffect(() => {
    if (assignments.length === 0) {
      setAssignments(
        Array(NUMBER_OF_MAIN_ABILITIES)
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
  }, []);

  const getRollByIdx = (idx: number) => rollStates.find(r => r.idx === idx)?.value;

  const getSelectedAbilities = () => {
    return assignments
      .map(a => a.ability)
      .filter((ability): ability is string => ability !== null);
  };

  const getAvailableAbilities = (currentSlotIdx: number) => {
    const selectedAbilities = getSelectedAbilities();
    const currentAbility = assignments[currentSlotIdx].ability;

    return mainAbilitiesEnumSchema.options.filter(
      ability => !selectedAbilities.includes(ability) || ability === currentAbility
    );
  };

  const onDragStart = (rollIdx: number) => setDraggedRoll(rollIdx);
  const onDragEnd = () => setDraggedRoll(null);
  const onDragOver = (idx: number) => setDragOverIdx(idx);
  const onDragLeave = () => setDragOverIdx(null);

  const onDrop = (idx: number) => {
    if (draggedRoll == null) return;

    setUnassigned(prev => prev.filter(ridx => ridx !== draggedRoll));
    setAssignments(prev => {
      const newArr = [...prev];

      // we need to remove the roll from any previous assignment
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

  const handleAbilityChange = (idx: number, ability: string | null) => {
    setAssignments(prev => {
      const newArr = [...prev];
      newArr[idx].ability = ability;

      return newArr;
    });
  };

  return {
    dragHandler: { onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop },
    handleAssignedDragStart,
    handleAbilityChange,
    getAvailableAbilities,
    getRollByIdx,
    setRollStates,
    unassigned,
    draggedRoll,
    dragOverIdx,
  } as const;
};
