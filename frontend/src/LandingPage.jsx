import { useState } from 'react';
import './LandingPage.css';
import Logo from './components/Logo';

const GITHUB_URL = 'https://github.com/haaaddhiii/WakyTalky';

// [sender, what you see, what the server sees]
const DEMO = [
  ['them', 'Can I tell you something before everyone else finds out?', 'Vb3kQm+8TzLw0xRfHc7eYpN2sJd5aGu9iKqXoW4MtE6='],
  ['me', 'Of course. It stays between us', 'n8Rr/2LcPz5vTq0BgXyKe7HwJm='],
  ['them', 'I got the job!!', 'e4Wq9ZsM+1uY'],
  ['me', 'I KNEW IT. Dinner’s on me', 'Hx0oD6fVb2/jNa8RtUi3']
];

const Ask = ({ children }) => <h2 className="lp-ask">{children}</h2>;

export default function LandingPage({ isLoggedIn = false, onOpenChat, onGetStarted, onSignIn }) {
  const [serverView, setServerView] = useState(false);

  const cta = isLoggedIn
    ? <button className="lp-cta" onClick={onOpenChat}>Open your chats</button>
    : <button className="lp-cta" onClick={onGetStarted}>Create your account</button>;
  const signIn = isLoggedIn
    ? <button className="lp-textlink" onClick={onOpenChat}>Open chats</button>
    : <button className="lp-textlink" onClick={onSignIn}>Sign in</button>;

  return (
    <div className="lp">
      <div className={`lp-top ${serverView ? 'is-server' : ''}`}>
        <header className="lp-wrap lp-nav">
          <div className="lp-brand"><Logo size={32} />WakyTalky</div>
          {signIn}
        </header>

        <section className="lp-wrap lp-hero">
          <div className="lp-pitch">
            <h1>Talk like nobody’s listening in</h1>
            <p className="lp-lead">
              Every message is locked on your device before it’s sent. Our server passes it along
              without being able to read it.
            </p>
            {cta}
            {!isLoggedIn && <p className="lp-small">Free. No email or phone number.</p>}
          </div>

          <div className="lp-demo">
            <div className="lp-demo-lines">
              {DEMO.map(([who, plain, locked]) => (
                <div key={plain} className={`lp-line lp-${who}`}>{serverView ? locked : plain}</div>
              ))}
            </div>
            <button className="lp-link lp-flip" onClick={() => setServerView(!serverView)}>
              {serverView ? 'Back to what you see' : 'Show me what your server sees'}
            </button>
            <p className="lp-small" role="status">
              {serverView
                ? 'We can tell you two are talking, but not what about.'
                : 'Only the two of you can read this.'}
            </p>
          </div>
        </section>
      </div>

      <main>
        <div className="lp-wrap lp-talk">
          <section>
            <Ask>Wait, so you can’t read my messages?</Ask>
            <p className="lp-answer lp-answer-big">No. We can’t unlock them.</p>
            <p className="lp-more">
              Each message is locked with its own key, used once and thrown away. Our server only
              holds the scrambled version.
            </p>
          </section>

          <section>
            <Ask>How will I know they got it?</Ask>
            <div className="lp-receipt">14:06 · Read</div>
            <p className="lp-answer lp-answer-near">Like that. And you’ll see when they’re writing back.</p>
            <div className="lp-typing">maya is typing…</div>
          </section>

          <section>
            <Ask>I just sent that to the wrong person</Ask>
            <p className="lp-answer">Delete it, and it’s gone for both of you.</p>
          </section>

          <section>
            <Ask>What if I get a new phone?</Ask>
            <p className="lp-answer">Sign in with your password and your chats come with you.</p>
            <p className="lp-more">Don’t lose that password, though. We can’t reset it.</p>
          </section>
        </div>

        <div className="lp-night">
          <section className="lp-wrap">
            <Ask>It’s 2am and my screen is blinding</Ask>
            <p className="lp-answer lp-answer-big">Better?</p>
            <p className="lp-more">Dark mode follows your device, or you can switch it yourself.</p>
          </section>
        </div>

        <section className="lp-wrap lp-proof">
          <Ask>Why should I believe you?</Ask>
          <p className="lp-answer">You don’t have to. All the code is public.</p>
          <div className="lp-detail">
            <p>
              Keys are agreed with <strong>ECDH P-256</strong>, a fresh pair for every message, then run
              through <strong>HKDF-SHA-256</strong>. Messages are sealed with <strong>AES-256-GCM</strong>.
              Your key backup is locked with your password using <strong>PBKDF2</strong>, 250,000 rounds.
              It all runs on the encryption built into your browser.
            </p>
            <p>
              Two things it doesn’t do: we can still see who you message and when, and anyone who gets
              hold of your private key could read messages sent to you.
            </p>
          </div>
          <a className="lp-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">Read the code on GitHub</a>
        </section>

        <section className="lp-wrap lp-close">
          <h2>All you need is one friend</h2>
          {cta}
        </section>
      </main>

      <footer className="lp-wrap lp-footer">
        <span>Open source under the MIT License</span>
        <span className="lp-footer-links">
          <a className="lp-textlink" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          {signIn}
        </span>
      </footer>
    </div>
  );
}
