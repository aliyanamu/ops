export const REPO_OWNER = 'aliyanamu'
export const REPO_NAME = 'ops'
export const BRANCH = 'main'

export const SCHEMA = {
  Jobs: {
    num: 1, dateAdded: 2, company: 3, role: 4, url: 5, source: 6,
    elig: 7, why: 8, fitScore: 9, deadline: 10, decision: 11, hide: 12, notes: 13,
  },
  Preparations: {
    num: 1, date: 2, company: 3, role: 4, jobUrl: 5, cvPath: 6, coverLetterPath: 7,
    qa: 8, videoRequired: 9, videoNotes: 10, videoStatus: 11, aiDisclaimer: 12,
    submissionStatus: 13, notes: 14, hide: 15,
  },
  Applications: {
    num: 1, dateApplied: 2, company: 3, role: 4, location: 5, source: 6,
    jobUrl: 7, status: 8, lastUpdate: 9, cvUsed: 10, coverLetter: 11,
    appLink: 12, salary: 13, contact: 14, nextAction: 15, followUpDate: 16,
    notes: 17, hide: 18,
  },
  Study: {
    num: 1, program: 2, university: 3, country: 4, type: 5, status: 6, intake: 7,
    deadline: 8, languageReq: 9, funding: 10, link: 11, notes: 12,
  },
  Universities: {
    num: 1, university: 2, program: 3, country: 4, city: 5, language: 6, topikJlpt: 7, english: 8, gpa: 9, gpaCheck: 10,
    funding: 11, nextWindow: 12, deadline: 13, url: 14, confidence: 15, status: 16, notes: 17,
  },
  Scholarships: {
    num: 1, scholarship: 2, university: 3, country: 4, provider: 5, topikJlpt: 6, english: 7, gpa: 8, gpaCheck: 9,
    eligibility: 10, returnObligation: 11, funding: 12, nextWindow: 13, deadline: 14, url: 15,
    confidence: 16, status: 17, notes: 18,
  },
  Topics: {
    num: 1, topic: 2, area: 3, status: 4, fit: 5, targets: 6, notes: 7,
  },
  Companies: {
    num: 1, company: 2, careersUrl: 3, enabled: 4, notes: 5, status: 6,
  },
}

// Column header display names. Edit any value here to rename the column across the app.
// Fields not listed fall back to auto-formatting (camelCase → "Camel Case").
export const HEADER_NAMES = {
  // Jobs
  num:              '#',
  dateAdded:        'Date Added',
  url:              'Job URL',
  elig:             'Work Eligibility',
  why:              'Why Interested',
  fitScore:         'Fit Score',
  decision:         'Decision',
  // Preparations
  date:             'Date',
  jobUrl:           'Job URL',
  cvPath:           'CV Path',
  coverLetterPath:  'Cover Letter',
  qa:               'Q&A',
  videoRequired:    'Video Required?',
  videoNotes:       'Video Notes',
  videoStatus:      'Video Status',
  aiDisclaimer:     'AI Disclaimer?',
  submissionStatus: 'Submission Status',
  // Applications
  dateApplied:      'Date Applied',
  lastUpdate:       'Last Update',
  cvUsed:           'CV Used',
  coverLetter:      'Cover Letter',
  appLink:          'Application Link',
  salary:           'Salary / Range',
  nextAction:       'Next Action',
  followUpDate:     'Follow-up Date',
  // Study
  program:          'Program',
  university:       'University',
  intake:           'Intake',
  languageReq:      'Language Req.',
  funding:          'Funding',
  link:             'Link',
  scholarship:      'Scholarship',
  city:             'City',
  language:         'Language',
  topikJlpt:        'TOPIK / JLPT',
  english:          'English Test',
  gpa:              'GPA',
  gpaCheck:         'GPA Check',
  nextWindow:       'Next Window',
  confidence:       'Confidence',
  provider:         'Provider',
  eligibility:      'Eligibility',
  returnObligation: 'Return Obligation',
  topic:            'Research Topic',
  area:             'Area',
  fit:              'Why It Fits',
  targets:          'Target Labs / Programs',
  // Companies
  careersUrl:       'Careers URL',
  enabled:          'Enabled',
}

