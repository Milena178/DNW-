import { Box, Title } from '@mantine/core';
import { CampaignNavigation } from '../components/campaign/CampaignNavigationTabs';

export function CampaignLayout() {
  return (
    <Box>
      <Title order={2}>CampaignLayout</Title>
      <CampaignNavigation />
    </Box>
  );
}
