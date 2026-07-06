import { createBrowserRouter } from 'react-router';
import App from './App';
import { StartPage } from './pages/index/StartPage';
import { CharacterSingleViewPage } from './pages/character/[id]/CharacterSingleViewPage';
import { CampaignDetailPage } from './pages/campaign/CampaignDetailPage';
import { CampaignOverviewPage } from './pages/dashboard/CampaignOverviewPage';
import { CharacterCreatePage } from './pages/character/create/CharacterCreatePage';
import { AuthPage } from './pages/auth/AuthPage';
import { ArchivedCampaignsPage } from './pages/campaign/ArchivedCampaignsPage';
import { TestPage } from './pages/testpage/TestPage';
import { CreateCampaignPage } from './pages/campaign/create/CreateCampaignPage';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { MyCharactersPage } from './pages/character/MyCharactersPage';
import { ProfilePage } from './pages/auth/ProfilePage';
import { RulesPage } from './pages/rules/RulesPage';
import { CharacterDetailPage } from './pages/character/[id]/CharacterDetailPage';

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      // --- ÖFFENTLICHE ROUTEN ---
      { index: true, Component: StartPage },
      { path: 'login', Component: AuthPage },
      { path: 'rules', Component: RulesPage },
      { path: 'testpage', Component: TestPage },

      // --- GESCHÜTZTE ROUTEN (Nur mit Login) ---
      {
        Component: ProtectedRoute,
        children: [
          { path: 'my-characters', Component: MyCharactersPage },
          { path: 'profile', Component: ProfilePage },
          // Charaktere
          {
            path: 'character',
            children: [
              { path: ':id', Component: CharacterSingleViewPage },
              { path: 'detail/:characterId', Component: CharacterDetailPage },
              { path: 'create', Component: CharacterCreatePage },
            ],
          },
          // Kampagnen
          { path: 'dashboard', Component: CampaignOverviewPage },
          { path: 'campaigns/archived', Component: ArchivedCampaignsPage },
          { path: 'campaign/:id/:tab?', Component: CampaignDetailPage },
          { path: 'campaign/create', Component: CreateCampaignPage },
        ],
      },
    ],
  },
]);

export default router;
