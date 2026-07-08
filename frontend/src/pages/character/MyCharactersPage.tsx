import { Box, Container, Divider, Grid, Group, Loader, Text, Title } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { fetchMyCharacters } from '../../api/character';
import { MyCharacterCard } from '../../components/character/MyCharactersCard';
import { StyledDivider } from '../../components/global/styledDivider/StyledDivider';

export const MyCharactersPage = () => {
  const { data: myCharacters = [], isLoading } = useQuery({
    queryKey: ['my-characters'],
    queryFn: fetchMyCharacters,
  });

  return (
    <Container
      size='lg'
      py='xl'
    >
      <Title
        order={1}
        mb='sm'
      >
        Meine Charaktere
      </Title>

      <Box
        mt='lg'
        mb='xl'
      >
        <StyledDivider />
      </Box>
      {isLoading ? (
        <Group
          justify='center'
          mt='xl'
        >
          <Loader />
        </Group>
      ) : myCharacters.length === 0 ? (
        <Text
          mt='xl'
          ta='center'
        >
          Du spielst aktuell noch keine Charaktere in einer Kampagne.
        </Text>
      ) : (
        // später ergänzen dass hier nur lebende Charakter angezeigt werden
        <>
          <Title order={3}>Lebende Charaktere</Title>
          <Grid
            mt='xl'
            gap='md'
            justify='center'
          >
            {myCharacters.map(item => (
              <Grid.Col
                key={item.character.id}
                span={{ base: 12, sm: 6, lg: 4 }}
              >
                <MyCharacterCard data={item} />
              </Grid.Col>
            ))}
          </Grid>
        </>
      )}
      {/* hier nochmal das gleiche für tote Charaktere bauen ? */}
    </Container>
  );
};