// singleSelect fields use { value, label } — value is stored in xlsx, label is displayed.
// On load, old stored labels (e.g. "4. Saved") are normalized to the canonical value ("saved").
export const DROPDOWN_OPTIONS = {
  Jobs: {
    decision: [
      { value: 'apply',       label: 'Apply' },
      { value: 'easy_apply',  label: 'Easy Apply' },
      { value: 'recommended', label: 'Recommended' },
      { value: 'saved',       label: 'Saved' },
      { value: 'pending',     label: 'Pending' },
      { value: 'skip',        label: 'Skip' },
    ],
  },
  Preparations: {
    videoRequired: [
      { value: 'yes', label: 'Yes' },
      { value: 'no',  label: 'No' },
    ],
    videoStatus: [
      { value: 'pending',  label: 'Pending' },
      { value: 'recorded', label: 'Recorded' },
      { value: 'uploaded', label: 'Uploaded' },
    ],
    aiDisclaimer: [
      { value: 'yes', label: 'Yes' },
      { value: 'no',  label: 'No' },
    ],
    submissionStatus: [
      { value: 'not_submitted', label: 'Not Submitted' },
      { value: 'submitted',     label: 'Submitted' },
    ],
  },
  Study: {
    country: [
      { value: 'KR', label: 'South Korea' },
      { value: 'JP', label: 'Japan' },
    ],
    type: [
      { value: 'scholarship', label: 'Scholarship' },
      { value: 'university',  label: 'University' },
      { value: 'lab',         label: 'Lab' },
    ],
    status: [
      { value: 'researching', label: 'Researching' },
      { value: 'eligible',    label: 'Eligible' },
      { value: 'preparing',   label: 'Preparing' },
      { value: 'submitted',   label: 'Submitted' },
      { value: 'interview',   label: 'Interview' },
      { value: 'accepted',    label: 'Accepted' },
      { value: 'rejected',    label: 'Rejected' },
      { value: 'closed',      label: 'Closed' },
    ],
  },
  Universities: {
    country: [{ value: 'KR', label: 'South Korea' }, { value: 'JP', label: 'Japan' }],
    gpaCheck: [
      { value: 'passes',        label: 'Passes (<= 3.05)' },
      { value: 'none_required', label: 'No minimum' },
      { value: 'unverified',    label: 'Unverified' },
      { value: 'fails',         label: 'Fails' },
    ],
    confidence: [{ value: 'verified', label: 'Verified' }, { value: 'unverified', label: 'Unverified' }],
    status: [
      { value: 'researching', label: 'Researching' }, { value: 'eligible', label: 'Eligible' },
      { value: 'preparing', label: 'Preparing' }, { value: 'submitted', label: 'Submitted' },
      { value: 'interview', label: 'Interview' }, { value: 'accepted', label: 'Accepted' },
      { value: 'rejected', label: 'Rejected' }, { value: 'closed', label: 'Closed' },
    ],
  },
  Scholarships: {
    country: [{ value: 'KR', label: 'South Korea' }, { value: 'JP', label: 'Japan' }],
    gpaCheck: [
      { value: 'passes',        label: 'Passes (<= 3.05)' },
      { value: 'none_required', label: 'No minimum' },
      { value: 'unverified',    label: 'Unverified' },
      { value: 'fails',         label: 'Fails' },
    ],
    confidence: [{ value: 'verified', label: 'Verified' }, { value: 'unverified', label: 'Unverified' }],
    status: [
      { value: 'researching', label: 'Researching' }, { value: 'eligible', label: 'Eligible' },
      { value: 'preparing', label: 'Preparing' }, { value: 'submitted', label: 'Submitted' },
      { value: 'interview', label: 'Interview' }, { value: 'accepted', label: 'Accepted' },
      { value: 'rejected', label: 'Rejected' }, { value: 'closed', label: 'Closed' },
    ],
  },
  Topics: {
    status: [
      { value: 'idea',      label: 'Idea' },
      { value: 'exploring', label: 'Exploring' },
      { value: 'drafting',  label: 'Drafting' },
      { value: 'ready',     label: 'Ready' },
      { value: 'dropped',   label: 'Dropped' },
    ],
  },
  Applications: {
    status: [
      { value: 'evaluated', label: 'Evaluated' },
      { value: 'applied',   label: 'Applied' },
      { value: 'responded', label: 'Responded' },
      { value: 'interview', label: 'Interview' },
      { value: 'offer',     label: 'Offer' },
      { value: 'rejected',  label: 'Rejected' },
      { value: 'discarded', label: 'Discarded' },
    ],
  },
}
