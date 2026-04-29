import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell, Chip, Title } from '@mantine/core';
import './App.css';
import '@mantine/core/styles.css';

import { CharacterSheet } from './components/CharacterSheet';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppShell>
        <AppShell.Main>
          <Chip defaultChecked>Awesome chip</Chip>
          <Title order={1}>Lorem Ipsum</Title>

          <CharacterSheet id={1} />
        </AppShell.Main>
      </AppShell>

      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
