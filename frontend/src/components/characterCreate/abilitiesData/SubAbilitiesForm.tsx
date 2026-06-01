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
import { useSubAbilitiesExtraPoints } from '../../../hooks/useSubAbilitiesExtraPoints';
import { useSession } from '../../../api/authClient';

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
  const { sub } = useAbilitiesSelection();
  const form = useCharacterCreateFormContext();
  const { addPoint, removePoint, InfoBox } = useSubAbilitiesExtraPoints(
    mainAbilityExtraPoints,
    setMainAbilityExtraPoints,
    subAbilityExtraPoints,
    setSubAbilityExtraPoints
  );

  const [showOverlay, setShowOverlay] = useState(false);
  const navigate = useNavigate();
  const { data } = useSession();

  const createAbilitiesDataForTable = (): AbilitiesType => {
    const abilities = sub;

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

  return (
    <>
      <InfoBox />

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

      <Group
        gap='md'
        justify='flex-end'
      >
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
                data?.user.name ?? 'TestPlayer',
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
