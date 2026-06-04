import {
  Avatar,
  Badge,
  Divider,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core';
import { StyledCard } from '../global/styledCard/StyledCard';
import type { MyCharacterResponseType } from '@shared/index';

interface MyCharacterCardProps {
  data: MyCharacterResponseType;
}

export const MyCharacterCard = ({ data }: MyCharacterCardProps) => {
  const { character } = data;

  return (
    <UnstyledButton
      w='100%'
      h='100%'
    >
      <StyledCard>
        <Group gap='md'>
          {/* Avatar (Anfangsbuchstabe des Namens) */}
          <Avatar
            size={80}
            radius={10}
            color='blue'
          >
            <Text
              fw={700}
              size='xl'
            >
              {character.name.charAt(0).toUpperCase()}
            </Text>
          </Avatar>

          {/* Charakter-Infos */}
          <Stack
            gap={4}
            style={{ flex: 1, minWidth: 0 }}
          >
            <Text
              size='sm'
              fw={600}
              tt='uppercase'
            >
              {character.name}
            </Text>

            <Group
              gap='xs'
              mt={4}
            >
              <Badge
                size='sm'
                variant='outline'
                color='var(--mantine-color-gold-5)'
              >
                Lv. {character.level}
              </Badge>
              <Badge
                size='sm'
                variant='outline'
                color='var(--mantine-color-gold-8)'
              >
                {character.race}
              </Badge>
            </Group>

            <Divider
              mt='xs'
              color='var(--mantine-color-gold-9)'
            />

            <Text
              size='xs'
              c='var(--mantine-color-gold-8)'
              tt='uppercase'
              fw={500}
            >
              gespielt in
            </Text>
            <Text
              size='sm'
              c='var(--mantine-color-gold-4)'
              fw={600}
              truncate
            >
              {character.campaign}
            </Text>
          </Stack>
        </Group>
      </StyledCard>
    </UnstyledButton>
  );
};
