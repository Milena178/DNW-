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
  Text,
  Title,
} from '@mantine/core';
import { UserPlusIcon } from '@phosphor-icons/react';
import hero from '../../assets/campaign-fallback.jpg';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterByCampaignId } from '../../api/character';
import styles from './CampaignDetailTab.module.css';

type CampaignDetailTabProps = {
  campaign: CampaignSelectType;
};

export function CampaignDetailTab({ campaign }: CampaignDetailTabProps) {
  const { data: characters = [], isLoading } = useQuery({
    queryKey: ['characters-in-campaign', campaign.id],
    queryFn: () => fetchCharacterByCampaignId(campaign.id),
  });

  return (
    <div className={styles['overview-wrapper']}>
      {/* Hero Section */}
      <div className={styles['hero-section']}>
        <Image
          src={hero}
          alt={campaign.title}
          className={styles['hero-image']}
          fallbackSrc={hero}
        />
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
            style={{ letterSpacing: '0.05em' }}
          >
            Beschreibung
          </Text>
          <Text
            size='md'
            lh={1.7}
            style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
          >
            {campaign.description}
          </Text>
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
                    style={{ flex: 1, minWidth: 0 }}
                  >
                    {/* Player name */}
                    <Text
                      size='xs'
                      c='dimmed'
                      fw={500}
                      tt='uppercase'
                      style={{ letterSpacing: '0.04em' }}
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
    </div>
  );
}
