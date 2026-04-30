import { Card, Stack, Text, Badge, Group, Image, AspectRatio } from '@mantine/core';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import hero from '../../assets/hero-fallback.jpg';

interface CharacterInfoPanelProps {
  character: CharacterSelectType;
}

export function CharacterInfoPanel({ character }: CharacterInfoPanelProps) {
  return (
    <Card
      padding='lg'
      shadow='sm'
      withBorder
      w={{ base: '100%', sm: 300 }}
      flex='0 0 auto'
    >
      <Card.Section>
        <AspectRatio
          ratio={3 / 4}
          mah={300}
          p='sm'
        >
          <Image
            src={hero}
            alt={character.name}
            fit='contain'
            bdrs='md'
          />
        </AspectRatio>
      </Card.Section>

      <Stack
        gap='md'
        mt='md'
      >
        {/* Basic Info */}
        <div>
          <Text
            size='sm'
            fw={600}
            mb='xs'
            c='dimmed'
          >
            BASIC INFO
          </Text>
          <Stack gap='xs'>
            <Group justify='space-between'>
              <Text size='sm'>Player:</Text>
              <Text
                size='sm'
                fw={500}
              >
                {character.player}
              </Text>
            </Group>
            <Group justify='space-between'>
              <Text size='sm'>Level:</Text>
              <Badge>{character.level}</Badge>
            </Group>
            <Group justify='space-between'>
              <Text size='sm'>Race:</Text>
              <Text size='sm'>{character.race}</Text>
            </Group>
            <Group justify='space-between'>
              <Text size='sm'>Occupation:</Text>
              <Text size='sm'>{character.occupation}</Text>
            </Group>
          </Stack>
        </div>

        {/* Physical Traits */}
        <div>
          <Text
            size='sm'
            fw={600}
            mb='xs'
            c='dimmed'
          >
            PHYSICAL TRAITS
          </Text>
          <Stack gap='xs'>
            <Group justify='space-between'>
              <Text size='sm'>Sex:</Text>
              <Text size='sm'>{character.sex}</Text>
            </Group>
            <Group justify='space-between'>
              <Text size='sm'>Age:</Text>
              <Text size='sm'>{character.age} years</Text>
            </Group>
            {character.height && (
              <Group justify='space-between'>
                <Text size='sm'>Height:</Text>
                <Text size='sm'>{character.height} cm</Text>
              </Group>
            )}
          </Stack>
        </div>

        {/* Additional Info */}
        <div>
          <Text
            size='sm'
            fw={600}
            mb='xs'
            c='dimmed'
          >
            ADDITIONAL
          </Text>
          <Stack gap='xs'>
            <Group justify='space-between'>
              <Text size='sm'>Religion:</Text>
              <Text size='sm'>{character.religion}</Text>
            </Group>
            {character.maritalStatus && (
              <Group justify='space-between'>
                <Text size='sm'>Marital Status:</Text>
                <Text size='sm'>{character.maritalStatus}</Text>
              </Group>
            )}
            {character.languages && character.languages.length > 0 && (
              <div>
                <Text
                  size='sm'
                  mb='4px'
                >
                  Languages:
                </Text>
                <Group gap='xs'>
                  {character.languages.map(lang => (
                    <Badge
                      key={lang}
                      size='sm'
                    >
                      {lang}
                    </Badge>
                  ))}
                </Group>
              </div>
            )}
          </Stack>
        </div>
      </Stack>
    </Card>
  );
}
