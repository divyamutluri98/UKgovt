import Head from 'next/head';
import Layout from '@/components/Layout';

export default function FurtherActionsPage() {
  return (
    <>
      <Head>
        <title>Further actions – UK Visa | GOV.UK</title>
        <meta name="description" content="Final steps for your UK visa application" />
      </Head>
      <Layout currentStep={6} completedSteps={[1, 2, 3, 4, 5]}>
        <span className="govuk-caption-l">Step 6: Further actions</span>
        <h1 className="govuk-heading-l">Further actions</h1>

        <div className="govuk-notification-banner govuk-notification-banner--success" role="alert">
          <div className="govuk-notification-banner__header">
            <h2 className="govuk-notification-banner__title">Important</h2>
          </div>
          <div className="govuk-notification-banner__content">
            <p className="govuk-notification-banner__heading">
              Your application has been submitted successfully.
            </p>
            <p className="govuk-body">You must now book and attend an appointment to provide your documents and biometrics.</p>
          </div>
        </div>

        <h2 className="govuk-heading-m">What you need to do next</h2>
        <p className="govuk-body">There are 3 more things you need to do to complete your application:</p>

        <ul className="govuk-task-list">
          <li className="govuk-task-list__item">
            <div className="govuk-task-list__name">
              <a href="#" className="govuk-link">1. Download and print your application form</a>
            </div>
            <div className="govuk-task-list__status">
              <span className="govuk-tag govuk-tag--blue">To do</span>
            </div>
          </li>
          <li className="govuk-task-list__item">
            <div className="govuk-task-list__name">
              <a href="#" className="govuk-link">2. Download your document checklist</a>
            </div>
            <div className="govuk-task-list__status">
              <span className="govuk-tag govuk-tag--blue">To do</span>
            </div>
          </li>
          <li className="govuk-task-list__item">
            <div className="govuk-task-list__name">
              <a href="#" className="govuk-link">3. Book your biometrics appointment</a>
            </div>
            <div className="govuk-task-list__status">
              <span className="govuk-tag govuk-tag--blue">To do</span>
            </div>
          </li>
        </ul>

        <div className="govuk-inset-text" style={{ marginTop: 40 }}>
          <h2 className="govuk-heading-s">After you have attended your appointment</h2>
          <p className="govuk-body-s">Once you have provided your biometrics, the Home Office will begin processing your application. We will contact you by email when a decision has been made.</p>
        </div>

        <div className="govuk-button-group" style={{ marginTop: 30, display: 'flex', gap: 15, alignItems: 'center' }}>
          <button className="govuk-button">Return to your account</button>
          <a href="/" className="govuk-link" style={{ fontSize: 19 }}>Sign out</a>
        </div>
      </Layout>
    </>
  );
}
