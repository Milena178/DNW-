import './App.css';
import '@mantine/core/styles.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Chip, MantineProvider } from '@mantine/core';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider>
        <Chip defaultChecked>Awesome chip</Chip>
      </MantineProvider>
    </QueryClientProvider>
  );
}

export default App;
