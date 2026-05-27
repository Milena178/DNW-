import { Avatar, Badge, Divider, Group, Modal, Stack, Text, Title } from '@mantine/core';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import { StyledModal } from '../global/styledModal/StyledModal';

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
    <StyledModal
      opened={opened}
      onClose={onClose}
      size='lg'
      title={character.name}
    >
      {character && (
        <Stack p='md'>
          {/* Header */}
          <Group
            align='flex-start'
            gap='xl'
            wrap='nowrap'
          >
            <Avatar
              size={120}
              radius='xl'
              color='gray'
            />
            <Stack gap='xs'>
              <Title order={2}>{character.name}</Title>

              <Group gap='xs'>
                <Badge
                  variant='light'
                  color='blue'
                >
                  {character.race}
                </Badge>
                <Badge
                  variant='light'
                  color='gray'
                >
                  Lv. {character.level}
                </Badge>
                {character.occupation !== 'none' && (
                  <Badge
                    variant='light'
                    color='teal'
                  >
                    {character.occupation}
                  </Badge>
                )}
              </Group>
              <Group
                gap='xs'
                mt='xs'
              >
                <Avatar
                  size={20}
                  radius='xl'
                  color='blue'
                >
                  {character.player?.[0] ?? '?'}
                </Avatar>
                <Text
                  size='sm'
                  c='dimmed'
                >
                  gespielt von{' '}
                  <Text
                    span
                    fw={600}
                  >
                    {character.player ?? '–'}
                  </Text>
                </Text>
              </Group>
            </Stack>
          </Group>

          <Divider />

          {/* Beschreibung Placeholder */}
          <Stack gap='xs'>
            <Text
              fw={600}
              size='sm'
              c='dimmed'
              tt='uppercase'
            >
              Über diesen Charakter
            </Text>
            <Text
              size='md'
              lh={1.7}
              c='dimmed'
              fs='italic'
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
              quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </Text>
          </Stack>
        </Stack>
      )}
    </StyledModal>
  );
};
