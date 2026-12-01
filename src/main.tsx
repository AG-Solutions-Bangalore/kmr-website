import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.tsx'
import { queryClient } from './lib/query-client'
import { injectOrganizationSchema, initRouteSeoSync } from './seo/seo'

// Restore SSG query cache so the client starts with prerendered data.
function rehydrateSsgState(): void {
  try {
    const el = document.getElementById('kmr-query-state');
    const raw = el?.textContent;
    if (!raw) return;
    const state = JSON.parse(raw) as {
      queries?: Array<{ queryKey: readonly unknown[]; state?: { data?: unknown } }>;
    };
    for (const q of state.queries ?? []) {
      if (q?.queryKey && q?.state && 'data' in q.state) {
        // Seed as stale (updatedAt: 0) so SSG HTML hydrates without flash
        // while still refetching live CRM data (FAQs, testimonials, blogs) on load.
        queryClient.setQueryData(q.queryKey, q.state.data, { updatedAt: 0 });
      }
    }
  } catch {
    // Corrupt cache is non-fatal — the app refetches live data.
  }
}

rehydrateSsgState();
injectOrganizationSchema();
initRouteSeoSync();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
