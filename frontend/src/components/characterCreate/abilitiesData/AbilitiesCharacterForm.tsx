import { Loader, Title } from '@mantine/core';
import { MainAbilitiesForm } from './MainAbilitiesForm';
import styles from './AbilitiesCharacterForm.module.css';
import { useState } from 'react';
import { AbilitiesSelectionProvider } from '../../../contexts/AbilitiesSelectionContext';
import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateFormContext';
import { getInitialAbilitiesForCharacter } from '../../../api/characterCreation';
import { useQuery } from '@tanstack/react-query';
import { SubAbilitiesForm } from './SubAbilitiesForm';
import { StyledCard } from '../../global/styledCard/StyledCard';

type AbilityAssignment = {
  id: string;
  ability: string | null;
  rollIdx: number | null;
  modifier: number;
  total: number | null;
};

type AbilitiesCharacterFormProps = {
  campaignId: number;
};

export const AbilitiesCharacterForm = ({ campaignId }: AbilitiesCharacterFormProps) => {
  const [formState, setFormState] = useState<'main' | 'sub'>('main');
  const form = useCharacterCreateFormContext();
  const [assignments, setAssignments] = useState<AbilityAssignment[]>([]);
  const [mainAbilityExtraPoints, setMainAbilityExtraPoints] = useState<
    Record<string, number>
  >({});
  const [subAbilityExtraPoints, setSubAbilityExtraPoints] = useState<
    Record<string, number>
  >({});

  const { data, isLoading } = useQuery({
    queryKey: ['initialStats', form.values.generalData?.race],
    queryFn: async () =>
      await getInitialAbilitiesForCharacter(form.values.generalData?.race),
  });

  if (isLoading || (!isLoading && !data)) return <Loader />;

  const getContent = () => {
    switch (formState) {
      case 'main':
        return (
          <MainAbilitiesForm
            changeFormState={setFormState}
            assignments={assignments}
            setAssignments={setAssignments}
          />
        );
      case 'sub':
        return (
          <SubAbilitiesForm
            changeFormState={setFormState}
            assignments={assignments}
            mainAbilityExtraPoints={mainAbilityExtraPoints}
            setMainAbilityExtraPoints={setMainAbilityExtraPoints}
            subAbilityExtraPoints={subAbilityExtraPoints}
            setSubAbilityExtraPoints={setSubAbilityExtraPoints}
            campaignId={campaignId}
          />
        );
    }
  };

  return (
    <AbilitiesSelectionProvider initialValue={data!}>
      <StyledCard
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
          Fähigkeiten Werte zuweisen
        </Title>

        {getContent()}
      </StyledCard>
    </AbilitiesSelectionProvider>
  );
};
