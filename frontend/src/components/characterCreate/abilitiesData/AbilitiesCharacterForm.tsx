import { Card, Loader, Title } from '@mantine/core';
import { MainAbilitiesForm } from './MainAbilitiesForm';
import styles from './AbilitiesCharacterForm.module.css';
import { useState } from 'react';
import { AbilitiesSelectionProvider } from '../../../contexts/AbilitiesSelectionContext';
import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateFormContext';
import { getInitialAbilitiesForCharacter } from '../../../api/characterCreation';
import { useQuery } from '@tanstack/react-query';
import { SubAbilitiesForm } from './SubAbilitiesForm';

type AbilityAssignment = {
  id: string;
  ability: string | null;
  rollIdx: number | null;
  modifier: number;
  total: number | null;
};

type AbilitiesCharacterFormProps = {
  nextFunc: () => void;
  prevFunc: () => void;
};

export const AbilitiesCharacterForm = ({
  nextFunc,
  prevFunc,
}: AbilitiesCharacterFormProps) => {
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
          />
        );
    }
  };

  return (
    <AbilitiesSelectionProvider initialValue={data!}>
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
          Fähigkeiten Werte zuweisen
        </Title>

        {getContent()}
      </Card>
    </AbilitiesSelectionProvider>
  );
};
