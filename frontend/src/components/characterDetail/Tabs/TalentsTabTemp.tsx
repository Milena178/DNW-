import { Box, Group, Title, ActionIcon, Text, Stack, Card } from '@mantine/core';
import { Trophy } from '@phosphor-icons/react';

export function TalentsTabTemp() {
  return (
    <Box p='md'>
      {/* --- HEADER --- */}
      <Group
        mb='xl'
        align='center'
      >
        <ActionIcon
          variant='transparent'
          color='gold'
          size='xl'
        >
          <Trophy
            size={32}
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
          Talente
        </Title>
      </Group>

      {/* --- EMPTY STATE --- */}
      <Card
        p='xl'
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
          minHeight: '300px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Stack
          align='center'
          gap='md'
        >
          <Trophy
            size={64}
            weight='light'
            color='var(--mantine-color-gray-6)'
          />

          <Title
            order={3}
            c='var(--mantine-color-gold-4)'
            style={{ fontFamily: 'var(--mantine-font-family-headings)' }}
          >
            Keine Talente bisher
          </Title>

          <Text
            c='dimmed'
            ta='center'
            maw={400}
            lh={1.5}
            style={{
              whiteSpace: 'normal',
              overflowWrap: 'break-word',
            }}
          >
            Du verfügst momentan über keinerlei Talente. Sobald du welche erlangst, werden
            sie hier angezeigt.
          </Text>
        </Stack>
      </Card>
    </Box>
  );
}
