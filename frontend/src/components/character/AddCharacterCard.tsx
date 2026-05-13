import { Card, Text, UnstyledButton } from '@mantine/core';

interface AddCharacterCardProps {
  onClick: () => void;
}

export const AddCharacterCard = ({ onClick }: AddCharacterCardProps) => (
  <UnstyledButton
    w='100%'
    h='100%'
    onClick={onClick}
  >
    <Card
      shadow='sm'
      padding='lg'
      radius='md'
      h='100%'
      style={{
        border: '2px dashed var(--mantine-color-gray-2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 160,
        cursor: 'pointer',
      }}
    >
      <Text
        size='sm'
        c='dimmed'
      >
        Charakter hinzufügen
      </Text>
    </Card>
  </UnstyledButton>
);
