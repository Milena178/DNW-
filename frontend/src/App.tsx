import '@mantine/core/styles.css';
import { AppShell, Chip, Title } from '@mantine/core';

function App() {
  return (
    <AppShell>
      <AppShell.Main>
        <Chip defaultChecked>Awesome chip</Chip>
        <Title order={1}>Lorem Ipsum</Title>
      </AppShell.Main>
    </AppShell>
  );
}

export default App;
