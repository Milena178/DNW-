/* eslint-disable check-file/filename-naming-convention */
import type { Dispatch, SetStateAction } from 'react';
import { useAbilitiesSelection } from '../contexts/AbilitiesSelectionContext';
import { Stack, Text } from '@mantine/core';
import { StyledDivider } from '../components/global/styledDivider/StyledDivider';

export const useSubAbilitiesExtraPoints = (
  mainAbilityExtraPoints: Record<string, number>,
  setMainAbilityExtraPoints: Dispatch<SetStateAction<Record<string, number>>>,
  subAbilityExtraPoints: Record<string, number>,
  setSubAbilityExtraPoints: Dispatch<SetStateAction<Record<string, number>>>
) => {
  const { init } = useAbilitiesSelection();
  const { pointsForMainAbilities, pointsForSubAbilities } = init;

  const getTotalUsedMainExtraPoints = () => {
    return Object.values(mainAbilityExtraPoints).reduce((sum, val) => sum + val, 0);
  };

  const getTotalUsedSubExtraPoints = () => {
    return Object.values(subAbilityExtraPoints).reduce((sum, val) => sum + val, 0);
  };

  const canAddMainPoint = () => {
    if (pointsForMainAbilities === null) return false;

    return getTotalUsedMainExtraPoints() < pointsForMainAbilities;
  };

  const canAddSubPoint = () => {
    if (pointsForSubAbilities === null) return false;

    return getTotalUsedSubExtraPoints() < pointsForSubAbilities;
  };

  const canRemoveMainPoint = (abilityName: string) => {
    if (getTotalUsedMainExtraPoints() === 0) return false;

    return (mainAbilityExtraPoints[abilityName] ?? 0) > 0;
  };

  const canRemoveSubPoint = (abilityName: string) => {
    if (getTotalUsedSubExtraPoints() === 0) return false;

    return (subAbilityExtraPoints[abilityName] ?? 0) > 0;
  };

  const addPoint = (level: 'sub' | 'main', name: string) => {
    if (level === 'main') {
      if (!canAddMainPoint()) return;

      setMainAbilityExtraPoints(prev => ({
        ...prev,
        [name]: (prev[name] ?? 0) + 1,
      }));
    } else if (level === 'sub') {
      if (!canAddSubPoint()) return;

      setSubAbilityExtraPoints(prev => ({
        ...prev,
        [name]: (prev[name] ?? 0) + 1,
      }));
    }
  };

  const removePoint = (level: 'sub' | 'main', name: string) => {
    if (level === 'main') {
      if (!canRemoveMainPoint(name)) return;

      setMainAbilityExtraPoints(prev => ({
        ...prev,
        [name]: Math.max(0, (prev[name] ?? 0) - 1),
      }));
    } else if (level === 'sub') {
      if (!canRemoveSubPoint(name)) return;

      setSubAbilityExtraPoints(prev => ({
        ...prev,
        [name]: Math.max(0, (prev[name] ?? 0) - 1),
      }));
    }
  };

  const InfoBox = () => {
    return (
      <>
        <StyledDivider />
        <Stack
          justify='space-between'
          align='flex-start'
          gap='sm'
          my='md'
        >
          <Text size='sm'>
            <strong>Benutzte Punkte für Oberkategorien:</strong>{' '}
            {init.pointsForMainAbilities === null
              ? 'Unendlich'
              : `${getTotalUsedMainExtraPoints()} / ${init.pointsForMainAbilities}`}
          </Text>

          <Text size='sm'>
            <strong>Benutzte Punkte für Unterkategorien:</strong>{' '}
            {init.pointsForSubAbilities === null
              ? 'Unendlich'
              : `${getTotalUsedSubExtraPoints()} / ${init.pointsForSubAbilities}`}
          </Text>
        </Stack>
        <StyledDivider />
      </>
    );
  };

  return {
    InfoBox,
    addPoint,
    removePoint,
  } as const;
};
