import { createBrowserRouter, redirect } from 'react-router';
import App from './App';
import { StartPage } from './pages/StartPage';
import { CharacterPage } from './pages/CharacterPage';
import { SingleCharacterPage } from './pages/SingleCharacterPage';
import { CampaignLayout } from './layouts/CampaignLayout';
import { CampaignOverviewPage } from './pages/campaign/CampaignOverviewPage';
import { CampaignCharacterPage } from './pages/campaign/CampaignCharacterPage';
import { CampaignNpcsPage } from './pages/campaign/CampaignNpcsPage';
import { CampaignCraftingPage } from './pages/campaign/CampaignCraftingPage';
import { CampaignCreaturesPage } from './pages/campaign/CampaignCreaturesPage';
import { CampaignMaterialPage } from './pages/campaign/CampaignMaterialPage';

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
      // ── Kampagnen-Routen ───────────────────────────────────────────
      {
        path: 'campaign/:id',
        Component: CampaignLayout,
        children: [
          {
            index: true,
            loader: () => redirect('overview'),
          },
          { path: 'overview', Component: CampaignOverviewPage },
          { path: 'character', Component: CampaignCharacterPage },
          { path: 'npcs', Component: CampaignNpcsPage },
          { path: 'creatures', Component: CampaignCreaturesPage },
          { path: 'material', Component: CampaignMaterialPage },
          { path: 'crafting', Component: CampaignCraftingPage },
        ],
      },
    ],
  },
]);

export default router;
