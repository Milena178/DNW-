import { createBrowserRouter } from 'react-router';
import App from './App';
import { StartPage } from './pages/index/StartPage';
import { CharacterOverviewPage } from './pages/character/CharacterOverviewPage';
import { CharacterSingleViewPage } from './pages/character/[id]/CharacterSingleViewPage';
import { CampaignDetailPage } from './pages/campaign/CampaignDetailPage';
import { CampaignOverviewPage } from './pages/dashboard/CampaignOverviewPage';
import { CharacterCreatePage } from './pages/character/create/CharacterCreatePage';
import { AuthPage } from './pages/auth/AuthPage';

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      { index: true, Component: StartPage },
      { path: 'login', Component: AuthPage },
      {
        path: 'character',
        children: [
          { index: true, Component: CharacterOverviewPage },
          { path: ':id', Component: CharacterSingleViewPage },
          { path: 'create', Component: CharacterCreatePage },
        ],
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
