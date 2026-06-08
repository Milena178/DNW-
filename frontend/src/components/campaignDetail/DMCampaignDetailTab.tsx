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
import { PencilSimple, UserPlusIcon, UsersThree } from '@phosphor-icons/react';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { useQuery } from '@tanstack/react-query';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import { fetchCharacterByCampaignId } from '../../api/character';
import { CharacterCard } from '../character/CharacterCard';
import { CharacterDetailModal } from '../character/CharacterDetailModal';
import styles from './CampaignDetailTab.module.css';
import { StyledCard } from '../global/styledCard/StyledCard';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import { InvitePlayerModal } from './InvitePlayerModal';
import { CampaignPlayersSection } from './CampaignPlayersSection';
import { ManagePlayersModal } from './ManagePlayersModal';
import type { CharacterWithPlayerType } from '@shared/index';
import { getCampaignImage } from '../../utils/campaignImage';
import { EditCampaignModal } from '../campaign/EditCampaignModal';

type CampaignDetailTabProps = {
  campaign: CampaignSelectType;
};

export function DMCampaignDetailTab({ campaign }: CampaignDetailTabProps) {
  const { data: characters = [], isLoading: isLoadingCharacters } = useQuery({
    queryKey: ['characters-in-campaign', campaign.id],
    queryFn: () => fetchCharacterByCampaignId(campaign.id),
  });

  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCharacter, setSelectedCharacter] =
    useState<CharacterWithPlayerType | null>(null);
  const [inviteOpened, { open: openInvite, close: closeInvite }] = useDisclosure(false);

  const [manageOpened, { open: openManage, close: closeManage }] = useDisclosure(false);

  const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);

  const handleCardClick = (character: CharacterWithPlayerType) => {
    setSelectedCharacter(character);
    open();
  };

  return (
    <div className={styles['overview-wrapper']}>
      {/* Hero Section */}
      <div className={styles['hero-section']}>
        <StyledDivider />

        <Image
          src={campaign.image || undefined}
          alt={campaign.title}
          className={styles['hero-image']}
          fallbackSrc={getCampaignImage(campaign.id)}
        />

        <StyledDivider />
        <div className={styles['hero-overlay']}>
          <Group justify='center'>
            <Title
              order={1}
              className={styles['hero-title']}
            >
              {campaign.title}
            </Title>
            <Button
              onClick={openEdit}
              radius={2}
              variant='outline'
            >
              <PencilSimple size={20} />
            </Button>
          </Group>
        </div>
      </div>

      {/* Description */}
      {campaign.description && (
        <StyledCard p='xl'>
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
        </StyledCard>
      )}

      {/* Players Section */}
      <CampaignPlayersSection
        campaignId={campaign.id}
        actionButton={
          <Group gap='sm'>
            <Button
              leftSection={<UsersThree size={16} />}
              variant='light'
              color='gray'
              onClick={openManage}
            >
              Spieler verwalten
            </Button>
            <Button
              leftSection={<UserPlusIcon size={16} />}
              variant='outline'
              onClick={openInvite}
            >
              Spieler einladen
            </Button>
          </Group>
        }
      />

      {/* Characters Section */}
      <Divider
        my='xl'
        label='Charaktere in der Kampagne'
        labelPosition='center'
      />
      <Group
        justify='space-between'
        align='center'
        mb='md'
      >
        <Text
          fw={600}
          size='lg'
        >
          {isLoadingCharacters ? '...' : `${characters.length} Charaktere`}
        </Text>
        <Button
          leftSection={<UserPlusIcon size={16} />}
          variant='outline'
          disabled
        >
          Charakter hinzufügen
        </Button>
      </Group>

      {isLoadingCharacters ? (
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

      <InvitePlayerModal
        opened={inviteOpened}
        onClose={closeInvite}
        campaignId={campaign.id}
      />
      <ManagePlayersModal
        opened={manageOpened}
        onClose={closeManage}
        campaignId={campaign.id}
      />

      <EditCampaignModal
        opened={editOpened}
        onClose={closeEdit}
        campaign={campaign}
      />
    </div>
  );
}
