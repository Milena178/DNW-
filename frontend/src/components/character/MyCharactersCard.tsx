import { Badge, Group, Stack, Text, Image, Box, Divider, Button } from '@mantine/core';
import { StyledCard } from '../global/styledCard/StyledCard';
import {
  mapOccupationEnumToGerman,
  mapRaceEnumToGerman,
  mapSexEnumToGerman,
  type MyCharacterResponseType,
} from '@shared/index';
import hero from '../../assets/hero-fallback.jpg';
import { ArrowRight } from '@phosphor-icons/react';
import { useNavigate } from 'react-router';

interface MyCharacterCardProps {
  data: MyCharacterResponseType;
}

export const MyCharacterCard = ({ data }: MyCharacterCardProps) => {
  const { character } = data;
  const navigate = useNavigate();

  return (
    <StyledCard>
      <Group
        wrap='nowrap'
        align='flex-start'
      >
        <Box
          w={100}
          h={200}
        >
          <Image
            src={hero}
            alt={character.name}
            w='100%'
            h='100%'
            fit='cover'
          />
        </Box>

        <Stack
          gap={4}
          style={{ flex: 1, minWidth: 0 }}
        >
          <Text
            fw={800}
            size='xl'
            ta='left'
            truncate
          >
            {character.name}
          </Text>

          <Group
            gap='xs'
            mt={8}
          >
            <Badge
              size='md'
              variant='outline'
              color='var(--mantine-color-gold-4)'
            >
              Lv. {character.level}
            </Badge>
            <Badge
              size='md'
              variant='outline'
              color='var(--mantine-color-gold-6)'
            >
              {mapRaceEnumToGerman(character.race)}
            </Badge>
            <Badge
              size='md'
              variant='outline'
              color='var(--mantine-color-gold-8)'
            >
              {mapOccupationEnumToGerman(character.occupation)}
            </Badge>
          </Group>
          <Stack
            gap='xs'
            mt='md'
            align='flex-start'
          >
            <Stack
              gap={0}
              align='flex-start'
            >
              <Text
                size='xs'
                c='var(--mantine-color-gold-7)'
                tt='uppercase'
                fw={600}
              >
                Alter
              </Text>
              <Text
                size='sm'
                c='var(--mantine-color-gold-4)'
                fw={500}
              >
                {character.age} Jahre
              </Text>
            </Stack>

            <Stack
              gap={0}
              align='flex-start'
            >
              <Text
                size='xs'
                c='var(--mantine-color-gold-7)'
                tt='uppercase'
                fw={600}
              >
                Geschlecht
              </Text>
              <Text
                size='sm'
                fw={500}
                tt='capitalize'
              >
                {mapSexEnumToGerman(character.sex)}
              </Text>
            </Stack>
          </Stack>
        </Stack>
      </Group>

      <Divider
        mt='xl'
        mb='xs'
        color='var(--mantine-color-gold-9)'
      />
      <Button
        variant='outline'
        color='var(--mantine-color-gold-9)'
        rightSection={<ArrowRight size={20} />}
        h='auto'
        p='xs'
        radius={0}
        justify='space-between'
        w='100%'
        onClick={() => navigate(`/campaign/${character.campaignId}`)}
      >
        <Stack
          gap={0}
          align='flex-start'
        >
          <Text
            size='xs'
            c='var(--mantine-color-gold-6)'
            fw={600}
            tt='uppercase'
          >
            Gespielt in
          </Text>
          <Text
            size='sm'
            c='var(--mantine-color-gold-4)'
            fw={700}
          >
            {character.campaign}
          </Text>
        </Stack>
      </Button>
    </StyledCard>
  );
};
