import { useState, useEffect } from 'react';
import { SingleKey } from '@arkade-os/sdk';

const SK_STORAGE_KEY = 'game-of-arks:sk';

export function useIdentity() {
  const [identity, setIdentity] = useState(null);
  const [pubkey, setPubkey] = useState(null);
  const [skHex, setSkHex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      let hex = localStorage.getItem(SK_STORAGE_KEY);

      if (!hex) {
        const key = SingleKey.fromRandomBytes();
        hex = key.toHex();
        localStorage.setItem(SK_STORAGE_KEY, hex);
      }

      const key = SingleKey.fromHex(hex);
      const pk = await key.xOnlyPublicKey();
      const pkHex = Array.from(pk).map(b => b.toString(16).padStart(2, '0')).join('');

      setIdentity(key);
      setSkHex(hex);
      setPubkey(pkHex);
      setLoading(false);
    }

    init();
  }, []);

  return { identity, pubkey, skHex, loading };
}
