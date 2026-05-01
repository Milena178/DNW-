import { Outlet } from 'react-router';
import { Box, Stack, Title } from '@mantine/core';
import { CampaignNavigation } from '../components/campaign/CampaignNavigationTabs';

export function CampaignLayout() {
  return (
    <Stack gap='xs'>
      <Box>
        <CampaignNavigation />
      </Box>
      <Box>
        <Title order={2}>CampaignLayout</Title>
        <Outlet />
      </Box>
    </Stack>
  );
}
