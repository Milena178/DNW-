import { Carousel } from '@mantine/carousel';
import { Text, Stack, Image } from '@mantine/core';
import '@mantine/carousel/styles.css';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { useNavigate } from 'react-router';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import { CampaignManageModal } from './CampaignManageModal';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import { Button } from '../../components/global/button/Button';
import { CarouselArrow } from '../global/carouselArrow/CarouselArrow';
import './CampaignCarousel.css';
import { StyledCard } from '../global/styledCard/StyledCard';
import { getCampaignImage } from '../../utils/campaignImage';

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

  const renderCard = (campaign: CampaignSelectType) => (
    <StyledCard
      key={campaign.id}
      shadow='sm'
      padding='md'
    >
      <StyledDivider />
      <Image
        src={campaign.image || undefined}
        alt={campaign.title}
        height={140}
        mb='sm'
        fallbackSrc={getCampaignImage(campaign.id)}
      />
      <StyledDivider />
      <Text
        fw={500}
        mb='sm'
      >
        {campaign.title}
      </Text>
      <Stack gap='xs'>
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
      {campaigns.length > 3 ? (
        <Carousel
          withIndicators
          height={420}
          slideSize='33.333333%'
          slideGap='md'
          emblaOptions={{ loop: true }}
          previousControlIcon={<CarouselArrow direction='left' />}
          nextControlIcon={<CarouselArrow direction='right' />}
        >
          {campaigns.map(campaign => (
            <Carousel.Slide key={campaign.id}>{renderCard(campaign)}</Carousel.Slide>
          ))}
        </Carousel>
      ) : (
        <div className='campaign-cards-grid'>
          {campaigns.map(campaign => (
            <div
              key={campaign.id}
              className='campaign-card-wrapper'
            >
              {renderCard(campaign)}
            </div>
          ))}
        </div>
      )}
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
