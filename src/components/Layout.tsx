import React, { useState, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const CrownSVG = () => (
  <svg viewBox="0 0 132 97" aria-hidden="true" focusable="false" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M25 30.2c3.5 1.5 7.7-.2 9.1-3.7 1.5-3.6-.2-7.8-3.9-9.2-3.6-1.4-7.6.3-9.1 3.9-1.4 3.5.3 7.5 3.9 9zM9 39.5c3.6 1.5 7.8-.2 9.2-3.7 1.5-3.6-.2-7.8-3.9-9.1C10.7 25.2 6.7 27 5.2 30.6c-1.4 3.6.3 7.5 3.8 8.9zM4.4 57.2c3.5 1.5 7.7-.2 9.1-3.8 1.5-3.6-.2-7.7-3.9-9.1-3.5-1.5-7.6.3-9 3.8-1.5 3.5.3 7.6 3.8 9.1zm38.3-21.4c3.5 1.5 7.7-.2 9.1-3.8 1.5-3.6-.2-7.7-3.9-9.1-3.6-1.5-7.6.3-9.1 3.8-1.3 3.6.4 7.7 3.9 9.1zm64.4-5.6c-3.6 1.5-7.8-.2-9.1-3.7-1.5-3.6.2-7.8 3.8-9.2 3.6-1.4 7.7.3 9.2 3.9 1.3 3.5-.4 7.5-3.9 9zm15.9 9.3c-3.6 1.5-7.7-.2-9.1-3.7-1.5-3.6.2-7.8 3.7-9.1 3.6-1.5 7.7.3 9.2 3.8 1.5 3.5-.3 7.5-3.8 9zm4.7 17.7c-3.6 1.5-7.8-.2-9.2-3.8-1.5-3.6.2-7.7 3.9-9.1 3.6-1.5 7.7.3 9.1 3.8 1.5 3.5-.3 7.6-3.8 9.1zM89.3 35.8c-3.6 1.5-7.8-.2-9.2-3.8-1.4-3.6.2-7.7 3.9-9.1 3.6-1.5 7.7.3 9.2 3.8 1.4 3.6-.3 7.7-3.9 9.1zM69.7 17.7l8.9 4.7V9.3l-8.9 2.8c-.2-.3-.5-.6-.9-.9L72.4 0H59.6l3.5 11.2c-.3.3-.6.5-.9.9l-8.8-2.8v13.1l8.8-4.7c.3.3.6.7.9.9l-5 15.4v.1c-.2.8-.4 1.6-.4 2.4 0 4.1 3.1 7.5 7 8.1h.2c.3 0 .7.1 1 .1.4 0 .7 0 1-.1h.2c4-.6 7.1-4.1 7.1-8.1 0-.8-.1-1.7-.4-2.4V34l-5.1-15.4c.4-.2.7-.6 1-.9zM66 92.8c16.9 0 32.8 1.1 47.1 3.2 4-16.9 8.9-26.7 14-33.5l-9.6-3.4c1 4.9 1.1 7.2 0 10.2-1.5-1.4-3-4.3-4.2-8.7L108.6 76c2.8-2 5-3.2 7.5-3.3-4.4 9.4-10 11.9-13.6 11.2-4.3-.8-6.3-4.6-5.6-7.9 1-4.7 5.7-5.9 8-.5 4.3-8.7-3-11.4-7.6-8.8 7.1-7.2 7.9-13.5 2.1-21.1-8 6.1-8.1 12.3-4.5 20.8-4.7-5.4-12.1-2.5-9.5 6.2 3.4-5.2 7.9-2 7.2 3.1-.6 4.3-6.4 7.8-13.5 7.2-10.3-.9-10.9-8-11.2-13.8 2.5-.5 7.1 1.9 10.7 8.8L97.9 68c-1.5-2.4-2.5-5.7-3.7-8.8 2.3 1.1 4.7 1.8 7.6 2.3l-1.4-10.7L94.5 57c1.1-5.3.3-10.1 0-14.2-5 5.5-6.8 11.6-6.8 17.6-3.5-4.6-5.2-12.3-3.8-17.2l-7.2 4.7c3.8 6.8 3.2 12.8 1 17.8-.3-3-.1-5.8.9-9.9L73 62c.8-.8 1.4-1.7 2.1-2.6 3.3-4.6 5.1-10.3 4.4-18.3-4.3 4.9-6 10.9-6.3 17.5-4.4-6.4-5.1-13.2-2.7-20.2L64.2 48c3.2 5.7 3.6 11.9.5 17.5-.2-3.3-.5-6-.4-9.4l-1.8 7.5-3.1-2.6c.3-4.9-1.7-9.7-3.8-12.9-1.2-.4 1.1 6 .5 9.9-1.7-4.5-4.1-7.2-6.8-9.4.8 6.2 1.3 12.4-.7 17.1l-1.2-11.7c-.9 4-2.5 6-4.4 7.2-.5-4.6-.1-8.8 1.7-12.9l-5.8.6c1.5 4.3 1.7 8.5 1.5 12.2C35.7 59 33.8 54 34 48.2l-5.2 2.6c2 5 1.4 10.6 1 16.5-3.2-6.5-5.4-11.2-7.2-16.9l-5.4 4.1c2.2 5.8 3.2 10.7 7.3 17.7-7.4-.4-13.2-3.6-15.7-13.2L0 63.7c5.1 6.9 10.2 16.5 14.1 33.7 14.5-2.1 30.4-3.3 47.4-3.3l4.2-.1.1 1h.2l.1-1 4-.1z"/>
  </svg>
);

const CrestLargeSVG = () => (
  <svg viewBox="0 0 450 450" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M225 30C117.3 30 30 117.3 30 225s87.3 195 195 195 195-87.3 195-195S332.7 30 225 30zm0 370c-96.6 0-175-78.4-175-175S128.4 50 225 50s175 78.4 175 175-78.4 175-175 175z" fill="currentColor"/>
    <path d="M225 90c-74.6 0-135 60.4-135 135s60.4 135 135 135 135-60.4 135-135S299.6 90 225 90zm0 250c-63.5 0-115-51.5-115-115s51.5-115 115-115 115 51.5 115 115-51.5 115-115 115z" fill="currentColor"/>
    <path d="M225 150c-41.4 0-75 33.6-75 75s33.6 75 75 75 75-33.6 75-75-33.6-75-75-75zm0 130c-30.4 0-55-24.6-55-55s24.6-55 55-55 55 24.6 55 55-24.6 55-55 55z" fill="currentColor"/>
  </svg>
);

export const STEPS = [
  { id: 1, label: '1. Start', path: '/' },
  { id: 2, label: '2. Application', path: '/application' },
  { id: 3, label: '3. Documents', path: '/documents' },
  { id: 4, label: '4. Declaration', path: '/declaration' },
  { id: 5, label: '5. Pay', path: '/pay' },
  { id: 6, label: '6. Further actions', path: '/further-actions' },
];

interface LayoutProps {
  children: ReactNode;
  currentStep?: number;
  showStepNav?: boolean;
  userName?: string;
  completedSteps?: number[];
}

export default function Layout({ children, currentStep = 1, showStepNav = true, userName = 'SHAHEENA SHAIK', completedSteps = [] }: LayoutProps) {
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const router = useRouter();

  return (
    <>
      {!cookieDismissed && (
        <div className="cookie-banner" role="region" aria-label="Cookies on GOV.UK">
          <div className="cookie-banner__inner">
            <h2 className="govuk-heading-s" style={{ marginBottom: 15 }}>Cookies on UK Visas and Immigration services</h2>
            <p className="govuk-body-s">We use some essential cookies to make this service work.</p>
            <p className="govuk-body-s">We use analytics and marketing cookies to understand how you use this service, make improvements and improve the relevancy of advertising campaigns you receive in social channels and other online platforms, such as Google.</p>
            <div className="cookie-banner__actions">
              <button className="btn-cookie-accept" onClick={() => setCookieDismissed(true)}>Accept all cookies</button>
              <button className="btn-cookie-reject" onClick={() => setCookieDismissed(true)}>Reject all cookies</button>
              <button className="btn-cookie-view">View cookies</button>
            </div>
          </div>
        </div>
      )}

      <header className="govuk-header" role="banner">
        <div className="govuk-header__inner">
          <Link href="/" className="govuk-header__logo">
            <CrownSVG />
            <span>GOV.UK</span>
          </Link>
          <span className="govuk-header__service-name">Visas and Immigration</span>
          {userName && (
            <div className="govuk-header__user">
              ▼{userName}
            </div>
          )}
        </div>
      </header>

      <div className="govuk-width-container">
        {showStepNav && (
          <nav className="govuk-step-nav" aria-label="Application progress" style={{ marginTop: 20 }}>
            <ol className="govuk-step-nav__steps">
              {STEPS.map((step) => (
                <li
                  key={step.id}
                  className={`govuk-step-nav__step ${currentStep === step.id ? 'active' : ''} ${completedSteps.includes(step.id) ? 'completed' : ''}`}
                  onClick={() => { if (completedSteps.includes(step.id) || step.id <= currentStep) router.push(step.path); }}
                >
                  {step.label}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>

      <main className="govuk-main" id="main-content" role="main">
        {children}
      </main>

      <footer className="govuk-footer" role="contentinfo">
        <div className="govuk-footer__inner">
          <div className="govuk-footer__left">
            <div className="govuk-footer__crest-small">
              <CrownSVG />
            </div>
            <div className="govuk-footer__meta">
              <a href="#">Cookies</a>
              <a href="#">Terms and Conditions</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Accessibility Statement</a>
            </div>
            <div className="govuk-footer__licence">
              <span className="govuk-footer__ogl-logo">OGL</span>
              All content is available under the <a href="#" style={{ color: 'inherit', textDecoration: 'underline' }}>Open Government Licence v3.0</a>, except where otherwise stated
            </div>
          </div>
          <div className="govuk-footer__right">
            <div className="govuk-footer__crest-large">
              {/* This represents the royal coat of arms crest */}
              <svg viewBox="0 0 357 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M178.5 0L0 80v352l178.5 80L357 432V80L178.5 0zM178.5 448L48 392V112l130.5-56L309 112v280l-130.5 56z" />
              </svg>
            </div>
            <span className="govuk-footer__copyright">© Crown copyright</span>
          </div>
        </div>
      </footer>
    </>
  );
}
