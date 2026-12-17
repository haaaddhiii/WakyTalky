import { AuthPage, PasswordField, UsernameField, useShown } from './AuthParts';

export default function LoginView({
  username, setUsername, password, setPassword, error, busy, onSubmit, onBack, onSwitchToRegister
}) {
  const [shown, toggleShown] = useShown();
  return (
    <AuthPage title="Welcome back" intro="Sign in to unlock your chats on this device." onBack={onBack}>
      <form onSubmit={onSubmit}>
        <UsernameField value={username} onChange={setUsername} />
        <PasswordField
          id="password" label="Password" autoComplete="current-password"
          value={password} onChange={setPassword} shown={shown} onToggle={toggleShown} invalid={!!error}
        >
          {error && <span className="field-error" role="alert">{error}</span>}
        </PasswordField>
        <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <div className="auth-switch">
        New to WakyTalky? <button onClick={onSwitchToRegister}>Create an account</button>
      </div>
    </AuthPage>
  );
}
