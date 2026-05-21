import {
  Box,
  Text,
  Group,
  Badge,
  Grid,
  Title,
  Tooltip,
  Divider,
  ActionIcon,
  Paper,
} from '@mantine/core';
import { GenderMale, PencilSimple, Translate } from '@phosphor-icons/react';

const DataField = ({ label, value }: { label: string; value: string | number }) => (
  <Group
    wrap='nowrap'
    gap='xs'
    mb='sm'
    align='flex-end'
  >
    <Text
      fw={700}
      size='md'
      style={{ whiteSpace: 'nowrap' }}
    >
      {label}
    </Text>
    <Box
      style={{
        flex: 1,
        borderBottom: '1px solid var(--mantine-color-gold-7)',
        marginBottom: '4px',
        minWidth: '50px',
      }}
    />
    <Text
      size='md'
      c='var(--mantine-color-gold-4)'
      ta='right'
    >
      {value}
    </Text>
  </Group>
);

export function GeneralTabTemp() {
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
          <GenderMale
            size={32} // Etwas größer gemacht, damit es gut zum Titel passt
            weight='duotone'
          />
        </ActionIcon>

        <Title
          order={2}
          style={{
            fontFamily: 'var(--mantine-font-family-headings)',
            fontSize: '2rem',
          }}
        >
          Waldelelf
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
          Lvl. 9
        </Badge>
      </Group>

      {/* --- HAUPT-DETAILS GRID --- */}
      <Grid
        gap='xl'
        mb='xl'
      >
        {/* Linke Spalte */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <DataField
            label='Alter'
            value={29}
          />
          <DataField
            label='Geburtsdatum'
            value='14.03.1997'
          />
          <DataField
            label='Beruf'
            value='Magicus'
          />
        </Grid.Col>

        {/* Rechte Spalte */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <DataField
            label='Relatives Alter'
            value={29}
          />
          <DataField
            label='Größe'
            value='178 cm'
          />
          <DataField
            label='Religion'
            value='keine'
          />
        </Grid.Col>

        {/* Volle Breite für längere Werte unten drunter */}
        <Grid.Col
          span={12}
          pt={0}
        >
          <DataField
            label='Familienstatus'
            value='ledig, zwei Geschwister'
          />
        </Grid.Col>
      </Grid>

      {/* --- SPRACHEN --- */}
      <Box mt='2xl'>
        <Group
          gap='xs'
          mb='sm'
        >
          <Translate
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
          <Badge
            size='lg'
            radius='xl'
            variant='outline'
            color='gold'
          >
            Elfisch
          </Badge>
          <Badge
            size='lg'
            radius='xl'
            variant='outline'
            color='gold'
          >
            Gemeine Zunge
          </Badge>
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
              <PencilSimple size={18} />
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
