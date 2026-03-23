import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Layout from '@/components/Layout';

const requiredDocs = [
  { id: 'passport', label: 'Current passport or travel document', hint: 'All pages that contain personal details or stamps', required: true, uploaded: true },
  { id: 'cas', label: 'Confirmation of Acceptance for Studies (CAS)', hint: 'Official document from your university or college', required: true, uploaded: true },
  { id: 'financial-evidence', label: 'Financial evidence', hint: 'Bank statements showing at least the last 28 consecutive days', required: true, uploaded: true },
  { id: 'english-test', label: 'English language test certificate', hint: 'IELTS, TOEFL or equivalent', required: true, uploaded: true },
  { id: 'tuberculosis', label: 'Tuberculosis (TB) test results', hint: 'If you are from a country that requires a TB test', required: false, uploaded: true },
  { id: 'academic-transcript', label: 'Academic transcript or certificates', hint: 'Previous qualifications relevant to your course', required: false, uploaded: true },
];

export default function DocumentsPage() {
  const router = useRouter();
  const [docs, setDocs] = useState(requiredDocs);

  const handleUpload = (id: string) => {
    setDocs(docs.map(d => d.id === id ? { ...d, uploaded: true } : d));
  };

  const allRequired = docs.filter(d => d.required).every(d => d.uploaded);

  return (
    <>
      <Head>
        <title>Documents – UK Visa | GOV.UK</title>
        <meta name="description" content="Upload documents for your UK visa application" />
      </Head>
      <Layout currentStep={3} completedSteps={[1, 2]}>
        <span className="govuk-caption-l">Student visa application</span>
        <h1 className="govuk-heading-l">Upload your documents</h1>

        <div className="govuk-warning-text">
          <span className="govuk-warning-text__icon" aria-hidden="true">!</span>
          <div className="govuk-warning-text__text">
            <strong>Warning</strong><br />
            You must upload all required documents before you can continue. Files must be in PDF, JPG, or PNG format and no larger than 6MB each.
          </div>
        </div>

        <p className="govuk-body">Documents marked with <strong>*</strong> are required.</p>

        {docs.map((doc) => (
          <div key={doc.id} className="govuk-card" style={{ marginBottom: 20, borderLeft: `6px solid ${doc.uploaded ? '#00703c' : '#b1b4b6'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h2 className="govuk-heading-s" style={{ marginBottom: 4 }}>
                  {doc.label}{doc.required && <span style={{ color: '#d4351c' }}> *</span>}
                </h2>
                <p className="govuk-hint" style={{ marginBottom: 8 }}>{doc.hint}</p>
                {doc.uploaded && (
                  <span className="govuk-tag govuk-tag--green">✓ Uploaded</span>
                )}
              </div>
              <div>
                {doc.uploaded ? (
                  <button
                    id={`replace-${doc.id}`}
                    className="govuk-button govuk-button--secondary"
                    style={{ marginBottom: 0 }}
                    onClick={() => handleUpload(doc.id)}
                  >
                    Replace
                  </button>
                ) : (
                  <button
                    id={`upload-${doc.id}`}
                    className="govuk-button"
                    style={{ marginBottom: 0 }}
                    onClick={() => handleUpload(doc.id)}
                  >
                    Upload
                  </button>
                )}
              </div>
            </div>

            {!doc.uploaded && (
              <div className="upload-area" onClick={() => handleUpload(doc.id)} style={{ marginTop: 16 }}>
                <div className="upload-area__icon">📎</div>
                <p className="upload-area__label">Drag and drop your file here</p>
                <p className="upload-area__or">or</p>
                <button className="govuk-button govuk-button--secondary" style={{ marginBottom: 0 }}>Browse files</button>
              </div>
            )}
          </div>
        ))}

        <hr className="govuk-section-break govuk-section-break--visible" />

        <button
          id="continue-to-declaration"
          className="govuk-button govuk-button--large"
          disabled={!allRequired}
          onClick={() => router.push('/declaration')}
        >
          Continue to declaration
        </button>
        <br />
        <a href="#" className="govuk-link" style={{ fontSize: 17 }}>Save and return later</a>
      </Layout>
    </>
  );
}
