import { Carousel } from '@mantine/carousel';
import { Card, Text } from '@mantine/core';
import '@mantine/carousel/styles.css';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';

type Props = {
  campaigns: CampaignSelectType[];
};

export function CampaignCarousel({ campaigns }: Props) {
  return (
    <Carousel
      withIndicators
      height={200}
      slideSize="33.333333%"
      slideGap="md"
      emblaOptions={{ loop: true }}
    >
      {campaigns.map((campaign) => (
        <Carousel.Slide key={campaign.id}>
          <Card shadow="sm" padding="md">
            <Text fw={500}>{campaign.title}</Text>
          </Card>
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}