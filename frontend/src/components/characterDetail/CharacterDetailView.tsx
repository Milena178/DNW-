import { Title, Container, Flex, Loader, Center, Alert } from '@mantine/core';
import { CharacterInfoPanel } from './CharacterInfoPanel';
import { CharacterAttributesTable } from './CharacterAttributesTable';

import { useQuery } from '@tanstack/react-query';
import { fetchCharacter } from '../../api/character';

// const CHARACTER_MOCK: CharacterSelectType = {
//   id: 1,
//   name: 'Generic Character',
//   level: 1,
//   player: 'Player Name',
//   sex: 'male',
//   age: 25,
//   relativeAge: 25,
//   height: 180,
//   maritalStatus: 'Single',
//   religion: 'none',
//   languages: ['common'],
//   birthDate: new Date(),
//   ageStrength: 1,
//   race: 'human',
//   occupation: 'none',
//   createdAt: new Date().toISOString(),
//   updatedAt: new Date().toISOString(),
// };

export function CharacterDetailView({ id }: { id: string | undefined }) {
  const characterId = id ? parseInt(id, 10) : null;

  const {
    data: character,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['character', characterId],
    queryFn: () => (characterId ? fetchCharacter(characterId) : null),
    enabled: !!characterId,
  });

  if (!characterId) {
    return (
      <Alert
        title='Invalid ID'
        color='red'
      >
        Character ID is missing or invalid.
      </Alert>
    );
  }

  if (isLoading) {
    return (
      <Center py='xl'>
        <Loader />
      </Center>
    );
  }

  if (error || !character) {
    return (
      <Alert
        title='Error'
        color='red'
      >
        {error instanceof Error ? error.message : 'Failed to load character'}
      </Alert>
    );
  }

  return (
    <Container
      size='xl'
      py='lg'
    >
      <Title
        order={1}
        mb='xl'
      >
        {character.name}
      </Title>

      <Flex
        gap='lg'
        justify='flex-start'
        align='flex-start'
        wrap='wrap'
      >
        <CharacterInfoPanel character={character} />
        <CharacterAttributesTable character={character} />
      </Flex>
    </Container>
  );
}
