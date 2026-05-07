import {
  Avatar,
  Box,
  Button,
  Card,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core';
import type { CharacterSelectType } from '@shared/db/schema/characters';

interface CharacterCardProps {
  character: CharacterSelectType;
  onClick: (character: CharacterSelectType) => void;
}

export const CharacterCard = ({ character, onClick }: CharacterCardProps) => (
  <UnstyledButton
    w='100%'
    h='100%'
    onClick={() => onClick(character)}
  >
    <Card
      shadow='sm'
      padding='lg'
      radius='md'
    >
      <Stack gap='sm'>
        {/* Header: Avatar + Name + Race */}
        <Group gap='md'>
          <Avatar
            size={80}
            radius='xl'
            color='gray'
          />

          <Box>
            <Text
              fw={700}
              size='md'
              ta='left'
            >
              {character.name}
            </Text>
            <Text
              size='sm'
              c='dimmed'
              ta='left'
            >
              {character.race}
            </Text>
          </Box>
        </Group>

        <Text
          size='xs'
          c='dimmed'
          ta='left'
        >
          gespielt von
        </Text>

        {character.player ? (
          <Group gap='xs'>
            <Avatar
              size={24}
              radius='xl'
              color='gray'
            />
            <Text size='sm'>{character.player}</Text>
          </Group>
        ) : (
          <Button
            variant='default'
            size='xs'
            radius='md'
          >
            Charakter einem Spieler zuweisen
          </Button>
        )}
      </Stack>
    </Card>
  </UnstyledButton>
);
