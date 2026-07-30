import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
const isProduction = command === 'build';
return {
  logLevel: 'error', // Suppress warnings, only show errors
  plugins: [
    // The Base44 builder integrations are development-only.
    //
    // They inject client code that reports navigation and analytics back to the
    // Base44 runtime. Outside that runtime those endpoints do not exist, so the
    // production bundle was POSTing to /api/apps/null/analytics/track/batch on
    // every page load — a guaranteed 404 per visitor, plus console noise, plus a
    // third party being told about traffic it has no part in. Keeping them on in
    // dev means the Base44 Builder still works when editing there.
    base44({
      // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
      // can be removed if the code has been updated to use the new SDK imports from @base44/sdk
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
      hmrNotifier: !isProduction,
      navigationNotifier: !isProduction,
      analyticsTracker: !isProduction,
      visualEditAgent: !isProduction,
    }),
    react(),
  ],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // The public site and the gated admin area share almost nothing. Splitting
    // the long-lived vendor code out of the route chunks means a content change
    // no longer invalidates React/framer for returning visitors.
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
    chunkSizeWarningLimit: 700,
  },
};
});
