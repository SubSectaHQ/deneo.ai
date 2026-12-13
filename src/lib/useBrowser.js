import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// Hydrate with the same markup that was served, then enable device controls.
export const useBrowser = () => useSyncExternalStore(subscribe, client, server);
