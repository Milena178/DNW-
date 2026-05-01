import { createBrowserRouter } from 'react-router';
import App from './App';
import { StartPage } from './pages/StartPage';
import { CharacterPage } from './pages/CharacterPage';
import { SingleCharacterPage } from './pages/SingleCharacterPage';
import { CampaignLayout } from './layouts/CampaignLayout';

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
      },
    ],
  },
]);

export default router;
