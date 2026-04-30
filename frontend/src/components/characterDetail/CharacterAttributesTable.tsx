import { Card, Table, Text, Stack } from '@mantine/core';
import type { CharacterSelectType } from '@shared/db/schema/characters';

interface CharacterAttributesTableProps {
  character: CharacterSelectType;
}

// Mock data for attributes and talents
// TODO: Replace with actual data from database when available
const ATTRIBUTES = [
  { name: 'Strength', value: 8 },
  { name: 'Dexterity', value: 14 },
  { name: 'Constitution', value: 10 },
  { name: 'Intelligence', value: 12 },
  { name: 'Wisdom', value: 11 },
  { name: 'Charisma', value: 9 },
];

const TALENTS = [
  { name: 'Swordmastery', level: 3 },
  { name: 'Archery', level: 2 },
  { name: 'Evasion', level: 2 },
  { name: 'Stealth', level: 4 },
  { name: 'Survival', level: 1 },
];

export function CharacterAttributesTable(_props: CharacterAttributesTableProps) {
  return (
    <Card
      padding='lg'
      shadow='sm'
      withBorder
      flex='1'
      mih={400}
    >
      <Stack gap='lg'>
        {/* Attributes Section */}
        <div>
          <Text
            size='sm'
            fw={600}
            mb='md'
            c='dimmed'
          >
            ATTRIBUTES
          </Text>
          <Table striped>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Attribute</Table.Th>
                <Table.Th align='right'>Value</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {ATTRIBUTES.map(attr => (
                <Table.Tr key={attr.name}>
                  <Table.Td>{attr.name}</Table.Td>
                  <Table.Td align='right'>{attr.value}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </div>

        {/* Talents Section */}
        <div>
          <Text
            size='sm'
            fw={600}
            mb='md'
            c='dimmed'
          >
            TALENTS
          </Text>
          <Table striped>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Talent</Table.Th>
                <Table.Th align='right'>Level</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {TALENTS.map(talent => (
                <Table.Tr key={talent.name}>
                  <Table.Td>{talent.name}</Table.Td>
                  <Table.Td align='right'>{talent.level}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </div>
      </Stack>
    </Card>
  );
}
