import React from 'react';
import ReactDOM from 'react-dom/client';

// --- The real design tokens, pulled straight from the repo root (no duplication). ---
// This is the runtime accent layer (--accent / --accent-hover / --accent-contrast).
// The steel ramp, status colors, radii and motion live in tailwind-preset.js, which
// the Tailwind config consumes via a relative path.
import '../../tokens.css';

// --- Fonts via @fontsource, matching the type tokens in the thesis. ---
// Display: Space Grotesk (500/600). Body/UI: Inter (400/500). Data: JetBrains Mono (400/500).
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';

// Alternate pairings, swapped at runtime by the font-pairing switcher.
// Archivo variable carries both weight (100-900) and width (62-125%) axes — the
// `wdth` file serves both "Machined" (font-stretch 125% = Expanded) and "Refined".
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/martian-mono/400.css';
import '@fontsource/martian-mono/500.css';
import '@fontsource/saira/500.css';
import '@fontsource/saira/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';

import './index.css';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
