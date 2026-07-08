import { Avatar, Badge, Divider, Group, Stack, Text } from '@mantine/core';
import { StyledModal } from '../global/styledModal/StyledModal';
import {
  mapOccupationEnumToGerman,
  mapRaceEnumToGerman,
  type CharacterWithPlayerType,
} from '@shared/index';

interface CharacterDetailModalProps {
  character: CharacterWithPlayerType | null;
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
              variant='light'
              radius='xl'
              color='var(--mantine-color-greyblue-8)'
            />
            <Stack gap='xs'>
              <Group gap='xs'>
                <Badge
                  variant='outline'
                  color='var(--mantine-color-gold-6)'
                >
                  {mapRaceEnumToGerman(character.race)}
                </Badge>
                <Badge
                  variant='outline'
                  color='var(--mantine-color-gold-8)'
                >
                  Lv. {character.level}
                </Badge>
                {character.occupation !== 'none' && (
                  <Badge
                    variant='light'
                    color='teal'
                  >
                    {mapOccupationEnumToGerman(character.occupation)}
                  </Badge>
                )}
              </Group>
              <Group
                gap='xs'
                mt='xs'
              >
                <Avatar
                  src={character.playerImage}
                  name={character.playerName}
                  size={20}
                  radius='xl'
                  color='blue'
                ></Avatar>
                <Text
                  size='sm'
                  c='var(--mantine-color-greyblue-6)'
                >
                  gespielt von{' '}
                  <Text
                    span
                    fw={600}
                  >
                    {character.playerName ?? '–'}
                  </Text>
                </Text>
              </Group>
            </Stack>
          </Group>

          <Divider color='var(--mantine-color-gold-8)' />

          {/* Beschreibung Placeholder */}
          <Stack gap='xs'>
            <Text
              fw={600}
              size='sm'
              c='var(--mantine-color-greyblue-6)'
              tt='uppercase'
            >
              Über diesen Charakter
            </Text>
            <Text
              size='md'
              lh={1.7}
              c='var(--mantine-color-gold-5)'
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
