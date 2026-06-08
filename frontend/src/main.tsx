/* eslint-disable check-file/filename-naming-convention */
import { createRoot } from 'react-dom/client';
import '@mantine/core/styles.css';
import './globalStyles.css';
import './index.css';
import { RouterProvider } from 'react-router/dom';
import router from './routes';

createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />);
