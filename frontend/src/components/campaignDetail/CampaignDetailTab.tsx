import {
  Avatar,
  Button,
  Card,
  Divider,
  Grid,
  Group,
  Image,
  Loader,
  Stack,
  Spoiler,
  Text,
  Title,
} from '@mantine/core';
import { UserPlusIcon } from '@phosphor-icons/react';
import hero from '../../assets/campaign-fallback.jpg';
import campaignImg from '../../assets/campaign_1.png';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import { useQuery } from '@tanstack/react-query';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import { fetchCharacterByCampaignId } from '../../api/character';
import { CharacterCard } from '../character/CharacterCard';
import { CharacterDetailModal } from '../../components/character/CharacterDetailModal';
import styles from './CampaignDetailTab.module.css';
import { StyledDivider } from '../global/styledDivider/StyledDivider';

type CampaignDetailTabProps = {
  campaign: CampaignSelectType;
};

export function CampaignDetailTab({ campaign }: CampaignDetailTabProps) {
  const { data: characters = [], isLoading } = useQuery({
    queryKey: ['characters-in-campaign', campaign.id],
    queryFn: () => fetchCharacterByCampaignId(campaign.id),
  });

  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterSelectType | null>(
    null
  );

  const handleCardClick = (character: CharacterSelectType) => {
    setSelectedCharacter(character);
    open();
  };

  return (
    <div className={styles['overview-wrapper']}>
      {/* Hero Section */}
      <div className={styles['hero-section']}>
        <StyledDivider />
        <Image
          src={campaignImg}
          alt={campaign.title}
          className={styles['hero-image']}
          fallbackSrc={hero}
        />
        <StyledDivider />
        <div className={styles['hero-overlay']}>
          <Title
            order={1}
            className={styles['hero-title']}
          >
            {campaign.title}
          </Title>
        </div>
      </div>

      {/* Description */}
      {campaign.description && (
        <Card
          className={styles['description-card']}
          p='xl'
        >
          <Text
            fw={600}
            size='sm'
            c='dimmed'
            mb='xs'
            tt='uppercase'
            className={styles['description-label']}
          >
            Beschreibung
          </Text>
          <Spoiler
            maxHeight={80}
            showLabel='Mehr anzeigen'
            hideLabel='Weniger anzeigen'
          >
            <Text
              size='md'
              lh={1.7}
              className={styles['description-text']}
            >
              {campaign.description}
            </Text>
          </Spoiler>
        </Card>
      )}

      <Divider
        my='xl'
        label='Deine Mitspieler'
        labelPosition='center'
      />

      {/* Players Section */}
      <Group
        justify='space-between'
        align='center'
        mb='md'
      >
        <Text
          fw={600}
          size='lg'
        >
          {isLoading ? '...' : `${characters.length} Spieler`}
        </Text>
        <Button
          leftSection={<UserPlusIcon size={16} />}
          variant='outline'
          disabled
        >
          Spieler einladen
        </Button>
      </Group>

      {isLoading ? (
        <Group justify='center'>
          <Loader />
        </Group>
      ) : (
        <Grid gap='md'>
          {characters.map(character => (
            <Grid.Col
              key={character.id}
              span={{ base: 12, sm: 6, lg: 4 }}
            >
              <Card
                className={styles['player-card']}
                shadow='sm'
                withBorder
              >
                <Group
                  gap='md'
                  wrap='nowrap'
                >
                  <Avatar
                    size='lg'
                    radius='xl'
                    color='blue'
                  >
                    {character.player[0]}
                  </Avatar>

                  <Stack
                    gap={4}
                    className={styles['player-info-stack']}
                  >
                    {/* Player name */}
                    <Text
                      size='xs'
                      c='dimmed'
                      fw={500}
                      tt='uppercase'
                      className={styles['meta-label']}
                    >
                      Spieler
                    </Text>
                    <Text
                      fw={700}
                      size='md'
                      truncate
                    >
                      {character.player}
                    </Text>

                    <Divider my={4} />

                    {/* Character */}
                    <Text
                      size='xs'
                      c='dimmed'
                      fw={500}
                      tt='uppercase'
                      style={{ letterSpacing: '0.04em' }}
                    >
                      Spielt als
                    </Text>
                    <Text
                      fw={600}
                      size='sm'
                      truncate
                    >
                      {character.name}
                    </Text>
                  </Stack>
                </Group>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      )}

      <Divider
        my='xl'
        label='Charaktere'
        labelPosition='center'
      />

      {/* Characters Section */}
      <Group
        justify='space-between'
        align='center'
        mb='md'
      >
        <Text
          fw={600}
          size='lg'
        >
          {isLoading ? '...' : `${characters.length} Charaktere`}
        </Text>
        <Button
          leftSection={<UserPlusIcon size={16} />}
          variant='outline'
          disabled
        >
          Charakter hinzufügen
        </Button>
      </Group>

      {isLoading ? (
        <Group justify='center'>
          <Loader />
        </Group>
      ) : (
        <Grid gap='md'>
          {characters.map(character => (
            <Grid.Col
              key={character.id}
              span={{ base: 12, sm: 6, lg: 4 }}
            >
              <CharacterCard
                character={character}
                onClick={handleCardClick}
              />
            </Grid.Col>
          ))}
        </Grid>
      )}
      {/* show detail modal */}
      <CharacterDetailModal
        character={selectedCharacter}
        opened={opened}
        onClose={close}
      />
    </div>
  );
}
