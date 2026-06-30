import { Box, Button, Grid, Group, Image, Loader, Text, Title } from '@mantine/core';
import { useDisclosure, useElementSize } from '@mantine/hooks';
import {
  PencilSimple,
  SignOutIcon,
  UserPlusIcon,
  UsersThree,
} from '@phosphor-icons/react';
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

type CampaignDetailTabProps = {
  campaign: CampaignSelectType;
  isDM: boolean;
};

export function CampaignDetailTab({ campaign, isDM }: CampaignDetailTabProps) {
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
  const [leaveOpened, { open: openLeave, close: closeLeave }] = useDisclosure(false);

  const { ref: imageColumnRef, height: imageColumnHeight } = useElementSize();

  const handleCardClick = (character: CharacterWithPlayerType) => {
    setSelectedCharacter(character);
    open();
  };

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
            radius={0}
            variant='outline'
            size='xs'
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
              mt='lg'
            >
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
          ) : (
            <Button
              leftSection={<SignOutIcon size={16} />}
              variant='light'
              color='red'
              onClick={openLeave}
              mt='lg'
            >
              Kampagne verlassen
            </Button>
          )
        }
      />

      <Box
        mt='xl'
        mb='xl'
      >
        <StyledDividerWithLabel label='Charaktere in der Kampagne' />
      </Box>

      {isLoadingCharacters ? (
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
      {isDM ? (
        <Group
          justify='flex-end'
          align='center'
          mb='xl'
        >
          <Button
            leftSection={<UserPlusIcon size={16} />}
            variant='outline'
            disabled
          >
            Charakter hinzufügen
          </Button>
        </Group>
      ) : null}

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
