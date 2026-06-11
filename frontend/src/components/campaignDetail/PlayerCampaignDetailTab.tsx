import {
  Button,
  Divider,
  Grid,
  Group,
  Image,
  Loader,
  Spoiler,
  Text,
  Title,
} from '@mantine/core';
import { SignOutIcon, UserPlusIcon } from '@phosphor-icons/react';
import hero from '../../assets/campaign-fallback.jpg';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import { useQuery } from '@tanstack/react-query';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import { fetchCharacterByCampaignId } from '../../api/character';
import { CharacterCard } from '../character/CharacterCard';
import { CharacterDetailModal } from '../character/CharacterDetailModal';
import styles from './CampaignDetailTab.module.css';
import { StyledCard } from '../global/styledCard/StyledCard';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import { getCampaignImage } from '../../utils/campaignImage';
import { LeaveCampaignModal } from './LeaveCampaignModal';
import { CampaignPlayersSection } from './CampaignPlayersSection';

type CampaignDetailTabProps = {
  campaign: CampaignSelectType;
};

export function PlayerCampaignDetailTab({ campaign }: CampaignDetailTabProps) {
  const { data: characters = [], isLoading } = useQuery({
    queryKey: ['characters-in-campaign', campaign.id],
    queryFn: () => fetchCharacterByCampaignId(campaign.id),
  });

  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterSelectType | null>(
    null
  );

  const [leaveOpened, { open: openLeave, close: closeLeave }] = useDisclosure(false);

  const handleCardClick = (character: CharacterSelectType) => {
    setSelectedCharacter(character);
    open();
  };

  return (
    <div className={styles['overview-wrapper']}>
      {/* Hero Section */}
      <Grid align='flex-start'>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <StyledDivider />

          <Image
            src={getCampaignImage(campaign.id)}
            alt={campaign.title}
            className={styles['hero-image']}
            fallbackSrc={hero}
          />

          <StyledDivider />
        </Grid.Col>

        {/* Description */}
        {campaign.description && (
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title
              order={2}
              className={styles['hero-title']}
            >
              {campaign.title}
            </Title>
            <StyledCard p='xl'>
              <Spoiler
                maxHeight={230}
                showLabel='Mehr anzeigen'
                hideLabel='Weniger anzeigen'
                styles={{
                  control: {
                    marginTop: '1rem',
                    width: '100%',
                    textAlign: 'right',
                    color: 'var(--mantine-color-darkblue-3)',
                  },
                }}
              >
                <Text
                  size='md'
                  lh={1.7}
                  className={styles['description-text']}
                >
                  {campaign.description}
                </Text>
              </Spoiler>
            </StyledCard>
          </Grid.Col>
        )}
      </Grid>

      {/* Players Section */}
      <CampaignPlayersSection
        campaignId={campaign.id}
        actionButton={
          <Button
            leftSection={<SignOutIcon size={16} />}
            variant='light'
            color='red'
            onClick={openLeave}
          >
            Kampagne verlassen
          </Button>
        }
      />

      <Divider
        my='xl'
        color='var(--mantine-color-greyblue-3)'
        label={
          <Text
            fw={500}
            size='md'
            c='var(--mantine-color-greyblue-3)'
          >
            Charaktere in der Kampagne{' '}
          </Text>
        }
        labelPosition='center'
      />

      {/* Characters Section */}
      <Group
        justify='flex-end'
        align='center'
        mb='md'
      >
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

      {/* leave campaign modal */}
      <LeaveCampaignModal
        opened={leaveOpened}
        onClose={closeLeave}
        campaignId={campaign.id}
        campaignTitle={campaign.title}
      />
    </div>
  );
}
