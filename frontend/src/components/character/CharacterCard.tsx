import {
  Avatar,
  Badge,
  Button,
  Card,
  Divider,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import styles from './CharacterCard.module.css';

interface CharacterCardProps {
  character: CharacterSelectType;
  // eslint-disable-next-line no-unused-vars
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
      withBorder
      className={styles.card}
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
              {character.race}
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

          {character.player ? (
            <Group gap='xs'>
              <Avatar
                size={24}
                radius='xl'
                color='blue'
              >
                {character.player[0]}
              </Avatar>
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
      </Group>
    </Card>
  </UnstyledButton>
);
