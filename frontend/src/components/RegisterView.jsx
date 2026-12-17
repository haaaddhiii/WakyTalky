import { AuthPage, PasswordField, UsernameField, useShown } from './AuthParts';
import { CheckIcon } from './icons';

export default function RegisterView({
  username, setUsername, password, setPassword, confirmPassword, setConfirmPassword,
  error, busy, onSubmit, onBack, onSwitchToLogin
}) {
  const [shown, toggleShown] = useShown();
  const rules = [
    ['At least 8 characters', password.length >= 8],
    ['Upper and lower case letters', /[a-z]/.test(password) && /[A-Z]/.test(password)],
    ['At least one number', /[0-9]/.test(password)]
  ];

  return (
    <AuthPage title="Create your account" intro="Just a username and password. No email or phone number." onBack={onBack}>
      <form onSubmit={onSubmit}>
        <UsernameField value={username} onChange={setUsername} hint="3 to 20 letters, numbers or underscores" />
        <PasswordField
          id="password" label="Password" autoComplete="new-password"
          value={password} onChange={setPassword} shown={shown} onToggle={toggleShown}
        >
          <ul className="rules">
            {rules.map(([label, met]) => (
              <li key={label} className={met ? 'is-met' : ''}>
                <span role="img" aria-label={met ? 'Done:' : 'Needed:'}><CheckIcon size={10} weight={4.5} /></span>
                {label}
              </li>
            ))}
          </ul>
        </PasswordField>
        <PasswordField
          id="confirm-password" label="Password again" autoComplete="new-password"
          value={confirmPassword} onChange={setConfirmPassword} shown={shown}
        />
        <p className="auth-warning">
          <strong>We can’t reset your password.</strong> If you forget it, you lose your account and your messages.
        </p>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
      <div className="auth-switch">
        Already have an account? <button onClick={onSwitchToLogin}>Sign in</button>
      </div>
    </AuthPage>
  );
}
