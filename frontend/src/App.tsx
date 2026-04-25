import './App.css';
import '@mantine/core/styles.css';
import { Chip, MantineProvider, Title } from '@mantine/core';
import { mantineTheme } from './theme.ts';

function App() {
  return (
    <MantineProvider theme={mantineTheme}>
      <Chip defaultChecked>Awesome chip</Chip>
      <Title order={1}>Lorem Ipsum</Title>
    </MantineProvider>
  );
}

export default App;
