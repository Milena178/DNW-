import { Card, Stack, Title, Divider } from '@mantine/core';
import styles from './GeneralCharacterForm.module.css';
import { GeneralForm } from './GeneralForm';

type GeneralCharacterFormProps = {
  nextFunc: () => void;
};

export const GeneralCharacterForm = ({ nextFunc }: GeneralCharacterFormProps) => {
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

        <GeneralForm nextFunc={nextFunc} />
      </Stack>
    </Card>
  );
};
