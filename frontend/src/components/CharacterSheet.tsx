import { useQuery } from '@tanstack/react-query';
import { fetchCharacter } from '../api/character';
import { Card, Flex, Title } from '@mantine/core';
import hero from '../assets/hero-fallback.jpg';

export function CharacterSheet({ id }: { id: number }) {
  const {
    data: character,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacter(id),
  });

  if (isLoading) return <div>Loading...</div>;
  if (error || !character)
    return <div>Error: {error instanceof Error ? error.message : 'Unknown error'}</div>;

  return (
    <>
      <Title
        order={1}
        pb='md'
        c='dark'
      >
        {character.name}
      </Title>

      <Flex
        justify='center'
        align='center'
      >
        <Card
          padding='md'
          shadow='sm'
          withBorder
          orientation='horizontal'
          w='50%'
        >
          <Card.Section
            p='md'
            w='50%'
          >
            <img
              src={hero}
              alt='character'
              style={{
                width: '200px',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '8px',
              }}
            />
          </Card.Section>

          <Flex
            align='center'
            justify='center'
            direction='column'
            pis='xl'
          >
            <p>Level: {character.level}</p>
            <p>Gespielt von: {character.player}</p>
          </Flex>
        </Card>
      </Flex>
    </>
  );
}
