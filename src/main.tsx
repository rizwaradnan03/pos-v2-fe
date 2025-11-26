import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import ErrorBoundaryProvider from './providers/check/check-error-boundaries.tsx'
// import * as serviceWorkerRegistration from '@/lib/pwa.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundaryProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundaryProvider>
  </StrictMode>,
)

// serviceWorkerRegistration.register({
//   onUpdate: (registration) => {
//     if (registration.waiting) {
//       registration.waiting.postMessage({ type: 'SKIP_WAITING' });

//       registration.waiting.addEventListener('statechange', (event) => {
//         if ((event.target as ServiceWorker).state === 'activated') {
//           window.location.reload();
//         }
//       });
//     }
//   },
// });