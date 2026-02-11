import { useState } from 'react';

export default function SettingsMenu({ skHex, pubkey }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(null);

  function handleCopy(text, label) {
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
                  onClick={() => handleCopy(pubkey, 'pubkey')}
                >
                  {copied === 'pubkey' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="settings-field">
              <label className="settings-label">Secret Key (hex)</label>
              <div className="settings-value-row">
                <code className="settings-value settings-secret">{skHex}</code>
                <button
                  className="settings-copy"
                  onClick={() => handleCopy(skHex, 'sk')}
                >
                  {copied === 'sk' ? 'Copied' : 'Export'}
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
