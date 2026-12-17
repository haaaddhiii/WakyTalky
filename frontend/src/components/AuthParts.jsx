import { useState } from 'react';
import Logo from './Logo';
import { BackIcon } from './icons';

export function AuthPage({ title, intro, onBack, children }) {
  return (
    <div className="auth">
      <button className="auth-home" onClick={onBack}><BackIcon size={16} weight={2.8} />Home</button>
      <main className="auth-main">
        <Logo size={64} />
        <h1>{title}</h1>
        <p className="auth-intro">{intro}</p>
        {children}
      </main>
    </div>
  );
}

export function UsernameField({ value, onChange, hint }) {
  return (
    <div className="field">
      <div className="field-top"><label htmlFor="username">Username</label></div>
      <input
        id="username"
        type="text"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck="false"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={hint ? 'username-hint' : undefined}
        required
      />
      {hint && <span id="username-hint" className="field-hint">{hint}</span>}
    </div>
  );
}

export function PasswordField({ id, label, value, onChange, autoComplete, shown, onToggle, invalid, children }) {
  return (
    <div className="field">
      <div className="field-top">
        <label htmlFor={id}>{label}</label>
        {onToggle && (
          <button type="button" onClick={onToggle} aria-label={shown ? 'Hide password' : 'Show password'}>
            {shown ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      <input
        id={id}
        type={shown ? 'text' : 'password'}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        required
      />
      {children}
    </div>
  );
}

export function useShown() {
  const [shown, setShown] = useState(false);
  return [shown, () => setShown((s) => !s)];
}
