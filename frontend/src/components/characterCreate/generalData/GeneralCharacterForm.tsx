import { Stack, Title } from '@mantine/core';
import styles from './GeneralCharacterForm.module.css';
import { GeneralForm } from './GeneralForm';
import { StyledCard } from '../../global/styledCard/StyledCard';
import { StyledDivider } from '../../global/styledDivider/StyledDivider';

type GeneralCharacterFormProps = {
  nextFunc: () => void;
};

export const GeneralCharacterForm = ({ nextFunc }: GeneralCharacterFormProps) => {
  return (
    <StyledCard
      variant='normal'
      p='xl'
    >
      <Stack gap='lg'>
        <Title
          order={2}
          className={styles['form-title']}
        >
          Allgemeine Informationen
        </Title>
        <StyledDivider />

        <GeneralForm nextFunc={nextFunc} />
      </Stack>
    </StyledCard>
  );
};
