import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';

type PayStage = 'ihs-summary' | 'ihs-card' | 'ihs-success' | 'app-fee-summary' | 'app-fee-card' | 'app-fee-success';

export default function PayPage() {
  const router = useRouter();
  const [stage, setStage] = useState<PayStage>('ihs-summary');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [processing, setProcessing] = useState(false);
  const [cardError, setCardError] = useState('');
  const [ihsPaid, setIhsPaid] = useState(false);
  const [appFeePaid, setAppFeePaid] = useState(false);

  // Simulation of backend status check
  useEffect(() => {
    const checkStatus = async () => {
      // In a real app we'd fetch from /api/app
      const stored = localStorage.getItem('appState');
      if (stored) {
        const state = JSON.parse(stored);
        if (state.ihsPaid) setIhsPaid(true);
        if (state.appFeePaid) setAppFeePaid(true);
      }
    };
    checkStatus();
  }, []);

  const updateBackend = async (data: any) => {
    const current = JSON.parse(localStorage.getItem('appState') || '{}');
    const newState = { ...current, ...data };
    localStorage.setItem('appState', JSON.stringify(newState));
    // Simulate real backend call
    await fetch('/api/app', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update', id: 'fe0925fa-7103-4961-9d55-f428742c8aa1', data: newState }),
    });
  };

  const handleCardPay = async (nextStage: PayStage) => {
    setCardError('');
    if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name) {
      setCardError('Please fill in all card details');
      return;
    }
    setProcessing(true);
    setTimeout(async () => {
      setProcessing(false);
      setStage(nextStage);
      if (nextStage === 'ihs-success') await updateBackend({ ihsPaid: true });
      if (nextStage === 'app-fee-success') await updateBackend({ appFeePaid: true });
    }, 1500);
  };

  // ── IHS PAYMENT SUMMARY ──
  if (stage === 'ihs-summary') return (
    <>
      <Head><title>IHS Payment Summary – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <span className="govuk-caption-l">Step 5: Pay</span>
        <h1 className="govuk-heading-l" style={{ fontWeight: 700 }}>Immigration Health Surcharge payment summary</h1>

        <div className="govuk-warning-text" style={{ borderLeft: '10px solid #ffdd00', background: '#fff9e6', padding: '15px 20px', marginBottom: 30 }}>
            <span className="govuk-warning-text__icon" style={{ background: '#0b0c0c', color: '#fff', padding: '0 8px', borderRadius: '50%', fontWeight: 700 }}>!</span>
            <span className="govuk-warning-text__text" style={{ fontSize: 16 }}>
              There is an important notice on the page about **UK government restrictions starting 26 March 2026** for overseas applicants. Please read this carefully before paying.
            </span>
        </div>

        <dl className="govuk-summary-list">
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Applicant name</dt>
            <dd className="govuk-summary-list__value">SHAHEENA SHAIK</dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Date</dt>
            <dd className="govuk-summary-list__value">23 March 2026</dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Visa type</dt>
            <dd className="govuk-summary-list__value">Student visa</dd>
          </div>
        </dl>

        <table className="govuk-table" style={{ marginTop: 30 }}>
          <tbody className="govuk-table__body">
            <tr><td>Total amount payable</td><td className="text-right" style={{ fontSize: 24, fontWeight: 700 }}>₹2,47,618.03</td></tr>
          </tbody>
        </table>

        <div style={{ marginTop: 30 }}>
          <button id="pay-ihs-now" className="govuk-button" style={{ background: '#00703c', padding: '12px 30px', fontSize: 21 }} onClick={() => setStage('ihs-card')}>
            Pay now
          </button>
          &nbsp;&nbsp;
          <button className="govuk-button govuk-button--secondary" style={{ padding: '12px 30px', fontSize: 21 }} onClick={() => router.push('/declaration')}>
            Return to this application later
          </button>
        </div>
      </Layout>
    </>
  );

  // ── IHS CARD PAYMENT ──
  if (stage === 'ihs-card') return (
    <>
      <Head><title>IHS Card Payment – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <h1 className="govuk-heading-l">Enter your card details</h1>
        <p className="govuk-body" style={{ fontSize: 24, fontWeight: 700, marginBottom: 30 }}>Total to pay: ₹2,47,618.03</p>

        <div className="payment-card-form" style={{ maxWidth: 600 }}>
          {cardError && <p className="govuk-error-message">{cardError}</p>}
          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="card-number">Card number</label>
            <input id="card-number" className="govuk-input" type="text" maxLength={19} value={cardDetails.number} onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <div className="govuk-form-group">
              <label className="govuk-label" htmlFor="card-expiry">Expiry date</label>
              <input id="card-expiry" className="govuk-input" type="text" placeholder="MM/YY" maxLength={5} value={cardDetails.expiry} onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })} style={{ width: 120 }} />
            </div>
            <div className="govuk-form-group">
              <label className="govuk-label" htmlFor="card-cvv">CVV</label>
              <input id="card-cvv" className="govuk-input" type="text" maxLength={4} value={cardDetails.cvv} onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })} style={{ width: 100 }} />
            </div>
          </div>
          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="card-name">Name on card</label>
            <input id="card-name" className="govuk-input" type="text" value={cardDetails.name} onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })} />
          </div>
          <button id="confirm-ihs-payment" className="govuk-button" style={{ background: '#00703c', width: '100%' }} onClick={() => handleCardPay('ihs-success')} disabled={processing}>
            {processing ? 'Processing…' : 'Confirm and Pay'}
          </button>
        </div>
      </Layout>
    </>
  );

  // ── IHS SUCCESS (GREEN) ──
  if (stage === 'ihs-success') return (
    <>
      <Head><title>IHS Success – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <div style={{ background: '#00703c', color: '#fff', padding: '60px 40px', textAlign: 'center', marginBottom: 50 }}>
          <h1 className="govuk-heading-xl" style={{ color: '#fff', fontSize: 48, marginBottom: 20 }}>IHS payment successful</h1>
          <p style={{ fontSize: 36, fontWeight: 700 }}>Ref: IHSC658242377</p>
        </div>

        <h2 className="govuk-heading-m">What happens next</h2>
        <p className="govuk-body">We have sent a receipt to your email.</p>
        <p className="govuk-body" style={{ marginBottom: 40 }}>You now need to pay your application fee.</p>

        <button id="pay-application-fee" className="govuk-button" style={{ background: '#00703c', padding: '15px 35px' }} onClick={() => setStage('app-fee-summary')}>
          Pay application fee
        </button>
      </Layout>
    </>
  );

  // ── APP FEE SUMMARY ──
  if (stage === 'app-fee-summary') return (
    <>
      <Head><title>Pay Application Fee – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <h1 className="govuk-heading-l">Application fee payment summary</h1>
        <dl className="govuk-summary-list">
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Applicant</dt>
            <dd className="govuk-summary-list__value">SHAHEENA SHAIK</dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Fee to pay</dt>
            <dd className="govuk-summary-list__value" style={{ fontSize: 24, fontWeight: 700 }}>₹66,080.00</dd>
          </div>
        </dl>
        <button id="pay-app-fee-now" className="govuk-button" style={{ marginTop: 20 }} onClick={() => setStage('app-fee-card')}>
          Pay now
        </button>
      </Layout>
    </>
  );

  // ── APP FEE CARD ──
  if (stage === 'app-fee-card') return (
    <>
      <Head><title>Enter Card Details – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <h1 className="govuk-heading-l">Enter your card details</h1>
        <p className="govuk-body" style={{ fontSize: 24, fontWeight: 700, marginBottom: 30 }}>Total to pay: ₹66,080.00</p>
        <div className="payment-card-form" style={{ maxWidth: 600 }}>
          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="card-number-2">Card number</label>
            <input id="card-number-2" className="govuk-input" type="text" maxLength={19} value={cardDetails.number} onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })} />
          </div>
          <button id="confirm-app-fee-payment" className="govuk-button" onClick={() => handleCardPay('app-fee-success')} disabled={processing}>
            {processing ? 'Processing…' : 'Confirm and Pay'}
          </button>
        </div>
      </Layout>
    </>
  );

  // ── FINAL PAYMENT SUCCESS (BLUE) ──
  return (
    <>
      <Head><title>Success – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={6} completedSteps={[1, 2, 3, 4, 5]}>
        <div style={{ background: '#005ea5', color: '#fff', padding: '60px 40px', textAlign: 'center', marginBottom: 50 }}>
          <h1 className="govuk-heading-xl" style={{ color: '#fff', fontSize: 60, marginBottom: 30 }}>Payment successful</h1>
          <p style={{ fontSize: 24, marginBottom: 10 }}>Reference number</p>
          <p style={{ fontSize: 36, fontWeight: 700 }}>UKVI_3PG0056596172</p>
        </div>

        <div className="govuk-summary-list">
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Date of payment</dt>
            <dd className="govuk-summary-list__value">23 March 2026</dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Name</dt>
            <dd className="govuk-summary-list__value">SHAHEENA SHAIK</dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Fee paid</dt>
            <dd className="govuk-summary-list__value">66080.00 INR</dd>
          </div>
        </div>

        <p className="govuk-body" style={{ marginTop: 30 }}>Your confirmation has been sent to<br /><strong>shaheena.shaik@email.com</strong></p>

        <button className="govuk-button govuk-button--blue" style={{ marginTop: 20 }}>
          Print confirmation
        </button>

        <div className="govuk-warning-text" style={{ background: '#fff9e6', borderLeft: '10px solid #ffdd00', padding: '20px', marginTop: 30 }}>
            <span className="govuk-warning-text__icon" style={{ background: '#0b0c0c', color: '#fff', padding: '0 8px', borderRadius: '50%', fontWeight: 700 }}>!</span>
            <span className="govuk-warning-text__text" style={{ fontSize: 16, fontWeight: 700 }}>
              You have a few more steps before your application will be complete.
            </span>
        </div>

        <button className="govuk-button" style={{ background: '#00703c', padding: '15px 30px', fontSize: 21, marginTop: 30 }} onClick={() => router.push('/further-actions')}>
          Save and continue to final tasks
        </button>
      </Layout>
    </>
  );
}
