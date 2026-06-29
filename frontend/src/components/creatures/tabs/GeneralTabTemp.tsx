import {
  Badge,
  Box,
  Divider,
  Group,
  Paper,
  SimpleGrid,
  Text,
  Title,
} from '@mantine/core';
import { GeneralGenderIcon } from '../../global/GeneralGenderIcon';
import type { CreatureType } from '../creatureDummyData';
import { TranslateIcon } from '@phosphor-icons/react';

type DataFieldProps = {
  label: string;
  value: string;
};

const DataField = ({ label, value }: DataFieldProps) => (
  <Box
    p='sm'
    style={{
      borderLeft: '2px solid var(--mantine-color-gold-7)',
      backgroundColor: 'rgba(255, 255, 255, 0.03)',
      borderRadius: '0 4px 4px 0',
    }}
  >
    <Text
      size='xs'
      tt='uppercase'
      fw={700}
      c='var(--mantine-color-greyblue-8)'
      mb={2}
      style={{ letterSpacing: '0.5px' }}
    >
      {label}
    </Text>
    <Text
      size='md'
      fw={600}
      c='var(--mantine-color-gold-4)'
    >
      {value}
    </Text>
  </Box>
);

export function GeneralTabTemp({ creature }: { creature: CreatureType }) {
  const details = [
    { label: 'Spezies', value: creature.profile.species },
    { label: 'Archetyp', value: creature.profile.archetype },
    { label: 'Lebensraum', value: creature.profile.habitat },
    { label: 'Temperament', value: creature.profile.temperament },
    { label: 'Nahrung', value: creature.profile.diet },
    { label: 'Größe', value: creature.profile.size },
    { label: 'Alter (Schätzung)', value: creature.profile.ageEstimate },
    { label: 'Herkunft', value: creature.profile.originRegion },
  ];

  return (
    <Box mt='xl'>
      <Group
        mb='xl'
        align='center'
      >
        <GeneralGenderIcon gender={creature.sex} />

        <Title
          order={2}
          style={{
            fontFamily: 'var(--mantine-font-family-headings)',
            fontSize: '2rem',
          }}
        >
          {creature.name}
        </Title>

        <Badge
          size='sm'
          variant='filled'
          color='gold.6'
          radius='md'
          styles={{
            label: {
              fontSize: '0.7rem',
              fontWeight: 800,
              color: 'var(--mantine-color-navy-9)',
            },
          }}
        >
          Bedrohung {creature.stats.floating.threat}
        </Badge>
      </Group>

      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3 }}
        spacing='md'
        mb='xl'
      >
        {details.map(item => (
          <DataField
            key={item.label}
            label={item.label}
            value={item.value}
          />
        ))}
      </SimpleGrid>

      {/* --- SPRACHEN --- */}
      <Box mt='2xl'>
        <Group
          gap='xs'
          mb='sm'
        >
          <TranslateIcon
            size={20}
            color='var(--mantine-color-gold-4)'
          />
          <Text
            fw={700}
            size='lg'
          >
            Sprachen
          </Text>
        </Group>
        <Group
          gap='sm'
          mb='xl'
        >
          {creature.profile.languages.map(language => (
            <Badge
              key={language}
              size='lg'
              radius='xl'
              variant='outline'
              color='gold'
            >
              {language}
            </Badge>
          ))}
        </Group>
      </Box>

      {/* <Group
        gap='sm'
        mb='lg'
      >
        {creature.profile.traits.map(trait => (
          <Badge
            key={trait}
            size='sm'
            radius='sm'
            variant='light'
            color='teal'
          >
            {trait}
          </Badge>
        ))}
      </Group>

      <Group gap='sm'>
        {creature.profile.weaknesses.map(weakness => (
          <Badge
            key={weakness}
            size='sm'
            radius='sm'
            variant='light'
            color='red'
          >
            {weakness}
          </Badge>
        ))}
      </Group> */}

      <Divider
        my='2xl'
        color='gold.8'
        opacity={0.3}
      />

      <Paper
        p='md'
        radius='md'
        style={{
          backgroundColor: 'rgba(0,0,0,0.2)',
          borderLeft: '4px solid var(--mantine-color-gold-4)',
          whiteSpace: 'normal',
          overflowWrap: 'break-word',
        }}
      >
        <Text lh={1.7}>{creature.profile.notes}</Text>
      </Paper>
    </Box>
  );
}
