import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Chip, MantineProvider } from '@mantine/core';
import './App.css';
import '@mantine/core/styles.css';

import { CharacterSheet } from './components/CharacterSheet';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider>
        <Chip defaultChecked>Awesome chip</Chip>
        <CharacterSheet id={1} />
      </MantineProvider>
    </QueryClientProvider>
  );
}

export default App;
