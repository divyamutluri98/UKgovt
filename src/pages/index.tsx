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

            <div className="govuk-inset-text">
              <p>How long it takes you to complete the application will depend on your particular situation. You will be able to save your application and come back to it at another time if you need to.</p>
            </div>
            <p className="govuk-body" style={{ color: '#505a5f', fontSize: 16 }}>If you are inactive for 25 minutes you will be automatically logged out.</p>

            <form onSubmit={handleSignIn} noValidate>
              <div className={`govuk-form-group${error ? ' govuk-form-group--error' : ''}`}>
                <label className="govuk-label" htmlFor="password">
                  Enter your password
                </label>
                {error && <p id="password-error" className="govuk-error-message" role="alert">{error}</p>}
                <input
                  id="password"
                  className="govuk-input govuk-input--password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  aria-describedby={error ? 'password-error' : undefined}
                  autoComplete="current-password"
                />
              </div>
              <button
                id="sign-in-btn"
                type="submit"
                className="govuk-button"
                disabled={loading}
              >
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
            <p className="govuk-body"><a href="#" className="govuk-link">I forgot my password</a></p>
          </div>
          <div className="govuk-grid-column-one-third">
            <div className="govuk-card govuk-card--blue-border">
              <h2 className="govuk-heading-s">Need help?</h2>
              <p className="govuk-body-s">If you need help with your application call <strong>0300 790 6268</strong> (UK) or <strong>+44 203 875 4669</strong> (overseas).</p>
              <p className="govuk-body-s">Monday to Friday, 8am to 8pm (UK time).</p>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
