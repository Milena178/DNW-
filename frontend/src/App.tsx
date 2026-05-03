import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell, MantineProvider, Title } from '@mantine/core';
import './App.css';
import '@mantine/core/styles.css';

import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { StrictMode } from 'react';
import { mantineTheme } from './theme';
import { Outlet } from 'react-router';
import { Header } from './components/Header';

const queryClient = new QueryClient();

function App() {
  return (
    <StrictMode>
      <MantineProvider theme={mantineTheme}>
        <QueryClientProvider client={queryClient}>
          <AppShell header={{ height: 60 }}>
            <AppShell.Header>
              <Header />
            </AppShell.Header>
            <AppShell.Main>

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
