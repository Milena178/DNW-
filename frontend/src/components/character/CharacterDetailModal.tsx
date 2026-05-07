import { Avatar, Group, Modal, Stack, Text, Title } from '@mantine/core';
import type { CharacterSelectType } from '@shared/db/schema/characters';

interface CharacterDetailModalProps {
  character: CharacterSelectType | null;
  opened: boolean;
  onClose: () => void;
}

export const CharacterDetailModal = ({
  character,
  opened,
  onClose,
}: CharacterDetailModalProps) => {
  if (!character) return null;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
    >
      {character && (
        <Stack p='md'>
          <Title pb='sm'>{character.name}</Title>
          <Group
            align='flex-start'
            gap='lg'
          >
            <Avatar
              size={200}
              radius='xl'
              color='gray'
            />
            <Stack gap='xs'>
              <Text>Rasse: {character.race}</Text>
              <Text>Gespielt von: {character.player ?? '–'}</Text>
              <Text>Kurzer Beschreibungstext ...</Text>
            </Stack>
          </Group>
        </Stack>
      )}
    </Modal>
  );
};
