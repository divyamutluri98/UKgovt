import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';

const sections = [
  {
    title: 'About you',
    tasks: [
      { id: 'personal-details', label: 'Personal details', status: 'completed' },
      { id: 'contact-details', label: 'Contact details', status: 'completed' },
      { id: 'passport-details', label: 'Passport and travel document', status: 'completed' },
      { id: 'nationality', label: 'Nationality and immigration history', status: 'completed' },
    ],
  },
  {
    title: 'Your family',
    tasks: [
      { id: 'family-members', label: 'Family members', status: 'completed' },
      { id: 'relationship', label: 'Relationship to main applicant', status: 'completed' },
    ],
  },
  {
    title: 'Your studies',
    tasks: [
      { id: 'course-details', label: 'Course details', status: 'completed' },
      { id: 'english-language', label: 'English language ability', status: 'completed' },
      { id: 'finance', label: 'Finance and maintenance', status: 'completed' },
    ],
  },
  {
    title: 'Your background',
    tasks: [
      { id: 'previous-visa', label: 'Previous visa and travel history', status: 'completed' },
      { id: 'criminal-record', label: 'Criminal convictions and civil penalties', status: 'completed' },
      { id: 'additional-info', label: 'Additional information', status: 'completed' },
    ],
  },
];

const tagColors: Record<string, string> = {
  completed: 'govuk-tag--green',
  'in progress': 'govuk-tag--yellow',
  'not started': 'govuk-tag--grey',
};

export default function ApplicationPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial fetch from backend/storage
    const stored = localStorage.getItem('appState');
    if (stored) {
      // In a real app we'd fetch from /api/app
      setLoading(false);
    } else {
      // Initialize if empty
      localStorage.setItem('appState', JSON.stringify({
        completedCount: sections.reduce((a, s) => a + s.tasks.filter(t => t.status === 'completed').length, 0),
        totalCount: sections.reduce((a, s) => a + s.tasks.length, 0)
      }));
      setLoading(false);
    }
  }, []);

  const completedCount = sections.reduce((a, s) => a + s.tasks.filter(t => t.status === 'completed').length, 0);
  const totalCount = sections.reduce((a, s) => a + s.tasks.length, 0);

  if (loading) return null;

  return (
    <>
      <Head>
        <title>Your application – UK Visa | GOV.UK</title>
      </Head>
      <Layout currentStep={2} completedSteps={[1]}>
        <span className="govuk-caption-l">Student visa application</span>
        <h1 className="govuk-heading-l">Your application</h1>

        <div className="govuk-notification-banner govuk-notification-banner--success" role="alert" style={{ border: '5px solid #00703c', padding: '20px', marginBottom: 30 }}>
          <p className="govuk-heading-s" style={{ color: '#00703c', margin: 0 }}>Application in progress</p>
          <p className="govuk-body" style={{ margin: 0 }}>You have completed <strong>{completedCount} of {totalCount}</strong> sections.</p>
        </div>

        <div className="progress-bar-container" style={{ background: '#f3f2f1', height: '10px', marginBottom: 30 }}>
            <div className="progress-bar-fill" style={{ width: `${(completedCount / totalCount) * 100}%`, height: '100%', background: '#1d70b8' }}></div>
        </div>

        {sections.map((section) => (
          <div key={section.title} style={{ marginBottom: 40 }}>
            <h2 className="govuk-heading-m" style={{ borderBottom: '2px solid #000', paddingBottom: 10, marginBottom: 0 }}>{section.title}</h2>
            <ul className="govuk-task-list" style={{ padding: 0 }}>
              {section.tasks.map((task) => (
                <li key={task.id} className="govuk-task-list__item" style={{ borderBottom: '1px solid #b1b4b6', padding: '15px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="govuk-body" style={{ fontWeight: 700, margin: 0 }}>
                    <a href="#" className="govuk-link" style={{ color: '#1d70b8' }}>{task.label}</a>
                  </span>
                  <span className={`govuk-tag ${tagColors[task.status] || 'govuk-tag--grey'}`} style={{ textTransform: 'uppercase', fontStyle: 'normal' }}>
                    {task.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <button
          className="govuk-button"
          style={{ background: '#00703c', padding: '15px 30px', fontSize: 21, border: 'none' }}
          onClick={() => router.push('/documents')}
        >
          Continue to documents
        </button>
      </Layout>
    </>
  );
}
