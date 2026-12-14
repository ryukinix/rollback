import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@bruceblay/materia-ui/styles.css';
import './styles.css';
import { SoundProvider } from '@bruceblay/materia-ui';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SoundProvider defaultEnabled volume={0.35}>
      <App />
    </SoundProvider>
  </StrictMode>
);
