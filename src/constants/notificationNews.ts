import { WHATSAPP_LINK } from '../constants';

export type NewsCategory =
  | 'CSC Scholarship'
  | 'Admissions Update'
  | 'Provincial Aid'
  | 'Visa & JW202'
  | '2027 Intake';

export interface NotificationNewsItem {
  id: string;
  category: NewsCategory;
  date: string;
  isHot?: boolean;
  title: string;
  summary: string;
  details: string[];
  actionLabel: string;
  actionTarget: string; // route or hash path like '/#deadlines', '/#required-documents', '/#latest-programs', '/resources', '/services'
  whatsappLabel: string;
  whatsappTopic: string;
}

export const STUDY_CHINA_NEWS: NotificationNewsItem[] = [
  {
    id: 'csc-2027-open',
    category: 'CSC Scholarship',
    date: 'Dec 2026',
    isHot: true,
    title: 'CSC Scholarship 2027–2028 Applications Now Open (Type A & Type B)',
    summary:
      'China Scholarship Council (CSC) full-funding portals are open for Bachelor’s, Master’s, and PhD applicants across top Chinese universities.',
    details: [
      'Full coverage: 100% tuition waiver, free university dorm or housing subsidy, and comprehensive medical insurance.',
      'Monthly living stipend: 2,500 RMB (Bachelor’s), 3,000 RMB (Master’s), and 3,500 RMB (PhD).',
      'University Type B deadlines run mainly from January to April 2027 — early pre-admission letters greatly boost approval odds.',
    ],
    actionLabel: 'CSC Scholarship Guide',
    actionTarget: '/study-in-china-scholarships-csc',
    whatsappLabel: 'Inquire CSC',
    whatsappTopic: 'CSC Scholarship 2027-2028 (Type A / Type B)',
  },
  {
    id: 'march-2027-language-seats',
    category: '2027 Intake',
    date: 'Dec 2026',
    isHot: true,
    title: 'March 2027 Spring Language Programs — Up to 100% Tuition Waiver',
    summary:
      '7 Non-Degree Chinese Language programs in Hangzhou, Guangzhou, Bengbu & Lanzhou are open with limited first-year scholarship seats.',
    details: [
      'Hangzhou (NH-U1041): Up to 100% first-year tuition waiver available on a rolling basis.',
      'Guangzhou (NH-U1863): Net tuition from ~3,000 RMB/semester with 200 RMB university application fee.',
      'Bengbu (NH-AH01) closes January 10, 2027 — submit passport, transcripts, and physical exam early.',
    ],
    actionLabel: 'Hangzhou Programs',
    actionTarget: '/chinese-language-program-hangzhou',
    whatsappLabel: 'Apply Now',
    whatsappTopic: 'March 2027 Non-Degree Chinese Language Scholarship Programs',
  },
  {
    id: 'provincial-scholarships-2027',
    category: 'Provincial Aid',
    date: 'Dec 2026',
    title: 'Zhejiang, Beijing, Shanghai & Guangdong Government Scholarships 2027',
    summary:
      'Missed CSC or applying to multiple schools? Provincial & municipal scholarships offer generous tuition waivers for 2027 degree & language intakes.',
    details: [
      'Zhejiang Government Scholarship (Hangzhou): 20,000–30,000 RMB/year for Bachelor’s, Master’s & PhD students.',
      'Shanghai & Beijing Municipal Scholarships cover partial to full tuition at leading engineering, AI, and business universities.',
      'Can be applied alongside University Presidential Scholarships to maximize your scholarship match.',
    ],
    actionLabel: 'Explore Universities',
    actionTarget: '/resources',
    whatsappLabel: 'Check Eligibility',
    whatsappTopic: 'Provincial & Municipal Government Scholarships 2027',
  },
  {
    id: 'english-taught-sept-2027',
    category: 'Admissions Update',
    date: 'Dec 2026',
    title: 'Early-Bird Sept 2027 Seats: English-Taught MBBS, AI, CS & Engineering',
    summary:
      'Top Double First-Class Chinese universities have released early-review quotas for English-taught degrees with presidential scholarships.',
    details: [
      'No HSK required to start English-taught Bachelor’s, Master’s, or PhD programs (IELTS/TOEFL or Medium of Instruction letter accepted).',
      'High-demand majors include Computer Science, Artificial Intelligence, Civil & Mechanical Engineering, International Business, and MBBS.',
      'Priority review seats fill fastest between December 2026 and March 2027.',
    ],
    actionLabel: 'English Universities',
    actionTarget: '/english-taught-universities-china',
    whatsappLabel: 'Get Shortlist',
    whatsappTopic: 'September 2027 English-Taught Degree & Scholarship Shortlist',
  },
  {
    id: 'ejw202-visa-update',
    category: 'Visa & JW202',
    date: 'Nov 2026',
    title: 'Digital e-JW201 / e-JW202 & X1/X2 Student Visa Checklist Update',
    summary:
      'Universities now issue digital e-JW201/JW202 visa forms faster — prepare compliant medical and non-criminal documents before submission.',
    details: [
      'Ensure your passport has at least 18 months of remaining validity before applying for a 2027 intake.',
      'Foreigner Physical Examination Form must be fully stamped and issued within 6 months of application.',
      'Non-Criminal Record Certificate should be recent (within 6 months) and officially translated into English or Chinese.',
    ],
    actionLabel: 'X1 Visa Guide',
    actionTarget: '/x1-student-visa-china',
    whatsappLabel: 'Verify Docs',
    whatsappTopic: '2027 Admission Documents & e-JW202 / X1 Student Visa Guidance',
  },
  {
    id: 'csca-hsk-readiness',
    category: 'Admissions Update',
    date: 'Nov 2026',
    title: 'CSCA & HSK 3.0 Preparation Tips for 2027 International Applicants',
    summary:
      'Planning a Chinese-taught degree or competitive STEM undergraduate seat? Start HSK 4/5 and math/science foundation prep early.',
    details: [
      'Students starting from zero Chinese can join a 1-year March 2027 language track (HSK 3–5) and transition directly into a Sept 2028 degree.',
      'Nihao Education provides free document audits, study plan coaching, and supervisor contact support for Master’s & PhD applicants.',
      'Dedicated multilingual advisors available for Asia, Russia, Kazakhstan, Africa, Europe & North America.',
    ],
    actionLabel: 'Read FAQ 2027',
    actionTarget: '/faq',
    whatsappLabel: 'Free Consultation',
    whatsappTopic: 'Study in China 2027 Planning, CSCA & HSK Pathway Advice',
  },
];

export function buildNewsWhatsAppUrl(item: NotificationNewsItem): string {
  const message =
    `Hello Nihao Education! I saw your website update regarding:\n\n` +
    `Topic: ${item.whatsappTopic}\n` +
    `Update: ${item.title}\n\n` +
    `Could you please share the eligibility requirements, deadlines, and how to apply?`;

  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}
