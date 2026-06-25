import {
  Box,
  Text,
  Group,
  Badge,
  SimpleGrid,
  Title,
  Tooltip,
  Divider,
  ActionIcon,
  Paper,
} from '@mantine/core';
import {
  GenderFemaleIcon,
  GenderIntersexIcon,
  GenderMaleIcon,
  GenderNonbinaryIcon,
  PencilSimpleIcon,
  TranslateIcon,
} from '@phosphor-icons/react';
import type { CharacterSelectType, SexEnumType } from '@shared/index';
import {
  languageEnumLabels,
  occupationEnumLabels,
  raceEnumLabels,
  religionEnumLabels,
} from '../../../utils/enumHelper';

const DataField = ({ label, value }: { label: string; value: string | number }) => (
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

export function GeneralTabTemp({ character }: { character: CharacterSelectType }) {
  return (
    <Box p='md'>
      <Group
        mb='xl'
        align='center'
      >
        <ActionIcon
          variant='transparent'
          color='gold'
          size='xl'
        >
          <GeneralGenderIcon gender={character.sex} />
        </ActionIcon>

        <Title
          order={2}
          style={{
            fontFamily: 'var(--mantine-font-family-headings)',
            fontSize: '2rem',
          }}
        >
          {`${character.name} (${raceEnumLabels.find(label => label.value === character.race)?.label})`}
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
          Lvl. {character.level}
        </Badge>
      </Group>

      {/* --- HAUPT-DETAILS --- */}
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3 }}
        spacing='md'
        mb='xl'
      >
        <DataField
          label='Alter'
          value={character.age}
        />
        <DataField
          label='Relatives Alter'
          value={character.relativeAge ?? character.age}
        />
        <DataField
          label='Geburtsdatum'
          value={character.birthDate ?? new Date().toDateString()}
        />

        <DataField
          label='Größe'
          value={`${character.height ?? 0} cm`}
        />
        <DataField
          label='Beruf'
          value={
            occupationEnumLabels.find(label => label.value === character.occupation)
              ?.label ?? ''
          }
        />

        <DataField
          label='Religion'
          value={
            religionEnumLabels.find(label => label.value === character.religion)?.label ??
            ''
          }
        />
      </SimpleGrid>

      <Box mb='xl'>
        <DataField
          label='Familienstatus'
          value={character.maritalStatus ?? '-'}
        />
      </Box>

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
        <Group gap='sm'>
          {character.languages?.map(lang => (
            <Badge
              key={`lang-badge-${lang}`}
              size='lg'
              radius='xl'
              variant='outline'
              color='gold'
            >
              {languageEnumLabels.find(label => label.value === lang)?.label ?? '-'}
            </Badge>
          ))}
        </Group>
      </Box>

      <Divider
        my='2xl'
        color='gold.8'
        opacity={0.3}
      />

      {/* --- BACKSTORY BEREICH --- */}
      <Box>
        <Group
          justify='space-between'
          mb='md'
        >
          <Title
            order={2}
            style={{ fontFamily: 'var(--mantine-font-family-headings)' }}
          >
            Backstory
          </Title>
          <Tooltip label='Hintergrundgeschichte bearbeiten'>
            <ActionIcon
              variant='light'
              color='gold'
              radius='xl'
            >
              <PencilSimpleIcon size={18} />
            </ActionIcon>
          </Tooltip>
        </Group>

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
          <Text
            lh={1.7}
            mb='md'
          >
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
            eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
            voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita
            kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
          </Text>
          <Text lh={1.7}>
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
            eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
            voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita
            kasd gubergren, no sea takimata sanctus est Lorem.
          </Text>
        </Paper>
      </Box>
    </Box>
  );
}

type GeneralGenderIconProps = {
  gender: SexEnumType;
};

const GeneralGenderIcon = ({ gender }: GeneralGenderIconProps) => {
  switch (gender) {
    case 'male':
      return (
        <GenderMaleIcon
          size={32}
          weight='duotone'
        />
      );
    case 'female':
      return (
        <GenderFemaleIcon
          size={32}
          weight='duotone'
        />
      );
    case 'agender':
      return (
        <GenderIntersexIcon
          size={32}
          weight='duotone'
        />
      );
    case 'divers':
    case 'non-binary':
      return (
        <GenderNonbinaryIcon
          size={32}
          weight='duotone'
        />
      );
  }
};
