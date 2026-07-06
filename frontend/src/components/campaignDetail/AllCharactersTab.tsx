import { Alert, Box, Center, Loader, SimpleGrid, Text, Title } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterByCampaignId } from '../../api/character';
import type { CharacterWithPlayerType } from '@shared/index';
import { CharacterCard } from '../character/CharacterCard';
import { StyledDivider } from '../global/styledDivider/StyledDivider';

interface AllCharactersTabProps {
  campaignId: number;
  // eslint-disable-next-line no-unused-vars
  onCharacterClick: (character: CharacterWithPlayerType) => void;
}

export function AllCharactersTab({
  campaignId,
  onCharacterClick,
}: AllCharactersTabProps) {
  const {
    data: characters,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['characters', 'campaign', campaignId],
    queryFn: () => fetchCharacterByCampaignId(campaignId),
    enabled: !!campaignId,
  });

  if (isLoading) {
    return (
      <Center p='xl'>
        <Loader />
      </Center>
    );
  }

  if (error) {
    return (
      <Alert
        title='Fehler'
        color='red'
      >
        {error instanceof Error
          ? error.message
          : 'Charaktere konnten nicht geladen werden'}
      </Alert>
    );
  }

  return (
    <Box>
      <Title
        order={1}
        ta='center'
        mb='sm'
        style={{ fontFamily: 'var(--mantine-font-family-headings)' }}
      >
        Alle Charaktere in deiner Kampagne
      </Title>
      <StyledDivider />

      {!characters || characters.length === 0 ? (
        <Text
          c='dimmed'
          mt='xl'
        >
          Keine Charaktere in dieser Kampagne.
        </Text>
      ) : (
        <SimpleGrid
          mt='xl'
          cols={{ base: 1, sm: 2, lg: 3 }}
          spacing='lg'
        >
          {characters.map(character => (
            <CharacterCard
              key={character.id}
              character={character}
              onClick={onCharacterClick}
            />
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}
