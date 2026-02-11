import { RestIndexerProvider } from '@arkade-os/sdk';

const arkadeUrl = import.meta.env.VITE_ARKADE_URL;

if (!arkadeUrl) {
  throw new Error('VITE_ARKADE_URL is not set');
}

export const indexer = new RestIndexerProvider(arkadeUrl);
