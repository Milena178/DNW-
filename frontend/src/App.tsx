import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import './App.css';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { StrictMode } from 'react';
import { mantineTheme } from './theme';
import { Outlet } from 'react-router';
import { Header } from './components/header/Header';

const queryClient = new QueryClient();

function App() {
  return (
    <StrictMode>
      <MantineProvider theme={mantineTheme}>
        <Notifications
          position='bottom-left'
          zIndex={1000}
        />

        <QueryClientProvider client={queryClient}>
          <AppShell header={{ height: 70 }} >
            <AppShell.Header>
              <Header />
            </AppShell.Header>
            <AppShell.Main pt={`calc(var(--app-shell-header-height) + 1rem)`}>
              <Outlet />
            </AppShell.Main>
          </AppShell>

          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </MantineProvider>
    </StrictMode>
  );
}

export default App;
