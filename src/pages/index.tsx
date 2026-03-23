import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Layout from '@/components/Layout';

export default function StartPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!password) {
      setError('Enter your password');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      router.push('/application');
    }, 800);
  };

  return (
    <>
      <Head>
        <title>Sign in – UK Visa Application | GOV.UK</title>
        <meta name="description" content="Sign in to continue your UK visa application" />
      </Head>
      <Layout currentStep={1} showStepNav={false} userName="">
        <div className="govuk-grid-row">
          <div className="govuk-grid-column-two-thirds">
            <h1 className="govuk-heading-l">Sign in to your UK visa application</h1>

            <p className="govuk-body" style={{ fontSize: 19, marginBottom: 20 }}>How long it takes you to complete the application will depend on your particular situation. You will be able to save your application and come back to it at another time if you need to.</p>
            <p className="govuk-body" style={{ color: '#0b0c0c', fontSize: 19, marginBottom: 30 }}>If you are inactive for 25 minutes you will be automatically logged out.</p>

            <form onSubmit={handleSignIn} noValidate>
              <div className={`govuk-form-group${error ? ' govuk-form-group--error' : ''}`} style={{ marginBottom: 20 }}>
                <label className="govuk-label" htmlFor="password" style={{ fontWeight: 400, marginBottom: 10 }}>
                  Enter your password
                </label>
                {error && <p id="password-error" className="govuk-error-message" role="alert">{error}</p>}
                <input
                  id="password"
                  className="govuk-input"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  aria-describedby={error ? 'password-error' : undefined}
                  autoComplete="current-password"
                  style={{ maxWidth: 350, height: 40, border: '2px solid #0b0c0c' }}
                />
              </div>
              <p className="govuk-body" style={{ marginBottom: 20 }}><a href="#" className="govuk-link" style={{ fontSize: 19 }}>I forgot my password</a></p>
              <button
                id="sign-in-btn"
                type="submit"
                className="govuk-button"
                disabled={loading}
                style={{ background: '#00703c', border: 'none', padding: '10px 20px', fontSize: 19, fontWeight: 400 }}
              >
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          </div>
        </div>
      </Layout>
    </>
  );
}
