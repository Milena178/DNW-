import { Box, Grid, Group, Image, Loader, Text, Title } from '@mantine/core';
import { useDisclosure, useElementSize } from '@mantine/hooks';
import { PencilSimple } from '@phosphor-icons/react';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import type { CharacterWithPlayerType } from '@shared/index';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchCharacterByCampaignId } from '../../api/character';
import { getCampaignImage } from '../../utils/campaignImage';
import { CharacterCard } from '../character/CharacterCard';
import { CharacterDetailModal } from '../character/CharacterDetailModal';
import { EditCampaignModal } from '../campaign/EditCampaignModal';
import { StyledCard } from '../global/styledCard/StyledCard';
import {
  StyledDivider,
  StyledDividerWithLabel,
} from '../global/styledDivider/StyledDivider';
import { CampaignPlayersSection } from './CampaignPlayersSection';
import { InvitePlayerModal } from './InvitePlayerModal';
import { LeaveCampaignModal } from './LeaveCampaignModal';
import { ManagePlayersModal } from './ManagePlayersModal';
import styles from './CampaignDetailTab.module.css';
import { Button } from '../global/button/Button';
import { useSession } from '../../api/authClient';
import { useNavigate } from 'react-router';

type CampaignDetailTabProps = {
  campaign: CampaignSelectType;
  isDM: boolean;
};

export function CampaignDetailTab({ campaign, isDM }: CampaignDetailTabProps) {
  const { data: session } = useSession();

  const { data: characters = [], isLoading } = useQuery({
    queryKey: ['characters-in-campaign', campaign.id],
    queryFn: () => fetchCharacterByCampaignId(campaign.id),
  });

  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCharacter, setSelectedCharacter] =
    useState<CharacterWithPlayerType | null>(null);

  const [inviteOpened, { open: openInvite, close: closeInvite }] = useDisclosure(false);
  const [manageOpened, { open: openManage, close: closeManage }] = useDisclosure(false);
  const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const [leaveOpened, { close: closeLeave }] = useDisclosure(false);

  const { ref: imageColumnRef, height: imageColumnHeight } = useElementSize();

  const handleCardClick = (character: CharacterWithPlayerType) => {
    setSelectedCharacter(character);
    open();
  };

  const navigate = useNavigate();

  const alreadyHasCharacter = characters.some(c => c.userId === session?.user?.id);

  const descriptionMaxHeight = imageColumnHeight > 0 ? imageColumnHeight : 420;

  return (
    <div className={styles['overview-wrapper']}>
      <Group
        justify='center'
        wrap='wrap'
        align='center'
        mb='md'
      >
        <Title
          order={1}
          className={styles['hero-title']}
        >
          {campaign.title}
        </Title>
        {isDM ? (
          <Button
            onClick={openEdit}
            variant='outline'
          >
            <PencilSimple size={20} />
          </Button>
        ) : null}
      </Group>

      <Grid align='flex-start'>
        <Grid.Col
          span={{ base: 12, md: 6 }}
          ref={imageColumnRef}
        >
          <StyledDivider />
          <Image
            src={campaign.image || undefined}
            alt={campaign.title}
            className={styles['hero-image']}
            fallbackSrc={getCampaignImage(campaign.id)}
          />
          <StyledDivider />
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <div className={styles['description-wrapper']}>
            <StyledCard
              p='xl'
              className={styles['description-card']}
              style={{ height: descriptionMaxHeight }}
            >
              <Text
                size='md'
                lh={1.7}
                className={styles['description-text']}
              >
                {campaign.description?.trim() || 'Keine Beschreibung vorhanden.'}
              </Text>
            </StyledCard>
          </div>
        </Grid.Col>
      </Grid>

      <CampaignPlayersSection
        campaignId={campaign.id}
        actionButton={
          isDM ? (
            <Group
              gap='sm'
              align='center'
              justify='flex-end'
            >
              <Button
                variant='outline'
                onClick={openManage}
              >
                Spieler verwalten
              </Button>
              <Button
                variant='outline'
                onClick={openInvite}
              >
                Spieler einladen
              </Button>
            </Group>
          ) : null
        }
      />

      <Box
        mt='xl'
        mb='xl'
      >
        <StyledDividerWithLabel label='Charaktere in der Kampagne' />
      </Box>

      {!isDM && !alreadyHasCharacter ? (
        <Group
          justify='flex-end'
          align='center'
        >
          <Button
            variant='outline'
            disabled={alreadyHasCharacter || isLoading}
            onClick={() => navigate(`/character/create?campaignId=${campaign.id}`)}
          >
            Charakter erstellen
          </Button>
        </Group>
      ) : null}

      {isLoading ? (
        <Group justify='center'>
          <Loader />
        </Group>
      ) : (
        <Grid
          gap='md'
          mb='xl'
        >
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
      {isDM ? (
        <>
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
        </>
      ) : (
        <LeaveCampaignModal
          opened={leaveOpened}
          onClose={closeLeave}
          campaignId={campaign.id}
          campaignTitle={campaign.title}
        />
      )}
    </div>
  );
}
