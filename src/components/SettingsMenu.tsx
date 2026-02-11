import { useState } from 'react';

interface SettingsMenuProps {
  nsec: string | null;
  pubkey: string | null;
}

export default function SettingsMenu({ nsec, pubkey }: SettingsMenuProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  function handleCopy(text: string, label: string) {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="settings">
      <button className="settings-toggle" onClick={() => setOpen(!open)}>
        &#9881;
      </button>
      {open && (
        <>
          <div className="settings-backdrop" onClick={() => setOpen(false)} />
          <div className="settings-panel">
            <h3 className="settings-title">Settings</h3>

            <div className="settings-field">
              <label className="settings-label">Your Public Key</label>
              <div className="settings-value-row">
                <code className="settings-value">{pubkey}</code>
                <button
                  className="settings-copy"
                  onClick={() => pubkey && handleCopy(pubkey, 'pubkey')}
                >
                  {copied === 'pubkey' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="settings-field">
              <label className="settings-label">Secret Key (nsec)</label>
              <div className="settings-value-row">
                <code className="settings-value settings-secret">{nsec}</code>
                <button
                  className="settings-copy"
                  onClick={() => nsec && handleCopy(nsec, 'sk')}
                >
                  {copied === 'sk' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <span className="settings-warning">Do not share this with anyone.</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
