import { ActionIcon, Card, Divider, Stack, Text, Title } from '@mantine/core';
import styles from './TalentsCharacterForm.module.css';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { StyledCard } from '../../global/styledCard/StyledCard';

type TalentsCharacterFormProps = {
  nextFunc: () => void;
};

export const TalentsCharacterForm = ({ nextFunc }: TalentsCharacterFormProps) => {
  return (
    <StyledCard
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
          Character Talents Info
        </Title>
        <Divider my='xs' />

        {/* TODO: implement talents */}
        <Text>Talents are not implemented</Text>
        <ActionIcon
          onClick={nextFunc}
          size={'input-md'}
          mr={32}
        >
          <ArrowRightIcon size={32} />
        </ActionIcon>
      </Stack>
    </StyledCard>
  );
};
