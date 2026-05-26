import { Title, Text, Card, Textarea, TextInput } from '@mantine/core';
import { Button } from '../../components/global/button/Button';
import { useState } from 'react';
import { StyledModal } from '../../components/global/styledModal/StyledModal';
import {
  StyledDivider,
  StyledDividerWithLabel,
} from '../../components/global/styledDivider/StyledDivider';

export const TestPage = () => {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <Title>TESTSEITE</Title>
      <Text>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
        incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
        irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur.
      </Text>

      <Card>
        <Text>This is a card component from Mantine.</Text>
      </Card>

      <Button variant='outline'>Outline-Button</Button>
      <Button variant='filled'>Filled-Button</Button>

      <Button
        variant='filled'
        onClick={() => setOpened(true)}
      >
        Modal öffnen
      </Button>

      <StyledModal
        opened={opened}
        onClose={() => setOpened(false)}
        title='Ich bin ein Modal'
      >
        <Text>Hier könnte dein Modal-Inhalt stehen!</Text>
      </StyledModal>

      <Textarea
        label='Großes Eingabefeld'
        description='Hier kannst du etwas eingeben...'
        placeholder='Gib hier deinen Text ein'
      />
      <TextInput
        label='Eingabefeld'
        description='Hier kannst du etwas eingeben...'
        placeholder='Gib hier deinen Text ein'
      />

      <br />
      <StyledDivider />
      <br />
      <StyledDividerWithLabel label='Divider-Label' />

      {/* TODO: Slider, Input, Caroussel, Header, SimpleCard, Tabelle */}
    </>
  );
};
