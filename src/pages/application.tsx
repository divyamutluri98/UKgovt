import Head from 'next/head';
import { useRouter } from 'next/router';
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
  'cannot start yet': 'govuk-tag--grey',
};

export default function ApplicationPage() {
  const router = useRouter();

  const completedCount = sections.reduce((a, s) => a + s.tasks.filter(t => t.status === 'completed').length, 0);
  const totalCount = sections.reduce((a, s) => a + s.tasks.length, 0);

  return (
    <>
      <Head>
        <title>Your application – UK Visa | GOV.UK</title>
        <meta name="description" content="UK Visa Application task list" />
      </Head>
      <Layout currentStep={2} completedSteps={[1]}>
        <span className="govuk-caption-l">Student visa application</span>
        <h1 className="govuk-heading-l">Your application</h1>

        <div className="govuk-notification-banner govuk-notification-banner--success" role="alert">
          <p className="govuk-notification-banner__title">Application in progress</p>
          <p className="govuk-body-s">You have completed <strong>{completedCount} of {totalCount}</strong> sections.</p>
        </div>

        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${(completedCount / totalCount) * 100}%` }} />
        </div>

        {sections.map((section) => (
          <div key={section.title} style={{ marginBottom: 30 }}>
            <h2 className="govuk-heading-m" style={{ borderBottom: '2px solid #0b0c0c', paddingBottom: 8 }}>{section.title}</h2>
            <ul className="govuk-task-list">
              {section.tasks.map((task) => (
                <li key={task.id} className="govuk-task-list__item">
                  <div className="govuk-task-list__name">
                    <a href="#" className="govuk-link" id={task.id}>{task.label}</a>
                  </div>
                  <div className="govuk-task-list__status">
                    <span className={`govuk-tag ${tagColors[task.status] || 'govuk-tag--grey'}`}>
                      {task.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <hr className="govuk-section-break govuk-section-break--visible" />

        <button
          id="continue-to-documents"
          className="govuk-button govuk-button--large"
          onClick={() => router.push('/documents')}
        >
          Continue to documents
        </button>
      </Layout>
    </>
  );
}
