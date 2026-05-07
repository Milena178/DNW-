import { createBrowserRouter } from 'react-router';
import App from './App';
import { StartPage } from './pages/index/StartPage';
import { CharacterOverviewPage } from './pages/character/CharacterOverviewPage';
import { CharacterSingleViewPage } from './pages/character/[id]/CharacterSingleViewPage';
// import { CampaignsOverviewPage } from './pages/campaigns/CampaignsOverviewPage';
import { CampaignDetailPage } from './pages/campaign/CampaignDetailPage';
import { CampaignOverviewPage } from './pages/dashboard/CampaignOverviewPage';
import { AuthPage } from './pages/auth/AuthPage';

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      { index: true, Component: StartPage },
      { path: 'login', Component: AuthPage },
      {
        path: 'character',
        Component: CharacterOverviewPage,
        children: [{ path: ':id', Component: CharacterSingleViewPage }],
      },
      {
        path: 'dashboard',
        Component: CampaignOverviewPage,
      },
      {
        path: 'campaign/:id/:tab?',
        Component: CampaignDetailPage,
      },
    ],
  },
]);

export default router;
