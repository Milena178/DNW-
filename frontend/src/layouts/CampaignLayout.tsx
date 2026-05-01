import { Outlet } from 'react-router';
import { Box, Stack } from '@mantine/core';
import { CampaignNavigation } from '../components/campaign/CampaignNavigationTabs';

export function CampaignLayout() {
  return (
    <Stack gap='xs'>
      <Box>
        <CampaignNavigation />
      </Box>
      <Box>
        <Outlet />
      </Box>
    </Stack>
  );
}
