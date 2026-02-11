import { useState, useEffect } from 'react';
import { SingleKey } from '@arkade-os/sdk';
import { bech32 } from 'bech32';

const SK_STORAGE_KEY = 'game-of-arks:nsec';

function hexToNsec(hex: string): string {
  const bytes = hex.match(/.{2}/g)!.map(b => parseInt(b, 16));
  const words = bech32.toWords(Uint8Array.from(bytes));
  return bech32.encode('nsec', words, 90);
}

function nsecToHex(nsec: string): string {
  const { words } = bech32.decode(nsec, 90);
  const bytes = bech32.fromWords(words);
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

export function useIdentity() {
  const [identity, setIdentity] = useState<SingleKey | null>(null);
  const [pubkey, setPubkey] = useState<string | null>(null);
  const [nsec, setNsec] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      let stored = localStorage.getItem(SK_STORAGE_KEY);
      let hex: string;

      if (stored) {
        if (stored.startsWith('nsec')) {
          hex = nsecToHex(stored);
        } else {
          hex = stored;
          stored = hexToNsec(hex);
          localStorage.setItem(SK_STORAGE_KEY, stored);
        }
      } else {
        const key = SingleKey.fromRandomBytes();
        hex = key.toHex();
        stored = hexToNsec(hex);
        localStorage.setItem(SK_STORAGE_KEY, stored);
      }

      const key = SingleKey.fromHex(hex);
      const pk = await key.xOnlyPublicKey();
      const pkHex = Array.from(pk).map(b => b.toString(16).padStart(2, '0')).join('');

      setIdentity(key);
      setNsec(stored);
      setPubkey(pkHex);
      setLoading(false);
    }

    init();
  }, []);

  return { identity, pubkey, nsec, loading };
}
