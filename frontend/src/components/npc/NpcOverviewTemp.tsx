import { useState } from 'react';
import {
  SimpleGrid,
  Text,
  Group,
  Badge,
  Box,
  Image,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import npc1 from '../../assets/placeholder/Npc1.png';
import npc2 from '../../assets/placeholder/Npc2.png';
import { StyledModal } from '../global/styledModal/StyledModal';
import { StyledCard } from '../global/styledCard/StyledCard';

interface Npc {
  id: string;
  name: string;
  race: string;
  profession: string;
  imageUrl: string;
}
const DUMMY_NPCS: Npc[] = [
  {
    id: '1',
    name: 'Alaric Sternsucher',
    race: 'Mensch',
    profession: 'Gelehrter',
    imageUrl: npc1,
  },
  {
    id: '2',
    name: 'Lyra Mondschatten',
    race: 'Elf',
    profession: 'Alchemistin',
    imageUrl: npc2,
  },
];

export function NpcOverview() {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedNpc, setSelectedNpc] = useState<Npc | null>(null);

  const handleCardClick = (npc: Npc) => {
    setSelectedNpc(npc);
    open();
  };

  return (
    <Box p='xl'>
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
        spacing='xl'
      >
        {DUMMY_NPCS.map(npc => (
          <UnstyledButton
            key={npc.id}
            onClick={() => handleCardClick(npc)}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
            }}
          >
            <StyledCard p='lg'>
              <Image
                src={npc.imageUrl}
                h={220}
                alt={npc.name}
                mb='md'
                fallbackSrc='https://placehold.co/600x400?text=Bild+folgt'
                style={{
                  border: '1px solid var(--mantine-color-gold-7)',
                  objectFit: 'cover',
                }}
              />

              {/* Name des NPCs */}
              <Text
                fw={700}
                size='lg'
                mb='sm'
                style={{
                  fontFamily: 'var(--mantine-font-family-headings)',
                  whiteSpace: 'normal',
                  overflowWrap: 'break-word',
                }}
              >
                {npc.name}
              </Text>

              {/* Rasse und Beruf nebeneinander als Pills/Badges */}
              <Group gap='xs'>
                <Badge
                  color='gold'
                  variant='outline'
                  radius='xl'
                  size='sm'
                >
                  {npc.race}
                </Badge>
                <Badge
                  color='gray'
                  variant='light'
                  radius='xl'
                  size='sm'
                >
                  {npc.profession}
                </Badge>
              </Group>
            </StyledCard>
          </UnstyledButton>
        ))}
      </SimpleGrid>

      {/* Modal für die Detailansicht */}
      <StyledModal
        opened={opened}
        onClose={close}
        title={selectedNpc?.name || 'NPC Details'}
      >
        {selectedNpc && (
          <Box pt='xl'>
            <Text
              c='var(--mantine-color-gold-4)'
              mb='xl'
              lh={1.6}
            >
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy
              eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
              voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet
              clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit
              amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed
              diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet
              clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit
              amet.
            </Text>

            <Group>
              <Text>Rasse:</Text>
              <Badge color='gold'>{selectedNpc.race}</Badge>
            </Group>

            <Group mt='sm'>
              <Text>Beruf:</Text>
              <Badge color='navy'>{selectedNpc.profession}</Badge>
            </Group>
          </Box>
        )}
      </StyledModal>
    </Box>
  );
}
