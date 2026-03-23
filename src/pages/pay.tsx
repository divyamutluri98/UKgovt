import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Layout from '@/components/Layout';

type PayStage = 'ihs-summary' | 'ihs-card' | 'ihs-success' | 'app-fee-summary' | 'app-fee-card' | 'app-fee-success';

export default function PayPage() {
  const router = useRouter();
  const [stage, setStage] = useState<PayStage>('ihs-summary');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [processing, setProcessing] = useState(false);
  const [cardError, setCardError] = useState('');

  const handleCardPay = (nextStage: PayStage) => {
    setCardError('');
    if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name) {
      setCardError('Please fill in all card details');
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStage(nextStage);
    }, 1500);
  };

  // ── IHS PAYMENT SUMMARY ──
  if (stage === 'ihs-summary') return (
    <>
      <Head><title>IHS Payment Summary – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <span className="govuk-caption-l">Step 5: Pay</span>
        <h1 className="govuk-heading-l">Immigration Health Surcharge payment summary</h1>

        <div className="govuk-warning-text">
          <span className="govuk-warning-text__icon" aria-hidden="true">!</span>
          <div className="govuk-warning-text__text">
            <strong>Important:</strong> UK government restrictions apply from 26 March 2026 for those applying from overseas. Please complete payment before this date.
          </div>
        </div>

        <dl className="govuk-summary-list">
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Applicant name</dt>
            <dd className="govuk-summary-list__value">SHAHEENA SHAIK</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Date</dt>
            <dd className="govuk-summary-list__value">23 March 2026</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Visa type</dt>
            <dd className="govuk-summary-list__value">Student visa</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">IHS period</dt>
            <dd className="govuk-summary-list__value">2 years</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
        </dl>

        <table className="govuk-table">
          <thead className="govuk-table__head">
            <tr><th>Description</th><th style={{ textAlign: 'right' }}>Amount</th></tr>
          </thead>
          <tbody className="govuk-table__body">
            <tr><td>Immigration Health Surcharge (£776 × 2.5 years)</td><td style={{ textAlign: 'right' }}>£1,940.00</td></tr>
            <tr><td>Currency conversion fee (INR)</td><td style={{ textAlign: 'right' }}>₹7,618.03</td></tr>
            <tr><td><strong>Total amount payable</strong></td><td style={{ textAlign: 'right' }}><strong>₹2,47,618.03</strong></td></tr>
          </tbody>
        </table>

        <div className="govuk-inset-text">
          <p>Payment is non-refundable once submitted. You will receive a payment reference number by email after payment.</p>
        </div>

        <button id="pay-ihs-now" className="govuk-button govuk-button--large" onClick={() => setStage('ihs-card')}>
          Pay now
        </button>
        &nbsp;&nbsp;
        <button className="govuk-button govuk-button--secondary" onClick={() => router.push('/declaration')}>
          Return to this application later
        </button>
      </Layout>
    </>
  );

  // ── IHS CARD PAYMENT ──
  if (stage === 'ihs-card') return (
    <>
      <Head><title>IHS Card Payment – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <span className="govuk-caption-l">Step 5: Pay — IHS</span>
        <h1 className="govuk-heading-l">Pay Immigration Health Surcharge</h1>
        <p className="govuk-body">Amount: <strong style={{ fontSize: 24 }}>₹2,47,618.03</strong></p>

        <div className="payment-card-form">
          <div className="card-icons">
            <span className="card-icon visa-card">VISA</span>
            <span className="card-icon mc-card">MC</span>
            <span className="card-icon amex-card">AMEX</span>
            <span className="card-icon">Maestro</span>
          </div>

          {cardError && <p className="govuk-error-message">{cardError}</p>}

          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="card-number">Card number</label>
            <input id="card-number" className="govuk-input" type="text" maxLength={19} placeholder="1234 5678 9012 3456"
              value={cardDetails.number} onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <div className="govuk-form-group" style={{ flex: 1 }}>
              <label className="govuk-label" htmlFor="card-expiry">Expiry date</label>
              <input id="card-expiry" className="govuk-input" type="text" placeholder="MM/YY" maxLength={5}
                value={cardDetails.expiry} onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })} style={{ maxWidth: 120 }} />
            </div>
            <div className="govuk-form-group" style={{ flex: 1 }}>
              <label className="govuk-label" htmlFor="card-cvv">Security code (CVV)</label>
              <input id="card-cvv" className="govuk-input" type="text" placeholder="123" maxLength={4}
                value={cardDetails.cvv} onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })} style={{ maxWidth: 100 }} />
            </div>
          </div>
          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="card-name">Name on card</label>
            <input id="card-name" className="govuk-input" type="text" placeholder="As printed on your card"
              value={cardDetails.name} onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })} />
          </div>
        </div>

        <div className="govuk-inset-text">
          <p><strong>Secure payment:</strong> Your payment is processed securely. We do not store your card details.</p>
        </div>

        <button id="confirm-ihs-payment" className="govuk-button govuk-button--large" onClick={() => handleCardPay('ihs-success')} disabled={processing}>
          {processing ? 'Processing payment…' : 'Confirm payment — ₹2,47,618.03'}
        </button>
        &nbsp;&nbsp;
        <button className="govuk-button govuk-button--secondary" onClick={() => setStage('ihs-summary')}>
          Back
        </button>
      </Layout>
    </>
  );

  // ── IHS PAYMENT SUCCESS ──
  if (stage === 'ihs-success') return (
    <>
      <Head><title>IHS Payment Successful – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <div className="govuk-panel govuk-panel--success-green">
          <h1 className="govuk-panel__title">IHS payment successful</h1>
          <div className="govuk-panel__body">Ref: IHSC658242377</div>
        </div>

        <h2 className="govuk-heading-m">What happens next</h2>
        <p className="govuk-body">We have sent a receipt to your email.</p>
        <p className="govuk-body">You now need to pay your application fee.</p>

        <button id="pay-application-fee" className="govuk-button govuk-button--large" onClick={() => setStage('app-fee-summary')}>
          Pay application fee
        </button>
      </Layout>
    </>
  );

  // ── APPLICATION FEE SUMMARY ──
  if (stage === 'app-fee-summary') return (
    <>
      <Head><title>Application Fee Summary – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <span className="govuk-caption-l">Step 5: Pay</span>
        <h1 className="govuk-heading-l">Application fee payment summary</h1>

        <dl className="govuk-summary-list">
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Applicant name</dt>
            <dd className="govuk-summary-list__value">SHAHEENA SHAIK</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Visa type</dt>
            <dd className="govuk-summary-list__value">Student visa</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">IHS Reference</dt>
            <dd className="govuk-summary-list__value">IHSC658242377 ✓</dd>
            <dd className="govuk-summary-list__actions"><span className="govuk-tag govuk-tag--green">Paid</span></dd>
          </div>
        </dl>

        <table className="govuk-table">
          <thead className="govuk-table__head">
            <tr><th>Description</th><th style={{ textAlign: 'right' }}>Amount</th></tr>
          </thead>
          <tbody className="govuk-table__body">
            <tr><td>Student visa application fee</td><td style={{ textAlign: 'right' }}>£363.00</td></tr>
            <tr><td>Priority processing</td><td style={{ textAlign: 'right' }}>£250.00</td></tr>
            <tr><td>Currency conversion fee</td><td style={{ textAlign: 'right' }}>₹3,080.00</td></tr>
            <tr><td><strong>Total amount payable</strong></td><td style={{ textAlign: 'right' }}><strong>₹66,080.00</strong></td></tr>
          </tbody>
        </table>

        <button id="pay-app-fee-now" className="govuk-button govuk-button--large" onClick={() => setStage('app-fee-card')}>
          Pay now
        </button>
      </Layout>
    </>
  );

  // ── APPLICATION FEE CARD PAYMENT ──
  if (stage === 'app-fee-card') return (
    <>
      <Head><title>Application Fee Card Payment – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={5} completedSteps={[1, 2, 3, 4]}>
        <span className="govuk-caption-l">Step 5: Pay — Application fee</span>
        <h1 className="govuk-heading-l">Pay application fee</h1>
        <p className="govuk-body">Amount: <strong style={{ fontSize: 24 }}>₹66,080.00</strong></p>

        <div className="payment-card-form">
          <div className="card-icons">
            <span className="card-icon visa-card">VISA</span>
            <span className="card-icon mc-card">MC</span>
            <span className="card-icon amex-card">AMEX</span>
            <span className="card-icon">Maestro</span>
          </div>

          {cardError && <p className="govuk-error-message">{cardError}</p>}

          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="card-number2">Card number</label>
            <input id="card-number2" className="govuk-input" type="text" maxLength={19} placeholder="1234 5678 9012 3456"
              value={cardDetails.number} onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <div className="govuk-form-group" style={{ flex: 1 }}>
              <label className="govuk-label" htmlFor="card-expiry2">Expiry date</label>
              <input id="card-expiry2" className="govuk-input" type="text" placeholder="MM/YY" maxLength={5}
                value={cardDetails.expiry} onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })} style={{ maxWidth: 120 }} />
            </div>
            <div className="govuk-form-group" style={{ flex: 1 }}>
              <label className="govuk-label" htmlFor="card-cvv2">Security code (CVV)</label>
              <input id="card-cvv2" className="govuk-input" type="text" placeholder="123" maxLength={4}
                value={cardDetails.cvv} onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })} style={{ maxWidth: 100 }} />
            </div>
          </div>
          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="card-name2">Name on card</label>
            <input id="card-name2" className="govuk-input" type="text" placeholder="As printed on your card"
              value={cardDetails.name} onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })} />
          </div>
        </div>

        <button id="confirm-app-fee-payment" className="govuk-button govuk-button--large" onClick={() => handleCardPay('app-fee-success')} disabled={processing}>
          {processing ? 'Processing payment…' : 'Confirm payment — ₹66,080.00'}
        </button>
        &nbsp;&nbsp;
        <button className="govuk-button govuk-button--secondary" onClick={() => setStage('app-fee-summary')}>
          Back
        </button>
      </Layout>
    </>
  );

  // ── APPLICATION FEE PAYMENT SUCCESS (matches screenshot exactly) ──
  return (
    <>
      <Head><title>Payment Successful – UK Visa | GOV.UK</title></Head>
      <Layout currentStep={6} completedSteps={[1, 2, 3, 4, 5]}>
        <div className="govuk-panel govuk-panel--success-blue">
          <h1 className="govuk-panel__title">Payment successful</h1>
          <p style={{ fontSize: 19, marginBottom: 6 }}>Reference number</p>
          <div className="govuk-panel__body">UKVI_3PG0056596172</div>
        </div>

        <dl className="govuk-summary-list">
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Date of payment</dt>
            <dd className="govuk-summary-list__value">23 March 2026</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Name</dt>
            <dd className="govuk-summary-list__value">SHAHEENA SHAIK</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Visa</dt>
            <dd className="govuk-summary-list__value">Student visa</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
          <div className="govuk-summary-list__row">
            <dt className="govuk-summary-list__key">Fee paid</dt>
            <dd className="govuk-summary-list__value">66080.00 INR</dd>
            <dd className="govuk-summary-list__actions"></dd>
          </div>
        </dl>

        <p className="govuk-body">Your confirmation has been sent to<br /><strong>shaheena.shaik@email.com</strong></p>

        <button id="print-confirmation" className="govuk-button govuk-button--blue" onClick={() => window.print()}>
          Print confirmation
        </button>

        <div className="govuk-warning-text" style={{ marginTop: 20 }}>
          <span className="govuk-warning-text__icon" aria-hidden="true">!</span>
          <div className="govuk-warning-text__text">
            <strong>You have a few more steps before your application will be complete.</strong>
          </div>
        </div>

        <button id="continue-to-final-tasks" className="govuk-button govuk-button--green govuk-button--large"
          onClick={() => router.push('/further-actions')}>
          Save and continue to final tasks
        </button>
      </Layout>
    </>
  );
}
