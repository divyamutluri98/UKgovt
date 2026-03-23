import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Layout from '@/components/Layout';

export default function StartPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const resp = await fetch('/api/app', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'signin',
          id: 'fe0925fa-7103-4961-9d55-f428742c8aa1',
          password
        }),
      });

      const data = await resp.json();
      if (data.success) {
        localStorage.setItem('appState', JSON.stringify(data.app));
        router.push('/application');
      } else {
        setError(data.message || 'Invalid password');
      }
    } catch (e) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Sign in – UK Visa Application | GOV.UK</title>
      </Head>
      <Layout currentStep={1} showStepNav={false} userName="">
        <h1 className="govuk-heading-l">Sign in to your UK visa application</h1>
        <p className="govuk-body" style={{ fontSize: 19 }}>How long it takes you to complete the application will depend on your particular situation. You will be able to save your application and come back to it at another time if you need to.</p>
        <p className="govuk-body" style={{ color: '#0b0c0c', fontSize: 19, marginBottom: 30 }}>If you are inactive for 25 minutes you will be automatically logged out.</p>

        <form onSubmit={handleSignIn} noValidate>
          {error && <p id="password-error" className="govuk-error-message" style={{ color: '#d4351c', fontWeight: 700, margin: '15px 0' }}>Error: {error}</p>}
          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="password" style={{ fontSize: 19, marginBottom: 10 }}>
              Enter your password
            </label>
            <input
              id="password"
              className="govuk-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ maxWidth: 350, height: 40, border: '2px solid #0b0c0c', outline: 'none' }}
            />
          </div>
          <p className="govuk-body" style={{ marginBottom: 20 }}><a href="#" className="govuk-link">I forgot my password</a></p>
          <button
            type="submit"
            className="govuk-button"
            disabled={loading}
            style={{ background: '#00703c', border: 'none', padding: '10px 20px', fontSize: 19, fontWeight: 400 }}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </Layout>
    </>
  );
}
