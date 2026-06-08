import {
  Avatar,
  Badge,
  Button,
  Divider,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core';
import { StyledCard } from '../global/styledCard/StyledCard';
import { mapRaceEnumToGerman, type CharacterWithPlayerType } from '@shared/index';

interface CharacterCardProps {
  character: CharacterWithPlayerType;
  // eslint-disable-next-line no-unused-vars
  onClick: (character: CharacterWithPlayerType) => void;
}

export const CharacterCard = ({ character, onClick }: CharacterCardProps) => (
  <UnstyledButton
    w='100%'
    h='100%'
    onClick={() => onClick(character)}
  >
    <StyledCard
      shadow='sm'
      padding='lg'
      radius='md'
    >
      {/* Header: Avatar + Name + Race */}
      <Group gap='md'>
        <Avatar
          size={80}
          radius='xl'
          color='gray'
        />

        <Stack
          gap={4}
          style={{ flex: 1, minWidth: 0 }}
        >
          <Text
            size='xs'
            c='dimmed'
            fw={500}
            tt='uppercase'
          >
            Charakter
          </Text>
          <Text
            fw={700}
            size='md'
            ta='left'
          >
            {character.name}
          </Text>
          <Group
            gap='xs'
            mt={4}
          >
            <Badge
              size='xs'
              variant='light'
              color='gray'
            >
              Lv. {character.level}
            </Badge>
            <Badge
              size='xs'
              variant='light'
              color='blue'
            >
              {mapRaceEnumToGerman(character.race)}
            </Badge>
          </Group>

          <Divider mt='xs' />
          <Text
            size='xs'
            c='dimmed'
            tt='uppercase'
            fw={500}
          >
            gespielt von
          </Text>

          {character.playerName ? (
            <Group gap='xs'>
              <Avatar
                src={character.playerImage}
                name={character.playerName}
                size={24}
                radius='xl'
                color='blue'
              ></Avatar>
              <Text size='sm'>{character.playerName}</Text>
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
      </Group>
    </StyledCard>
  </UnstyledButton>
);
