import { useDisclosure } from '@mantine/hooks';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import styles from './CampaignCard.module.css';
import { StyledCard } from '../global/styledCard/StyledCard';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import { getCampaignImage } from '../../utils/campaignImage';
import { Stack, Image, Text } from '@mantine/core';
import { Button } from '../global/button/Button';
import { CampaignManageModal } from '../dashboard/CampaignManageModal';

type Props = {
  campaigns: CampaignSelectType[];
  isDM?: boolean;
  // eslint-disable-next-line no-unused-vars
  onArchive?: (id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onDelete?: (id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onRestore?: (id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onLeave?: (id: number) => void;
};

export function CampaignCard({
  campaigns,
  isDM = false,
  onArchive,
  onDelete,
  onRestore,
  onLeave,
}: Props) {
  const navigate = useNavigate();
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignSelectType | null>(
    null
  );

  const handleVerwalten = (campaign: CampaignSelectType) => {
    setSelectedCampaign(campaign);
    open();
  };

  const renderCard = (campaign: CampaignSelectType) => (
    <StyledCard
      key={campaign.id}
      shadow='sm'
      padding='md'
      className={styles['campaign-card']}
    >
      <StyledDivider />
      <Image
        src={campaign.image || undefined}
        alt={campaign.title}
        height={140}
        fallbackSrc={getCampaignImage(campaign.id)}
      />
      <StyledDivider />
      <Text className={styles['campaign-card-title']}>{campaign.title}</Text>
      <Stack
        gap='xs'
        className={styles['campaign-card-actions']}
      >
        <Button
          onClick={() => navigate(`/campaign/${campaign.id}`)}
          variant='filled'
        >
          Öffnen
        </Button>
        <Button
          onClick={() => handleVerwalten(campaign)}
          variant='outline'
        >
          Verwalten
        </Button>
      </Stack>
    </StyledCard>
  );

  return (
    <>
      <div className={styles['campaign-cards-grid']}>
        {campaigns.map(campaign => (
          <div
            key={campaign.id}
            className={styles['campaign-card-wrapper']}
          >
            {renderCard(campaign)}
          </div>
        ))}
      </div>

      <CampaignManageModal
        opened={opened}
        onClose={close}
        campaign={selectedCampaign}
        isDM={isDM}
        onArchive={onArchive}
        onDelete={onDelete}
        onRestore={onRestore}
        onLeave={onLeave}
      />
    </>
  );
}
