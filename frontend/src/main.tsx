import { createRoot } from 'react-dom/client';
import '@mantine/core/styles.css';
import './index.css';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { StartPage } from './pages/StartPage.tsx';
import { CharacterPage } from './pages/CharacterPage.tsx';
import App from './App.tsx';

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      { index: true, Component: StartPage },
      { path: '/character', Component: CharacterPage },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />);
