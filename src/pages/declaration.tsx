import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Layout from '@/components/Layout';

const declarations = [
  'The information I have given in this application is true and correct to the best of my knowledge and belief.',
  'I understand that if I give false or misleading information this may result in my application being refused, my visa being cancelled, and I may be prosecuted.',
  'I understand that the UK Home Office may share information about me with other government departments and agencies.',
  'I consent to the UK Home Office checking the information I have provided against records held by other government departments.',
  'I understand that I must not travel to the UK until I have obtained a valid visa and that this must be endorsed in my current passport.',
  'I confirm that I have read and understood the Immigration Health Surcharge requirements.',
  'I declare that the documents I have submitted are genuine and authentic.',
];

export default function DeclarationPage() {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);
  const [confirmName, setConfirmName] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setError('You must confirm that you have read and agree to the declaration.');
      return;
    }
    if (!confirmName.trim()) {
      setError('Please enter your full name to confirm the declaration.');
      return;
    }
    setError('');
    setSubmitted(true);
    setTimeout(() => router.push('/pay'), 1000);
  };

  return (
    <>
      <Head>
        <title>Declaration – UK Visa | GOV.UK</title>
        <meta name="description" content="Read and sign the declaration for your UK visa application" />
      </Head>
      <Layout currentStep={4} completedSteps={[1, 2, 3]}>
        <span className="govuk-caption-l">Student visa application</span>
        <h1 className="govuk-heading-l">Declaration</h1>

        <div className="govuk-warning-text">
          <span className="govuk-warning-text__icon" aria-hidden="true">!</span>
          <div className="govuk-warning-text__text">
            <strong>Important:</strong> Read this declaration carefully before you sign. By continuing you agree to its terms.
          </div>
        </div>

        <p className="govuk-body">By submitting this application, SHAHEENA SHAIK declares that:</p>

        <div className="declare-box">
          <ol style={{ paddingLeft: 20, margin: 0 }}>
            {declarations.map((text, i) => (
              <li key={i} style={{ fontSize: 17, marginBottom: 12, lineHeight: 1.5 }}>{text}</li>
            ))}
          </ol>
        </div>

        <div className="govuk-inset-text" style={{ marginTop: 20 }}>
          <p><strong>Privacy notice:</strong> We will collect and use your personal information to process your visa application. Your information may be shared with other UK government departments. For more information, see our <a href="#" className="govuk-link">privacy policy</a>.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="govuk-notification-banner" role="alert" style={{ borderColor: '#d4351c' }}>
              <p className="govuk-body" style={{ color: '#d4351c', margin: 0 }}><strong>Error:</strong> {error}</p>
            </div>
          )}

          <div className="govuk-form-group">
            <div className="govuk-checkboxes__item">
              <input
                id="declaration-agree"
                type="checkbox"
                className="govuk-checkboxes__input"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
              />
              <label className="govuk-checkboxes__label" htmlFor="declaration-agree">
                I confirm that I have read and agree to the declaration above
              </label>
            </div>
          </div>

          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="confirm-name">
              Enter your full name to sign this declaration
            </label>
            <p className="govuk-hint">As it appears on your passport: SHAHEENA SHAIK</p>
            <input
              id="confirm-name"
              className="govuk-input"
              type="text"
              value={confirmName}
              onChange={e => setConfirmName(e.target.value)}
              placeholder="Full name"
              style={{ maxWidth: 400 }}
            />
          </div>

          <button
            id="sign-declaration-btn"
            type="submit"
            className="govuk-button govuk-button--large"
            disabled={submitted}
          >
            {submitted ? 'Submitted…' : 'Sign and continue to payment'}
          </button>
          <br />
          <a href="#" className="govuk-link" style={{ fontSize: 17 }}>Save and return later</a>
        </form>
      </Layout>
    </>
  );
}
