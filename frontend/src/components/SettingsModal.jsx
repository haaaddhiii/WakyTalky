import Modal from './Modal';
import Avatar from './Avatar';
import { BackIcon, CloseIcon } from './icons';

const THEMES = [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']];

export default function SettingsModal({ currentUser, theme, setTheme, onClose, onLogout, onDeleteAccount }) {
  return (
    <Modal className="settings" labelledBy="settings-title" onClose={onClose}>
      <button className="settings-back" onClick={onClose}><BackIcon size={24} weight={2.6} />Chats</button>
      <div className="settings-head">
        <h2 id="settings-title">Settings</h2>
        <button className="settings-close" onClick={onClose} aria-label="Close settings">
          <CloseIcon size={15} weight={3} />
        </button>
      </div>

      <div className="settings-me">
        <Avatar name={currentUser} size={54} open />
        <div>
          <div className="settings-name">{currentUser}</div>
          <div className="settings-hint">Friends find you by this username</div>
        </div>
      </div>

      <div className="settings-look">
        <span id="look-label" className="settings-label">Appearance</span>
        <div className="segments" role="group" aria-labelledby="look-label">
          {THEMES.map(([id, name]) => (
            <button key={id} aria-pressed={theme === id} onClick={() => setTheme(id)}>{name}</button>
          ))}
        </div>
      </div>

      <div>
        <div className="settings-label">Message keys</div>
        <div className="settings-hint">
          Backed up and locked with your password. Sign in on another device to bring your chats with you.
        </div>
      </div>

      <div className="settings-actions">
        <button className="settings-signout" onClick={onLogout}>Sign out</button>
        <button className="settings-delete" onClick={onDeleteAccount}>Delete account…</button>
      </div>
    </Modal>
  );
}
