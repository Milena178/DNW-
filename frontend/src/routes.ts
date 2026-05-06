import { createBrowserRouter } from 'react-router';
import App from './App';
import { StartPage } from './pages/StartPage';
import { CharacterPage } from './pages/CharacterPage';
import { SingleCharacterPage } from './pages/SingleCharacterPage';
// import { CampaignsOverviewPage } from './pages/campaigns/CampaignsOverviewPage';
import { CampaignDetailPage } from './pages/campaign/CampaignDetailPage';

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      { index: true, Component: StartPage },
      {
        path: 'character',
        Component: CharacterPage,
        children: [{ path: ':id', Component: SingleCharacterPage }],
      },
      // {
      //   path: 'campaigns',
      //   Component: CampaignsOverviewPage,
      // },
      {
        path: 'campaign/:id/:tab?',
        Component: CampaignDetailPage,
      },
    ],
  },
]);

export default router;
