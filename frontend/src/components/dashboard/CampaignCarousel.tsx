import { Carousel } from '@mantine/carousel';
import { Text, Button } from '@mantine/core';
import '@mantine/carousel/styles.css';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { useNavigate } from 'react-router';
import { StyledCard } from '../global/styledCard/StyledCard';

type Props = {
  campaigns: CampaignSelectType[];
};

export function CampaignCarousel({ campaigns }: Props) {
  const navigate = useNavigate();

  return (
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
            <Text fw={500}>{campaign.title}</Text>
            <Button onClick={() => navigate(`/campaign/${campaign.id}`)}>Öffnen</Button>
          </StyledCard>
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}
