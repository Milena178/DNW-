import { useQuery } from '@tanstack/react-query';
import { Outlet } from 'react-router';
import { fetchAllCharacters } from '../../api/character';
import { Grid } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import { CharacterCard } from '../../components/character/CharacterCard';
import { AddCharacterCard } from '../../components/character/AddCharacterCard';
import { CharacterDetailModal } from '../../components/character/CharacterDetailModal';

export const CharacterOverviewPage = () => {
  const { data } = useQuery({
    queryKey: ['allCharacters'],
    queryFn: () => fetchAllCharacters(),
  });

  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterSelectType | null>(
    null
  );

  const handleCardClick = (character: CharacterSelectType) => {
    setSelectedCharacter(character);
    open();
  };

  if (!data || data.length === 0) return <>KEINE CHARACTERE GEFUNDEN</>;

  return (
    <>
      {/* NAVIGATION TAB ?? */}

      <h1>Charaktere</h1>

      <Grid
        gap={{ base: 5, xs: 'md', md: 'xl', xl: 50 }}
        px='md'
      >
        {data.map(character => (
          <Grid.Col
            key={character.id}
            span={{ base: 12, sm: 6, md: 4 }}
          >
            <CharacterCard
              character={character}
              onClick={handleCardClick}
            />
          </Grid.Col>
        ))}

        {/* add new character */}
        <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
          <AddCharacterCard onClick={() => {}} />
        </Grid.Col>
      </Grid>

      {/* show detail modal */}
      <CharacterDetailModal
        character={selectedCharacter}
        opened={opened}
        onClose={close}
      />

      <Outlet />
    </>
  );
};
