import { Carousel } from '@mantine/carousel';
import { Text, Button, Stack } from '@mantine/core';
import '@mantine/carousel/styles.css';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { useNavigate } from 'react-router';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import { CampaignManageModal } from './CampaignManageModal';
import { StyledCard } from '../global/styledCard/StyledCard';

type Props = {
  campaigns: CampaignSelectType[];
  isDM?: boolean;
  // eslint-disable-next-line no-unused-vars
  onArchive?: (id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onDelete?: (id: number) => void;
};

export function CampaignCarousel({
  campaigns,
  isDM = false,
  onArchive,
  onDelete,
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

  return (
    <>
      <Carousel
        withIndicators
        height={200}
        slideSize='33.333333%'
        slideGap='md'
        emblaOptions={{ loop: true }}
      >
        {campaigns.map(campaign => (
          <Carousel.Slide key={campaign.id}>
            <StyledCard
              shadow='sm'
              padding='md'
            >
              <Text
                fw={500}
                mb='sm'
              >
                {campaign.title}
              </Text>
              <Stack gap='xs'>
                <Button
                  fullWidth
                  onClick={() => navigate(`/campaign/${campaign.id}`)}
                >
                  Öffnen
                </Button>
                <Button
                  fullWidth
                  variant='outline'
                  color='gray'
                  onClick={() => handleVerwalten(campaign)}
                >
                  Verwalten
                </Button>
              </Stack>
            </StyledCard>
          </Carousel.Slide>
        ))}
      </Carousel>

      <CampaignManageModal
        opened={opened}
        onClose={close}
        campaign={selectedCampaign}
        isDM={isDM}
        onArchive={onArchive}
        onDelete={onDelete}
      />
    </>
  );
}
