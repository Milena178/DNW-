import { ActionIcon, Group, Tooltip, Overlay, Loader, Flex, Box } from '@mantine/core';
import { ArrowLeftIcon, ArrowRightIcon, Check, X } from '@phosphor-icons/react';
import { useState, type Dispatch, type SetStateAction } from 'react';
import { useAbilitiesSelection } from '../../../contexts/AbilitiesSelectionContext';
import {
  CharacterAbilitiesTable,
  type AbilitiesType,
} from '../../characterDetail/CharacterAttributesTable';
import { createCharacter } from '../../../api/characterCreation';
import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateFormContext';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useSubAbilitiesExtraPoints } from '../../../hooks/useSubAbilitiesExtraPoints';
import { notifications } from '@mantine/notifications';
// import { id } from 'zod/v4/locales';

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
  campaignId: number;
};

export const SubAbilitiesForm = ({
  changeFormState,
  assignments,
  mainAbilityExtraPoints,
  setMainAbilityExtraPoints,
  subAbilityExtraPoints,
  setSubAbilityExtraPoints,
  campaignId,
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
  const queryClient = useQueryClient();

  const createAbilitiesDataForTable = (): AbilitiesType => {
    const abilities = sub;

    const abilitiesDataForTable = Object.entries(abilities).map(([main, sub]) => {
      const assigned = assignments.find(a => a.ability === main);
      const { total, modifier } = assigned ?? { total: 0, modifier: 0 };
      const mainExtraPoints = mainAbilityExtraPoints[main] ?? 0;

      const allSubAbilities = sub.map(element => ({
        name: element,
        stats: {
          start: (total ?? 0) + mainExtraPoints,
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
    <Box pos='relative'>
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
          label='Zurück zu Fähigkeiten auswürfeln'
          withArrow
        >
          <ActionIcon
            onClick={() => {
              changeFormState('main');
            }}
            size={'input-md'}
            //mr={32}
            styles={{
              root: {
                backgroundColor: 'var(--mantine-color-gold-4)',
                color: 'var(--mantine-color-navy-9)',
              },
            }}
          >
            <ArrowLeftIcon size={32} />
          </ActionIcon>
        </Tooltip>

        <Tooltip
          label='Abschließen'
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
                campaignId,
                form.values.generalData,
                createAbilitiesDataForTable(),
                mainAbilityExtraPoints,
                subAbilityExtraPoints
              );

              if (!createResponse.success) {
                console.error('Character creation failed:', createResponse.message);
                setShowOverlay(false);
                notifications.show({
                  title: 'Fehler',
                  message:
                    createResponse.message ??
                    'Dein Charakter konnte nicht erstellt werden.',
                  color: 'error.5',
                  icon: (
                    <X
                      size={18}
                      weight='bold'
                    />
                  ),
                });
                return;
              }

              console.log('Character created successfully:', createResponse.data);
              notifications.show({
                title: 'Charakter erstellt',
                message: 'Dein Charakter wurde erfolgreich erstellt!',
                color: 'gold.4',
                icon: (
                  <Check
                    size={18}
                    weight='bold'
                  />
                ),
              });
              queryClient.invalidateQueries({
                queryKey: ['characters-in-campaign', campaignId],
              });
              queryClient.invalidateQueries({ queryKey: ['character'] });
              navigate(`/campaign/${campaignId}/overview`);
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
      </Group>

      {showOverlay && (
        <Overlay
          color='#000'
          backgroundOpacity={0.45}
          pos='absolute'
          zIndex={90}
        >
          <Flex
            pos='fixed'
            top={0}
            left={0}
            right={0}
            bottom={0}
            justify='center'
            align='center'
          >
            <Loader size='xl' />
          </Flex>
        </Overlay>
      )}
    </Box>
  );
};
