import { Carousel } from '@mantine/carousel';
import { Text, Stack, Image } from '@mantine/core';
import '@mantine/carousel/styles.css';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { useNavigate } from 'react-router';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import { CampaignManageModal } from './CampaignManageModal';
import campaign1 from '../../assets/campaign_1.png';
import campaign2 from '../../assets/campaign_2.png';
import campaign3 from '../../assets/campaign_3.png';
import campaign4 from '../../assets/campaign_4.png';
import campaign5 from '../../assets/campaign_5.png';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import { Button } from '../../components/global/button/Button';
import { CarouselArrow } from '../global/carouselArrow/CarouselArrow';
import './CampaignCarousel.css';
import { StyledCard } from '../global/styledCard/StyledCard';

const fake_img = [campaign1, campaign2, campaign3, campaign4, campaign5];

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
        height={420}
        slideSize='33.333333%'
        slideGap='md'
        emblaOptions={{ loop: true }}
        previousControlIcon={<CarouselArrow direction='left' />}
        nextControlIcon={<CarouselArrow direction='right' />}
      >
        {campaigns.map((campaign, index) => (
          <Carousel.Slide key={campaign.id}>
            <StyledCard
              shadow='sm'
              padding='md'
            >
              <StyledDivider />
              <Image
                src={fake_img[index % fake_img.length]}
                alt={campaign.title}
                height={140}
                mb='sm'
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
