import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell, MantineProvider } from '@mantine/core';
import './App.css';
import '@mantine/core/styles.css';

import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { StrictMode } from 'react';
import { mantineTheme } from './theme';
import { Outlet } from 'react-router';

const queryClient = new QueryClient();

function App() {
  return (
    <StrictMode>
      <MantineProvider theme={mantineTheme}>
        <QueryClientProvider client={queryClient}>
          <AppShell>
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
