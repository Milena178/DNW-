import {
  ActionIcon,
  Group,
  Tooltip,
  Paper,
  Text,
  Stack,
  Overlay,
  Loader,
  Flex,
} from '@mantine/core';
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { useState, type Dispatch, type SetStateAction } from 'react';
import { useAbilitiesSelection } from '../../../contexts/AbilitiesSelectionContext';
import {
  CharacterAbilitiesTable,
  type AbilitiesType,
} from '../../characterDetail/CharacterAttributesTable';
import { createCharacter } from '../../../api/characterCreation';
import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateFormContext';
import { useNavigate } from 'react-router';

export type AbilityAssignment = {
  id: string;
  ability: string | null;
  rollIdx: number | null;
  modifier: number;
  total: number | null;
};

type SubAbilitiesFormProps = {
  changeFormState: Dispatch<SetStateAction<'main' | 'sub'>>;
  assignments: AbilityAssignment[];
  mainAbilityExtraPoints: Record<string, number>;
  setMainAbilityExtraPoints: Dispatch<SetStateAction<Record<string, number>>>;
  subAbilityExtraPoints: Record<string, number>;
  setSubAbilityExtraPoints: Dispatch<SetStateAction<Record<string, number>>>;
};

export const SubAbilitiesForm = ({
  changeFormState,
  assignments,
  mainAbilityExtraPoints,
  setMainAbilityExtraPoints,
  subAbilityExtraPoints,
  setSubAbilityExtraPoints,
}: SubAbilitiesFormProps) => {
  const abilitiesData = useAbilitiesSelection();
  const form = useCharacterCreateFormContext();

  const [showOverlay, setShowOverlay] = useState(false);
  const navigate = useNavigate();

  const { pointsForMainAbilities, pointsForSubAbilities } = abilitiesData.init;

  const getTotalUsedMainExtraPoints = () => {
    return Object.values(mainAbilityExtraPoints).reduce((sum, val) => sum + val, 0);
  };

  const getTotalUsedSubExtraPoints = () => {
    return Object.values(subAbilityExtraPoints).reduce((sum, val) => sum + val, 0);
  };

  const canAddMainPoint = () => {
    if (pointsForMainAbilities === null) return false;
    const totalUsed = getTotalUsedMainExtraPoints();

    return totalUsed < pointsForMainAbilities;
  };

  const canAddSubPoint = () => {
    if (pointsForSubAbilities === null) return false;
    const totalUsed = getTotalUsedSubExtraPoints();
    return totalUsed < pointsForSubAbilities;
  };

  const canRemoveMainPoint = (abilityName: string) => {
    if (getTotalUsedMainExtraPoints() === 0) return false;

    return (mainAbilityExtraPoints[abilityName] ?? 0) > 0;
  };

  const canRemoveSubPoint = (abilityName: string) => {
    if (getTotalUsedSubExtraPoints() === 0) return false;

    return (subAbilityExtraPoints[abilityName] ?? 0) > 0;
  };

  const createAbilitiesDataForTable = (): AbilitiesType => {
    const abilities = abilitiesData.sub;

    const abilitiesDataForTable = Object.entries(abilities).map(([main, sub]) => {
      const assigned = assignments.find(a => a.ability === main);
      const { total, modifier } = assigned ?? { total: 0, modifier: 0 };
      const mainExtraPoints = mainAbilityExtraPoints[main] ?? 0;

      const allSubAbilities = sub.map(element => ({
        name: element,
        stats: {
          start: total ?? 0,
          increase: subAbilityExtraPoints[element] ?? 0,
          temporary: 0,
        },
        subAbilities: [],
        pointsAssigned: 0,
      }));

      return {
        name: main,
        stats: {
          start: (total ?? 0) - modifier,
          increase: modifier + mainExtraPoints,
          temporary: 0,
        },
        subAbilities: allSubAbilities,
      };
    });

    return abilitiesDataForTable;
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

  return (
    <>
      <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
        <CharacterAbilitiesTable
          data={createAbilitiesDataForTable()}
          extraButtons={{
            removeFunc: removePoint,
            addFunc: addPoint,
            mainExtraPoints: mainAbilityExtraPoints,
            subExtraPoints: subAbilityExtraPoints,
          }}
        />
      </div>

      <Paper
        p='md'
        mb='md'
        withBorder
        bg='gray.0'
      >
        <Stack
          justify='space-between'
          align='flex-start'
          gap='xs'
        >
          <Text size='sm'>
            <strong>Benutzte Punkte für Hauptfähigkeiten:</strong>{' '}
            {pointsForMainAbilities === null
              ? 'Unendlich'
              : `${getTotalUsedMainExtraPoints()} / ${pointsForMainAbilities}`}
          </Text>

          <Text size='sm'>
            <strong>Benutzte Punkte für Unterfähigkeiten:</strong>{' '}
            {pointsForSubAbilities === null
              ? 'Unendlich'
              : `${getTotalUsedSubExtraPoints()} / ${pointsForSubAbilities}`}
          </Text>
        </Stack>
      </Paper>

      <Group gap='md'>
        <Tooltip
          label='Back to Main Abilities'
          withArrow
        >
          <ActionIcon
            onClick={() => {
              changeFormState('main');
            }}
            size={'input-md'}
            mr={32}
          >
            <ArrowLeftIcon size={32} />
          </ActionIcon>
        </Tooltip>

        <Tooltip
          label='Proceed to next step'
          withArrow
        >
          <ActionIcon
            onClick={async () => {
              if (!form.values.generalData) {
                console.error('General data is missing');
                return;
              }

              setShowOverlay(true);
              const createResponse = await createCharacter(
                form.values.generalData,
                'TestPlayer',
                createAbilitiesDataForTable(),
                mainAbilityExtraPoints,
                subAbilityExtraPoints
              );

              if (!createResponse.success) {
                console.error('Character creation failed:', createResponse.message);
                setShowOverlay(false);
                return;
              }

              console.log('Character created successfully:', createResponse.data);
              navigate('/dashboard');
            }}
            size={'input-md'}
            mr={32}
          >
            <ArrowRightIcon size={32} />
          </ActionIcon>
        </Tooltip>
      </Group>

      {showOverlay && (
        <Overlay
          color='#000'
          backgroundOpacity={0.45}
        >
          <Flex
            justify='center'
            align='center'
          >
            <Loader size='xl' />
          </Flex>
        </Overlay>
      )}
    </>
  );
};
