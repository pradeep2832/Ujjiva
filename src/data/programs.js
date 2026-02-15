export const programs = [
  {
    id: 'one-on-one',
    title: '1:1 Executive Coaching',
    subtitle: 'Personalized 30-Day Transformation',
    description:
      'Dedicated one-on-one sessions tailored to your career goals. Get personalized guidance on navigating architectural discussions, building executive presence, and mastering the language of engineering leadership.',
    features: [
      '12 live 1:1 sessions over 30 days',
      'Personalized career roadmap',
      'Real enterprise scenario walkthroughs',
      'Architectural discussion frameworks',
      'Executive communication coaching',
      'Post-program mentorship (30 days)',
      'Resume & LinkedIn optimization',
    ],
    price: 1499,
    originalPrice: 2499,
    perSession: 125,
    tag: 'Most Personalized',
    cta: 'Book Your Spot',
  },
  {
    id: 'cohort',
    title: 'Cohort Program',
    subtitle: '30-Day Group Intensive (10 Seats)',
    description:
      'Join a curated group of 10 ambitious professionals. Learn together, grow together. Experience real-world enterprise scenarios, peer discussions, and collaborative problem-solving in a structured 30-day program.',
    features: [
      '15 live group sessions over 30 days',
      'Cohort of only 10 professionals',
      'Peer networking & collaboration',
      'Enterprise case study deep-dives',
      'Technical jargon demystified',
      'Group architectural exercises',
      'Certificate of completion',
      'Alumni community access',
    ],
    price: 699,
    originalPrice: 1199,
    perSession: 47,
    tag: 'Best Value',
    cta: 'Join Next Cohort',
  },
  {
    id: 'trial',
    title: 'Trial Session',
    subtitle: '1:1 Discovery Call',
    description:
      'Not sure if this is right for you? Book a single 1:1 session to experience the coaching firsthand. Discuss your career challenges, get actionable advice, and see the transformation begin.',
    features: [
      '60-minute 1:1 session',
      'Career assessment',
      'Personalized action items',
      'No commitment required',
      'Program recommendation',
    ],
    price: 49,
    originalPrice: 149,
    tag: 'Try First',
    cta: 'Book Trial Session',
  },
];

export const testimonials = [
  {
    name: 'Rajesh M.',
    role: 'Now Engineering Manager at Fortune 500',
    previousRole: 'Former IT Support Lead',
    quote:
      'I spent 8 years in IT operations feeling invisible in architecture meetings. After the 30-day program, I confidently lead design discussions and got promoted to Engineering Manager within 3 months.',
    rating: 5,
  },
  {
    name: 'Priya S.',
    role: 'Now Technical Architect',
    previousRole: 'Former Business Analyst',
    quote:
      'The "Art of Engineering" approach changed everything. I learned that engineering leadership isn\'t about writing code—it\'s about asking the right questions and solving the right problems.',
    rating: 5,
  },
  {
    name: 'Michael T.',
    role: 'Now Director of Engineering',
    previousRole: 'Former Project Manager',
    quote:
      'I was terrified when my peers discussed microservices, event-driven architecture, and AI. Now I drive those conversations. This program didn\'t just teach me tech—it gave me confidence.',
    rating: 5,
  },
  {
    name: 'Aisha K.',
    role: 'Now Senior Tech Lead',
    previousRole: 'Former QA Manager',
    quote:
      'The cohort experience was incredible. Learning with 9 other professionals going through the same struggle created a support system I still rely on today.',
    rating: 5,
  },
];

