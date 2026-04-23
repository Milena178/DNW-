import './App.css';
import '@mantine/core/styles.css';
import { Chip, MantineProvider } from '@mantine/core';

function App() {
  return (
    <MantineProvider>
      <Chip defaultChecked>Awesome chip</Chip>
    </MantineProvider>
  );
}

export default App;
