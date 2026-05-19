import { Card, Stack, Title, Divider, Loader } from '@mantine/core';
import styles from './GeneralCharacterForm.module.css';
import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateContext';
import { useMutation } from '@tanstack/react-query';
import { GeneralForm } from './GeneralForm';
import { getInitialAbilitiesForCharacter } from '../../../api/characterCreation';
import type { MainAbilitiesCharacterRequest } from '@shared/index';

type GeneralCharacterFormProps = {
  nextFunc: () => void;
};

export const GeneralCharacterForm = ({ nextFunc }: GeneralCharacterFormProps) => {
  const form = useCharacterCreateFormContext();
  const mutation = useMutation({
    mutationKey: ['initialStats', form.values.generalData?.race],
    mutationFn: async (value: MainAbilitiesCharacterRequest | null) =>
      await getInitialAbilitiesForCharacter(value),
  });

  return (
    <Card
      withBorder
      shadow='sm'
      radius='md'
      p='xl'
      className={styles['form-card']}
    >
      <Stack gap='lg'>
        <Title
          order={3}
          className={styles['form-title']}
        >
          General Character Info
        </Title>
        <Divider my='xs' />

        {mutation.isPending ? (
          <Loader />
        ) : (
          <GeneralForm
            nextFunc={nextFunc}
            mutation={mutation}
          />
        )}
      </Stack>
    </Card>
  );
};
