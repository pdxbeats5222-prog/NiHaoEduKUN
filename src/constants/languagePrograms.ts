import { WHATSAPP_LINK } from '../constants';

export interface LanguageProgram {
  code: string;
  title: string;
  city: string;
  province: string;
  intake: string;
  duration: string;
  ageLimit: string;
  deadline: string;
  tuition: string;
  scholarship: string;
  hasScholarship: boolean;
  accommodation: string;
  applicationFee: string;
  insurance: string;
  highlights: string[];
}

export const LATEST_LANGUAGE_PROGRAMS: LanguageProgram[] = [
  {
    code: 'NH-U1041',
    title: 'Non-Degree Chinese Language Program (Scholarship)',
    city: 'Hangzhou',
    province: 'Zhejiang',
    intake: 'March 2027 (Spring)',
    duration: '1–4 Semesters',
    ageLimit: '18+',
    deadline: 'Rolling / Limited Seats',
    tuition: '7,000 RMB / Semester',
    scholarship:
      'First Year: 1st Class 100% Tuition Waiver | 2nd Class 50% Waiver | 3rd Class 25% Waiver',
    hasScholarship: true,
    accommodation:
      'Four-bed: 3,900 RMB/yr | Twin: 8,400 RMB/yr | Single: 18,000 RMB/yr',
    applicationFee: '500 RMB',
    insurance: '~500 RMB / 6 Months',
    highlights: ['Medium: Chinese', 'Up to 100% Tuition Waiver available'],
  },
  {
    code: 'NH-U1013',
    title: 'Non-Degree Chinese Language Program (Scholarship)',
    city: 'Hangzhou',
    province: 'Zhejiang',
    intake: 'March 2027 (Spring)',
    duration: '1 Semester or 1 Year',
    ageLimit: '18–28',
    deadline: 'Rolling / Limited Seats',
    tuition: '7,000 RMB',
    scholarship:
      'Level 1: 6,000 RMB/yr | Level 2: 3,000 RMB/yr | Level 3: 1,000 RMB/yr',
    hasScholarship: true,
    accommodation: '700 – 1,500 RMB / Month',
    applicationFee: '600 RMB',
    insurance: '~500 RMB / 6 Months',
    highlights: ['Medium: Chinese', 'Flexible monthly dorm rates'],
  },
  {
    code: 'NH-HZ03',
    title: 'March Intake – Chinese Language & Culture Program',
    city: 'Hangzhou',
    province: 'Zhejiang',
    intake: 'March 2027 (Spring)',
    duration: '1 Semester or 1 Year',
    ageLimit: '16–55',
    deadline: 'To Be Confirmed (TBD)',
    tuition: '10,000 RMB / Semester | 16,000 RMB / Year',
    scholarship: 'Standard Self-Funded',
    hasScholarship: false,
    accommodation:
      'Quadruple Room: 5,400 RMB/yr | Double Room: 9,000 RMB/yr (On-campus mandatory)',
    applicationFee: '500 RMB',
    insurance: '800 RMB / Year',
    highlights: [
      'Elementary Track: Beginners aiming for HSK 3',
      'Intermediate Track: Aiming for HSK 4',
      'Advanced Track: Aiming for HSK 5',
      'Off-campus accommodation not allowed',
    ],
  },
  {
    code: 'NH-U1863',
    title: 'Non-Degree Chinese Language Program (Scholarship)',
    city: 'Guangzhou',
    province: 'Guangdong',
    intake: 'March 2027 (Spring)',
    duration: '1 Semester',
    ageLimit: '18–35',
    deadline: 'Rolling / Limited Seats',
    tuition: '5,000 RMB / Semester',
    scholarship: '~2,000 RMB Scholarship (Net tuition ~3,000 RMB/sem)',
    hasScholarship: true,
    accommodation: '3,000 RMB / Semester (3-bed Female / 4-bed Male)',
    applicationFee: '200 RMB',
    insurance: '~500 RMB / 6 Months',
    highlights: ['Medium: Chinese', 'Low 200 RMB university application fee'],
  },
  {
    code: 'NH-GZ02',
    title: 'All-Year Rolling Intake – Chinese Language Program',
    city: 'Guangzhou',
    province: 'Yuexiu & Panyu Districts',
    intake: 'Monthly Intakes (March–June & September–December)',
    duration: '1 Semester or 1 Year',
    ageLimit: '18–35',
    deadline:
      'Rolling monthly deadlines (e.g., 10/21–1/21 for March; Before 6/30 for September)',
    tuition:
      '8,000 RMB / Semester | 10,300 – 16,000 RMB / Year (Prorated by intake month)',
    scholarship: 'Standard Self-Funded',
    hasScholarship: false,
    accommodation: 'Contact Nihao.edu for campus options',
    applicationFee: 'Contact for details',
    insurance: 'Standard ~800 RMB / Year',
    highlights: [
      'March & September Intakes: 16,000 RMB/yr',
      'April & October Intakes: 14,900 RMB/yr',
      'May & November Intakes: 12,600 RMB/yr',
      'June & December Intakes: 10,300 RMB/yr',
    ],
  },
  {
    code: 'NH-AH01',
    title: 'Non-Degree Chinese Language Program',
    city: 'Bengbu',
    province: 'Anhui',
    intake: 'March 2027 (Spring)',
    duration: '1 Year',
    ageLimit: '16–40',
    deadline: '2027-01-10',
    tuition: '10,000 RMB / Year',
    scholarship: 'Standard Self-Funded',
    hasScholarship: false,
    accommodation:
      'Double Room: 5,000 RMB/yr | Single Room: 10,000 RMB/yr (On-campus mandatory)',
    applicationFee: '500 RMB',
    insurance: '800 RMB / Year',
    highlights: [
      'Elementary Track: Beginners aiming for HSK 3',
      'Intermediate Track: Aiming for HSK 4',
      'Advanced Track: Aiming for HSK 5',
      'Off-campus accommodation not allowed',
    ],
  },
  {
    code: 'NH-U2808',
    title: 'Non-Degree Chinese Language Program (Scholarship)',
    city: 'Lanzhou',
    province: 'Gansu',
    intake: 'March 2027 (Spring)',
    duration: '1 Semester',
    ageLimit: '18–45',
    deadline: 'Rolling / Limited Seats',
    tuition: '5,000 RMB',
    scholarship: 'Scholarship Available (Inquire for amount)',
    hasScholarship: true,
    accommodation: '~3,000 RMB',
    applicationFee: 'Inquire for details',
    insurance: '~500 RMB / 6 Months',
    highlights: ['Medium: Chinese', 'Accepts applicants up to age 45'],
  },
];

export function buildProgramWhatsAppUrl(program: LanguageProgram): string {
  const message =
    `Hello Nihao Education! I would like to apply / inquire about this Chinese Language Program:\n\n` +
    `Program Code: ${program.code}\n` +
    `Program: ${program.title}\n` +
    `City: ${program.city}, ${program.province}\n` +
    `Intake: ${program.intake}\n` +
    `Duration: ${program.duration}\n` +
    `Tuition: ${program.tuition}\n` +
    `${program.hasScholarship ? `Scholarship: ${program.scholarship}\n` : ''}` +
    `\nPlease share the application steps and seat availability.`;

  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}
