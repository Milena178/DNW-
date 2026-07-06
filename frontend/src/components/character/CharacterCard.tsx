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
import CharacterCardStyles from './CharacterCard.module.css';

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
          variant='light'
          radius='xs'
          size='xl'
          color='var(--mantine-color-greyblue-8)'
        />

        <Stack
          gap={4}
          style={{ flex: 1, minWidth: 0 }}
        >
          <Text
            size='xs'
            c='var(--mantine-color-greyblue-6)'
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
              variant='filled'
              color='var(--mantine-color-darkblue-8)'
            >
              Lv. {character.level}
            </Badge>
            <Badge
              size='xs'
              variant='filled'
              color='var(--mantine-color-gold-8)'
            >
              {mapRaceEnumToGerman(character.race)}
            </Badge>
          </Group>

          <Divider className={CharacterCardStyles.divider} />
          <Text
            size='xs'
            c='var(--mantine-color-greyblue-6)'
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