export const faqItems = [
  {
    question: 'Do I need coding experience to join?',
    answer:
      'No! This program is specifically designed for IT professionals in non-technical or semi-technical roles. We focus on engineering thinking, problem-solving frameworks, and architectural reasoning—not writing code. If you can think logically, you can excel in engineering leadership.',
  },
  {
    question: 'What exactly is the "Art of Engineering" approach?',
    answer:
      'Just like "Art of Living" transforms your personal life through mindset shifts, our "Art of Engineering" transforms your professional identity. We use real enterprise scenarios, live architectural discussions, and practical frameworks to build your engineering confidence. You\'ll learn how enterprises actually make technical decisions and how to be a valued voice in those conversations.',
  },
  {
    question: 'Who is this program for?',
    answer:
      'This is for IT professionals who feel stuck in non-technical roles—project managers, business analysts, QA leads, IT support managers, scrum masters, and anyone who wants to transition into or be respected in engineering leadership roles like Engineering Manager, Technical Lead, or Solutions Architect.',
  },
  {
    question: 'What happens in the 30-day program?',
    answer:
      'Each session covers real-world enterprise scenarios: architectural reviews, system design discussions, stakeholder presentations, and technical decision-making. You\'ll learn to decode technical jargon, ask powerful questions, build engineering credibility, and develop a problem-solving mindset that commands respect.',
  },
  {
    question: 'What if I\'m not satisfied with the program?',
    answer:
      'We offer a trial session for exactly this reason. Try a single 1:1 session first. If you join the full program and aren\'t satisfied after the first week, we\'ll provide a full refund—no questions asked.',
  },
  {
    question: 'How are cohort groups formed?',
    answer:
      'Each cohort is limited to 10 professionals to ensure personalized attention. We group participants by similar experience levels and career goals to maximize peer learning and networking value.',
  },
  {
    question: 'Will this help me get a promotion or new job?',
    answer:
      'Many of our participants have received promotions or transitioned to engineering leadership roles within 3-6 months of completing the program. We also provide resume optimization and LinkedIn coaching to help you market your new skills.',
  },
];

export const upcomingCohorts = [
  {
    id: 1,
    name: 'Cohort #1 — Engineering Foundations',
    startDate: '2026-03-15',
    endDate: '2026-04-14',
    time: '7:00 PM - 8:30 PM EST',
    days: 'Mon, Wed, Fri',
    spotsTotal: 10,
    spotsFilled: 6,
    status: 'enrolling',
  },
  {
    id: 2,
    name: 'Cohort #2 — Architecture & Leadership',
    startDate: '2026-04-01',
    endDate: '2026-04-30',
    time: '8:00 PM - 9:30 PM EST',
    days: 'Tue, Thu, Sat',
    spotsTotal: 10,
    spotsFilled: 3,
    status: 'enrolling',
  },
  {
    id: 3,
    name: 'Cohort #3 — Executive Engineering',
    startDate: '2026-05-01',
    endDate: '2026-05-30',
    time: '7:00 PM - 8:30 PM EST',
    days: 'Mon, Wed, Fri',
    spotsTotal: 10,
    spotsFilled: 0,
    status: 'upcoming',
  },
];

export const availableSlots = [
  { id: 1, date: '2026-03-01', time: '10:00 AM EST', type: 'trial' },
  { id: 2, date: '2026-03-01', time: '2:00 PM EST', type: 'trial' },
  { id: 3, date: '2026-03-01', time: '7:00 PM EST', type: '1:1' },
  { id: 4, date: '2026-03-02', time: '10:00 AM EST', type: 'trial' },
  { id: 5, date: '2026-03-02', time: '3:00 PM EST', type: '1:1' },
  { id: 6, date: '2026-03-02', time: '7:00 PM EST', type: '1:1' },
  { id: 7, date: '2026-03-03', time: '11:00 AM EST', type: 'trial' },
  { id: 8, date: '2026-03-03', time: '4:00 PM EST', type: '1:1' },
  { id: 9, date: '2026-03-04', time: '10:00 AM EST', type: 'trial' },
  { id: 10, date: '2026-03-04', time: '6:00 PM EST', type: '1:1' },
  { id: 11, date: '2026-03-05', time: '9:00 AM EST', type: 'trial' },
  { id: 12, date: '2026-03-05', time: '1:00 PM EST', type: '1:1' },
  { id: 13, date: '2026-03-05', time: '7:00 PM EST', type: '1:1' },
  { id: 14, date: '2026-03-06', time: '10:00 AM EST', type: 'trial' },
  { id: 15, date: '2026-03-06', time: '5:00 PM EST', type: '1:1' },
];
