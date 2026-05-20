import { Card, Loader, Title } from '@mantine/core';
import { MainAbilitiesForm } from './MainAbilitiesForm';
import styles from './AbilitiesCharacterForm.module.css';
import { useState } from 'react';
import { AbilitiesSelectionProvider } from '../../../contexts/AbilitiesSelectionContext';

export const AbilitiesCharacterForm = () => {
  const [formState, setFormState] = useState<'main' | 'sub' | 'loading'>('loading');

  const getContent = () => {
    switch (formState) {
      case 'loading':
        return <Loader />;
      case 'main':
        return <MainAbilitiesForm changeFormState={setFormState} />;
      case 'sub':
        return <div>Sub Abilities Form (TODO)</div>;
    }
  };

  return (
    <AbilitiesSelectionProvider>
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
          Hauptfähigkeiten Werte zuweisen
        </Title>

        {getContent()}
      </Card>
    </AbilitiesSelectionProvider>
  );
};
