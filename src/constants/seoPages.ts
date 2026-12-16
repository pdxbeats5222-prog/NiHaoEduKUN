import { WHATSAPP_LINK } from '../constants';

export interface SeoSection {
  id: string;
  heading: string;
  directAnswer: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoFactRow {
  label: string;
  value: string;
  note?: string;
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface RelatedLinkItem {
  title: string;
  path: string;
  description: string;
}

export interface SeoPageConfig {
  slug: string;
  breadcrumbName: string;
  badge: string;
  title: string; // max 60 chars
  description: string; // max 155 chars
  h1: string;
  heroSummary: string;
  heroHighlights: string[];
  whatsappTopic: string;
  heroImage: string;
  heroImageAlt: string;
  keyFactsTitle: string;
  keyFactsLead: string;
  keyFacts: SeoFactRow[];
  sections: SeoSection[];
  faqHeading: string;
  faqLead: string;
  faqs: SeoFaqItem[];
  relatedLinks: RelatedLinkItem[];
}

export function buildGuideWhatsAppUrl(topic: string): string {
  const text =
    `Hello Nihao Education! I would like a Free Consultation regarding:\n\n` +
    `Topic: ${topic}\n` +
    `Please guide me on eligible Chinese universities, scholarship options, and 2027 admission steps.`;
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(text)}`;
}

export const SEO_GUIDE_PAGES: Record<string, SeoPageConfig> = {
  '/study-in-china-scholarships-csc': {
    slug: '/study-in-china-scholarships-csc',
    breadcrumbName: 'CSC Scholarships 2027',
    badge: 'Chinese Government Scholarship · Type A & Type B',
    title: 'CSC Scholarship China 2027 Guide & Aid – Nihao.edu',
    description:
      'Apply for the 2027 Chinese Government Scholarship (CSC Type A & B). Covers 100% tuition, dorm, and 2,500–3,500 RMB monthly stipend. Free WhatsApp help.',
    h1: 'Chinese Government Scholarship (CSC) 2027 Guide',
    heroSummary:
      'The Chinese Government Scholarship (CSC) is China’s flagship full scholarship for international Bachelor’s, Master’s, PhD, and general scholar students. Through Nihao.edu’s Hangzhou headquarters, students receive step-by-step university matching, document verification, and pre-admission guidance.',
    heroHighlights: [
      '100% Tuition Waiver & Free University Dormitory',
      'Monthly Living Stipend: 2,500 – 3,500 RMB',
      'Type A (Embassy) & Type B (University) Tracks',
    ],
    whatsappTopic: 'CSC Scholarship 2027 Application & Eligibility',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'International students celebrating CSC scholarship admission in China with Nihao.edu',
    keyFactsTitle: 'CSC Scholarship 2027 Coverage & Monthly Stipends',
    keyFactsLead:
      'The CSC Full Scholarship removes major financial barriers by funding tuition, campus housing, medical insurance, and monthly living expenses. Allowance rates follow official Ministry of Education tiers based on degree level.',
    keyFacts: [
      { label: 'Bachelor’s Stipend', value: '2,500 RMB / month (~$350 USD)', note: 'Age under 25; high school diploma required' },
      { label: 'Master’s Stipend', value: '3,000 RMB / month (~$420 USD)', note: 'Age under 35; Bachelor’s degree required' },
      { label: 'PhD / Doctoral Stipend', value: '3,500 RMB / month (~$490 USD)', note: 'Age under 40; Master’s degree required' },
      { label: 'Tuition & Dormitory', value: '100% Covered by CSC', note: 'Free campus dorm or monthly housing subsidy' },
      { label: 'Medical Insurance', value: '800 RMB / year Included', note: 'Comprehensive Ping An hospital coverage' },
      { label: 'Main Application Window', value: 'January – April 2027', note: 'For September 2027 degree intake' },
    ],
    sections: [
      {
        id: 'what-is-csc',
        heading: 'How Do Type A and Type B CSC Scholarships Work?',
        directAnswer:
          'CSC Type A scholarships are administered through the Chinese Embassy or Consulate in your home country, while Type B scholarships are awarded directly by designated Chinese universities. Both tracks provide identical full funding, though Type B allows direct university targeting and faster admission feedback.',
        paragraphs: [
          'For Type A applications, students submit documents through their national ministry of education or local Chinese diplomatic mission between November and February. Competition varies by country quota, and applicants may list preferred Chinese host universities during the embassy screening phase.',
          'For Type B (Chinese University Program), students apply directly on the CSC Campus China portal using the five-digit Agency Number of a participating university. Because universities nominate candidates from their own priority quota, securing a pre-admission notice or supervisor acceptance letter dramatically increases your approval rate.',
        ],
        bullets: [
          'CSC Type A: Apply through the Chinese Embassy in India, Pakistan, Bangladesh, Nepal, Thailand, Africa, Russia, Kazakhstan, or Europe.',
          'CSC Type B: Apply directly to top Double First-Class universities in Hangzhou, Shanghai, Beijing, Guangzhou, and Harbin.',
          'Provincial & Presidential Alternatives: If you miss CSC deadlines, Zhejiang, Beijing, Shanghai, and Jiangsu Government Scholarships offer 10,000–30,000 RMB/year waivers.',
        ],
      },
      {
        id: 'csc-eligibility-docs',
        heading: 'What Documents Are Required for CSC 2027?',
        directAnswer:
          'A complete CSC application requires a valid passport, notarized highest diploma and academic transcripts, two recommendation letters, a detailed Study Plan or Research Proposal, and a stamped Foreigner Physical Examination Form. Applicants must also attach a recent Non-Criminal Record Certificate and proof of English or HSK proficiency.',
        paragraphs: [
          'Every file uploaded to the CSC portal and the university admission portal must be crystal clear, properly formatted in PDF or JPG, and translated into English or Chinese by an official translator where original documents use another language.',
          'Strong Study Plans clearly explain why you chose China, why your target university laboratory or faculty aligns with your background, and what concrete research or career milestones you aim to achieve after graduation.',
        ],
        bullets: [
          'Passport photo page valid for at least 18 months beyond September 2027.',
          'Highest degree certificate & transcripts (or official expected graduation letter if in final semester).',
          'Language certificate: IELTS 6.0+ / Medium of Instruction letter for English programs, or HSK 4/5 for Chinese-taught tracks.',
          'CSCA requirement where applicable for eligible international Bachelor’s degree applicants.',
        ],
      },
      {
        id: 'csc-timeline',
        heading: 'When Should You Start Your CSC Application?',
        directAnswer:
          'Start preparing transcripts, supervisor outreach, and medical exams between October and December for the following September intake. Most Chinese universities close CSC Type B portals between February 28 and April 15.',
        paragraphs: [
          'Early applicants enjoy two decisive advantages: first, professors have open supervision slots before winter break; second, university international offices review complete early files first before scholarship quotas fill up.',
          'After portals close in spring, universities conduct academic interviews in April and May, release CSC pre-selection lists in June, and issue digital e-JW201 visa forms in July so students can obtain their X1 visa in August.',
        ],
      },
      {
        id: 'nihao-scholarship-support',
        heading: 'How Nihao.edu Helps Students Win Scholarships',
        directAnswer:
          'Nihao.edu matches your GPA, major, and budget directly with Chinese partner universities offering CSC, Provincial, and Presidential tuition waivers. Our Hangzhou team reviews your study plan, verifies every compliance form, and coordinates directly with university admissions offices.',
        paragraphs: [
          'Because our headquarters operates inside Xiasha Higher Education Zone in Hangzhou, we stay up to date on real-time scholarship quotas, regional waivers, and rolling seat availability across Zhejiang, Shanghai, Beijing, Guangzhou, Anhui, and Gansu.',
          'Even if you do not yet hold HSK 4, you can start with a scholarship-backed 1-year Chinese language program in Hangzhou or Guangzhou and transition directly into a funded degree program.',
        ],
      },
    ],
    faqHeading: 'CSC Scholarship 2027 Frequently Asked Questions',
    faqLead:
      'Below are direct, verified answers to the six most common questions international students ask about Chinese Government Scholarships and provincial aid.',
    faqs: [
      {
        question: 'How do I apply for the CSC scholarship for 2027?',
        answer:
          'Create an account on the Campus China CSC portal, select Type A (Embassy) or Type B (University Agency Number), upload notarized transcripts, diploma, Study Plan, two recommendation letters, physical exam, and non-criminal record between January and April, and also submit on your university portal.',
      },
      {
        question: 'How much does it cost to study in China with a CSC scholarship?',
        answer:
          'Under a full CSC scholarship, tuition, campus dormitory accommodation, and medical insurance are 100% free, and you receive 2,500 RMB (Bachelor’s), 3,000 RMB (Master’s), or 3,500 RMB (PhD) monthly for food and living expenses.',
      },
      {
        question: 'Which universities teach in English under CSC scholarships?',
        answer:
          'Leading universities including Zhejiang University, Tsinghua University, Peking University, Fudan University, Shanghai Jiao Tong University, Harbin Institute of Technology, and Zhejiang University of Technology offer English-taught Master’s, PhD, and select Bachelor’s programs eligible for CSC funding.',
      },
      {
        question: 'Can I apply for the CSC scholarship without an HSK certificate?',
        answer:
          'Yes, you can apply without HSK if you choose an English-taught degree program and submit proof of English proficiency (such as IELTS, TOEFL, or an English Medium of Instruction certificate). Alternatively, some Type A scholarships fund a 1-year Chinese language preparatory year first.',
      },
      {
        question: 'What is the difference between CSC and Provincial Scholarships?',
        answer:
          'CSC is national full funding covering tuition, housing, and a monthly stipend, whereas Provincial Government Scholarships (such as Zhejiang, Shanghai, and Beijing scholarships) typically provide annual grants between 10,000 and 30,000 RMB toward tuition and living costs.',
      },
      {
        question: 'How do I get an X1 visa after winning a CSC scholarship?',
        answer:
          'Once CSC approves your award, your university issues an Admission Notice and digital e-JW201 form, which you bring along with your passport and medical exam record to the Chinese Embassy or Visa Center in your home country to receive your X1 student visa.',
      },
    ],
    relatedLinks: [
      {
        title: 'Chinese Language Program in Hangzhou',
        path: '/chinese-language-program-hangzhou',
        description: 'Up to 100% first-year tuition waiver on non-degree Mandarin courses.',
      },
      {
        title: 'English-Taught Universities in China',
        path: '/english-taught-universities-china',
        description: 'Top Computer Science, AI, Engineering, Business & MBBS programs.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'JW201/JW202 visa forms, embassy submission & 30-day Residence Permit.',
      },
    ],
  },

  '/chinese-language-program-hangzhou': {
    slug: '/chinese-language-program-hangzhou',
    breadcrumbName: 'Hangzhou Language Program',
    badge: 'March & Sept 2027 Intakes · Hangzhou & China',
    title: 'Chinese Language Program in Hangzhou 2027 | Nihao.edu',
    description:
      'Join March & Sept 2027 non-degree Chinese language programs in Hangzhou. Tuition from 7,000 RMB/sem with up to 100% first-year scholarship waivers.',
    h1: 'Chinese Language Program in Hangzhou 2027',
    heroSummary:
      'Hangzhou is one of China’s safest, greenest, and highest-tech university cities — home to Nihao.edu headquarters, Zhejiang University, China Jiliang University, and Alibaba’s tech ecosystem. Non-degree Chinese language programs take beginners from zero Mandarin to HSK 3, HSK 4, or HSK 5 in one to two semesters.',
    heroHighlights: [
      'Tuition Starting at 7,000 RMB / Semester',
      'First-Year Scholarships Up to 100% Tuition Waiver',
      'Beginner (HSK 1) to Advanced (HSK 5) Tracks',
    ],
    whatsappTopic: 'Hangzhou Non-Degree Chinese Language Program (March / Sept 2027)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'International students studying Mandarin Chinese in Hangzhou with Nihao.edu',
    keyFactsTitle: '2027 Non-Degree Chinese Language Programs (Verified Fees)',
    keyFactsLead:
      'Several partner institutions in Hangzhou, Guangzhou, Bengbu, and Lanzhou offer March 2027 and September 2027 intakes with low tuition and scholarship waivers. Reviewing official fees upfront helps you pick the best fit for your budget and age.',
    keyFacts: [
      { label: 'NH-U1041 (Hangzhou)', value: '7,000 RMB / Sem', note: '1st Class 100% tuition waiver available · Age 18+' },
      { label: 'NH-U1013 (Hangzhou)', value: '7,000 RMB / Sem', note: 'Level 1–3 scholarships up to 6,000 RMB/yr · Age 18–28' },
      { label: 'NH-HZ03 (Hangzhou)', value: '10,000 RMB / Sem | 16,000/yr', note: 'HSK 3/4/5 tracks · Age 16–55 · Dorm mandatory' },
      { label: 'NH-U1863 (Guangzhou)', value: '5,000 RMB / Sem', note: '~2,000 RMB scholarship (Net ~3,000 RMB/sem)' },
      { label: 'NH-AH01 (Bengbu)', value: '10,000 RMB / Year', note: 'Age 16–40 · Double room 5,000 RMB/yr' },
      { label: 'NH-U2808 (Lanzhou)', value: '5,000 RMB / Sem', note: 'Scholarship available · Accepts ages 18–45' },
    ],
    sections: [
      {
        id: 'why-hangzhou',
        heading: 'Why Study Chinese Language in Hangzhou?',
        directAnswer:
          'Hangzhou combines top-tier Zhejiang universities, standard Mandarin pronunciation environments, low monthly living costs, and Nihao.edu’s local campus support office in Xiasha Higher Education Zone. Students live 30 minutes from high-speed rail connections to Shanghai while spending 30–40% less on housing and food.',
        paragraphs: [
          'Unlike crowded megacities where English dominates daily life, Hangzhou encourages natural daily Mandarin practice on campus, in tech hubs, and around UNESCO West Lake, helping learners build conversational fluency significantly faster.',
          'With Nihao.edu’s Xiasha headquarters nearby, students receive personal airport pickup at Hangzhou Xiaoshan International Airport (HGH), dormitory check-in assistance, Chinese SIM card activation, local bank account setup, and Alipay/WeChat Pay onboarding within 48 hours of arrival.',
        ],
      },
      {
        id: 'curriculum-hsk',
        heading: 'How Are Chinese Language Classes Structured (HSK 3, 4 & 5)?',
        directAnswer:
          'Universities place incoming students through a short placement assessment into Elementary (HSK 1–3), Intermediate (HSK 4), or Advanced (HSK 5–6) tracks with 16 to 20 classroom hours per week. Classes cover speaking, listening, Chinese characters, reading comprehension, and HSK exam strategy.',
        paragraphs: [
          'Complete beginners start in small international cohorts learning pinyin tones, practical everyday dialogue, and core Hanzi radicals, typically reaching HSK 3–4 within one academic year of consistent study.',
          'Many students use a 1-year Hangzhou language course as a 1+4 or 1+3 academic pathway, qualifying directly for Chinese-taught Bachelor’s or Master’s programs with even larger university and provincial scholarships.',
        ],
      },
      {
        id: 'language-scholarships',
        heading: 'Are Scholarships Available for Non-Degree Chinese Courses?',
        directAnswer:
          'Yes, selected Hangzhou, Guangzhou, and Lanzhou non-degree language programs offer 25% to 100% first-year tuition waivers or 1,000 to 6,000 RMB merit grants for Spring and Fall intakes. Seats are awarded on a rolling basis to early applicants with complete documents.',
        paragraphs: [
          'For example, program NH-U1041 in Hangzhou offers 1st Class (100% waiver), 2nd Class (50% waiver), and 3rd Class (25% waiver) tuition scholarships based on academic background and early seat reservation.',
          'Program NH-U1013 in Hangzhou provides Level 1 (6,000 RMB/yr), Level 2 (3,000 RMB/yr), and Level 3 (1,000 RMB/yr) awards alongside flexible monthly dormitory rates between 700 and 1,500 RMB.',
        ],
      },
      {
        id: 'campus-dorm-costs',
        heading: 'What Do Tuition, Dormitories, and Living Expenses Cost?',
        directAnswer:
          'Non-degree Chinese language tuition in Hangzhou ranges from 7,000 to 10,000 RMB per semester, while on-campus dormitories cost roughly 3,900 to 9,000 RMB per year depending on single, twin, or four-bed occupancy. Including canteen meals and local transit, total living expenses average 1,500–2,500 RMB ($210–$350 USD) per month.',
        paragraphs: [
          'University cafeterias across Xiasha and West Lake campuses serve nutritious halal, vegetarian, and Chinese meals for 10 to 25 RMB per meal, making Hangzhou remarkably budget-friendly compared to North America, Europe, or Australia.',
          'Mandatory international student medical insurance costs roughly 500 RMB for 6 months or 800 RMB for a full year, protecting students throughout their stay.',
        ],
      },
    ],
    faqHeading: 'Hangzhou Chinese Language Program FAQ',
    faqLead:
      'Get direct answers to six essential questions about studying non-degree Mandarin Chinese in Hangzhou and across China.',
    faqs: [
      {
        question: 'Can I study in China without HSK in a Hangzhou language program?',
        answer:
          'Yes, non-degree Chinese language programs require zero prior Mandarin or HSK level. Beginners start from pinyin and everyday speaking on day one and progress toward HSK 3, HSK 4, or HSK 5.',
      },
      {
        question: 'How much does a Chinese language program in Hangzhou cost?',
        answer:
          'Tuition runs from 7,000 to 10,000 RMB per semester (around 14,000–16,000 RMB per year), with dormitories starting at 3,900 RMB per year and first-year scholarships waiving up to 100% of tuition on eligible programs.',
      },
      {
        question: 'Which visa do I need for a 1-semester vs. 1-year language course?',
        answer:
          'A 1-semester language course (up to 180 days) uses a short-term X2 student visa, while a 1-year course (more than 180 days) uses a long-term X1 student visa converted into a Residence Permit within 30 days of arrival.',
      },
      {
        question: 'How do I apply for a CSC or tuition-waiver scholarship for Chinese study?',
        answer:
          'Submit your passport photo page, highest graduation certificate, transcripts, physical exam form, non-criminal record, and study plan through Nihao.edu before rolling scholarship seats close.',
      },
      {
        question: 'Which universities in Hangzhou teach in English after my language year?',
        answer:
          'Zhejiang University, Zhejiang University of Technology, Hangzhou Normal University, China Jiliang University, and Communication University of Zhejiang offer numerous English-taught and bilingual degrees.',
      },
      {
        question: 'What is the age limit for non-degree Chinese language courses?',
        answer:
          'Most non-degree language programs accept applicants aged 18–35, while flexible partner tracks accept qualified learners aged 16–45 or up to 55 with valid health and financial documentation.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Full-funding scholarships covering tuition, dorm & monthly stipends.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'Everything needed for X1/X2 student visa & Residence Permits.',
      },
      {
        title: 'Apply / Contact Nihao.edu',
        path: '/contact',
        description: 'Reserve your March or September 2027 Hangzhou language seat.',
      },
    ],
  },

  '/study-in-china-from-india': {
    slug: '/study-in-china-from-india',
    breadcrumbName: 'Study in China from India',
    badge: 'India Admissions Desk · MBBS, AI, Engineering & Scholarships',
    title: 'Study in China from India 2027 Guide | Nihao.edu',
    description:
      'Guide for Indian students to study MBBS, engineering & CS in China. NMC-aligned universities, English-taught degrees, scholarships, and X1 visa help.',
    h1: 'Study in China from India 2027: MBBS, Degrees & Scholarships',
    heroSummary:
      'Every year, thousands of students from India choose China for globally ranked Computer Science, Artificial Intelligence, Engineering, Business, and English-taught MBBS programs at a fraction of private Indian or Western tuition costs. Nihao.edu helps Indian applicants shortlist compliant universities, prepare apostilled documents, win scholarships, and secure X1 visas.',
    heroHighlights: [
      'NMC-Aligned MBBS Guidelines & Top STEM Universities',
      '100% English-Taught Degrees (No HSK to Start)',
      'Indian Food & Vegetarian Canteen Support in Hangzhou',
    ],
    whatsappTopic: 'Study in China from India (2027 Admissions & Scholarships)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'Indian students studying Engineering and Medicine in China with Nihao.edu support',
    keyFactsTitle: 'Key Facts for Indian Students Applying to China (2027)',
    keyFactsLead:
      'Indian applicants benefit from transparent RMB tuition rates, English-medium degrees, and major scholarships across China. Review essential academic, NEET, and budget numbers before shortlisting universities.',
    keyFacts: [
      { label: 'Engineering / CS Tuition', value: '18,000 – 30,000 RMB / yr', note: 'Approx. ₹2.1L – ₹3.5L INR per year' },
      { label: 'MBBS Tuition (English)', value: '24,000 – 45,000 RMB / yr', note: 'MOE-listed English-medium medical schools' },
      { label: 'NEET Requirement (MBBS)', value: 'Valid NEET Score Required', note: 'Essential per NMC FMGL regulations for Indian practice' },
      { label: 'Monthly Living Cost', value: '1,800 – 2,800 RMB / mo', note: 'Approx. ₹21,000 – ₹33,000 INR/month' },
      { label: 'Scholarships', value: 'CSC, Zhejiang & Univ Aid', note: '25% to 100% tuition waivers available' },
      { label: 'Main Intake', value: 'March & September 2027', note: 'Apply 3–6 months before classes begin' },
    ],
    sections: [
      {
        id: 'india-popular-majors',
        heading: 'What Are the Top Courses for Indian Students in China?',
        directAnswer:
          'Indian students most frequently pursue English-taught Computer Science, Artificial Intelligence, Mechanical and Civil Engineering, International Business, and MOE-approved MBBS degrees in China. Tuition typically costs one-quarter to one-third of private colleges in India, the UK, or the US.',
        paragraphs: [
          'For STEM students, C9 and Double First-Class universities in Hangzhou, Beijing, Shanghai, and Harbin offer world-class research laboratories in robotics, clean energy, fintech, and software architecture.',
          'For medical aspirants, Nihao.edu guides Indian families strictly toward universities meeting China’s Ministry of Education English-medium MBBS roster and NMC FMGL compliance rules—including full 54-month coursework plus 12-month rotating clinical internship in English.',
        ],
      },
      {
        id: 'india-eligibility-neet',
        heading: 'What Eligibility Rules Apply to Indian Applicants?',
        directAnswer:
          'Indian applicants need a minimum of 60–75% in Class 12 (CBSE, ICSE, or State Board) for Bachelor’s admission, a valid NEET qualification if applying for MBBS, and a recognized Bachelor’s degree for Master’s or CSC scholarship seats. An English Medium of Instruction certificate from your school is often accepted in place of IELTS.',
        paragraphs: [
          'Because China evaluates Class 10 and Class 12 Physics, Chemistry, and Mathematics/Biology scores carefully, submitting clean, attested marksheets early prevents admission delays.',
          'Bachelor’s applicants targeting competitive engineering universities should also confirm whether the CSCA readiness assessment applies to their chosen institution.',
        ],
      },
      {
        id: 'india-visa-apostille',
        heading: 'How Do Indian Students Complete China X1 Visa & Attestation?',
        directAnswer:
          'After receiving your Admission Letter and digital e-JW201 or e-JW202 form, Indian students submit their passport, visa application form, and stamped medical certificate through the Chinese Visa Application Service Center in New Delhi, Mumbai, or Kolkata. Because India participates in the Hague Apostille Convention, MEA apostille on academic and police clearance documents streamlines verification.',
        paragraphs: [
          'Nihao.edu checks your passport validity, digital photograph specs, and hospital medical stamps before your visa appointment so you avoid avoidable rejections or re-submission fees.',
          'Once you land in China, our Hangzhou team assists with police registration, 30-day Residence Permit conversion, SIM cards, and setting up Alipay/WeChat Pay linked to international or Chinese bank cards.',
        ],
      },
      {
        id: 'india-campus-life',
        heading: 'How Is Campus Life & Indian Food Availability in China?',
        directAnswer:
          'Major Chinese university cities such as Hangzhou, Shanghai, Guangzhou, and Beijing host thriving Indian student associations, vegetarian campus dining options, and nearby Indian grocery supplies. Students enjoy high-speed rail travel, ultra-safe campuses, and subsidized on-campus single or twin dormitories.',
        paragraphs: [
          'Almost every campus dormitory provides shared kitchens or induction access for students who enjoy cooking traditional Indian meals alongside affordable university cafeteria dining.',
          'With dedicated advisors fluent in Hindi and English, Indian parents and students have direct Hangzhou support from pre-application all the way to graduation.',
        ],
      },
    ],
    faqHeading: 'Study in China from India — 6 Common Questions',
    faqLead:
      'Find straightforward answers for Indian students and parents planning undergraduate, MBBS, postgraduate, or Mandarin study in China.',
    faqs: [
      {
        question: 'How do I apply for the CSC scholarship from India?',
        answer:
          'Indian applicants can apply for CSC Type B directly through eligible Chinese universities between January and April using notarized Class 12 or Bachelor transcripts, Study Plan, recommendation letters, and medical form, or apply through India’s Ministry of Education Type A channel.',
      },
      {
        question: 'How much does it cost to study in China for an Indian student?',
        answer:
          'Self-funded Bachelor’s tuition averages 18,000–30,000 RMB/year (₹2.1L–₹3.5L INR), dorms cost 4,000–9,000 RMB/year, and monthly living expenses average ₹22,000–₹33,000 INR. Scholarships can reduce tuition by 25% to 100%.',
      },
      {
        question: 'Which universities in China teach in English for Indian students?',
        answer:
          'Zhejiang University, Fudan University, Shanghai Jiao Tong University, Zhejiang University of Technology, China Jiliang University, and Harbin Institute of Technology offer accredited English-taught Bachelor’s, Master’s, and PhD degrees.',
      },
      {
        question: 'How do I get an X1 student visa in India?',
        answer:
          'Book an appointment at the Chinese Visa Application Center in Delhi, Mumbai, or Kolkata with your original passport, University Admission Notice, digital e-JW201/JW202 form, and Foreigner Physical Examination Form, then convert the X1 visa to a Residence Permit within 30 days of arriving in China.',
      },
      {
        question: 'Can I study in China without HSK or IELTS?',
        answer:
          'Yes, English-taught programs require no HSK to start, and many Chinese universities accept an English Medium of Instruction letter from your Indian CBSE/ICSE/university registrar instead of IELTS or TOEFL.',
      },
      {
        question: 'Is NEET mandatory for Indian students studying MBBS in China?',
        answer:
          'Yes, under India’s National Medical Commission (NMC) rules, Indian students must pass NEET prior to enrolling abroad and complete a 54-month English-medium degree plus 12-month internship at the same university to sit for licensing exams in India.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Explore full CSC tuition, dorm & monthly stipend packages.',
      },
      {
        title: 'English-Taught Universities in China',
        path: '/english-taught-universities-china',
        description: 'Compare Computer Science, Engineering, MBA & MBBS majors.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'Complete Indian visa & e-JW202 checklist.',
      },
    ],
  },

  '/study-in-china-from-pakistan': {
    slug: '/study-in-china-from-pakistan',
    breadcrumbName: 'Study in China from Pakistan',
    badge: 'Pakistan Admissions Desk · CSC, HEC & Provincial Scholarships',
    title: 'Study in China from Pakistan 2027 Guide | Nihao.edu',
    description:
      'Study in China from Pakistan with CSC scholarships, halal campus dining, PMDC-listed medical schools & engineering degrees. Free consultation on WhatsApp.',
    h1: 'Study in China from Pakistan 2027: Scholarships & Admissions',
    heroSummary:
      'China is the #1 international study destination for students from Pakistan thanks to deep academic ties, generous CSC and provincial scholarships, dedicated halal campus canteens, and strong CPEC-linked career demand. Nihao.edu helps Pakistani applicants secure funded Bachelor’s, Master’s, PhD, MBBS, and Chinese language placements.',
    heroHighlights: [
      'CSC, Provincial & University Scholarships (Up to 100%)',
      'Halal Dining Halls & Prayer Rooms on Campus',
      'English-Taught Engineering, AI, MBBS & Research',
    ],
    whatsappTopic: 'Study in China from Pakistan (CSC, MBBS & Degree Admissions 2027)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'Pakistani international students studying in China on CSC scholarships',
    keyFactsTitle: 'Pakistan to China Study Overview (Costs & Scholarships)',
    keyFactsLead:
      'Pakistani students benefit from strong scholarship acceptance rates and affordable tuition across China. Use this benchmark table to plan tuition, HEC/IBCC documentation, and monthly expenses.',
    keyFacts: [
      { label: 'CSC Full Funding Rate', value: '2,500 – 3,500 RMB/mo', note: 'Tuition + Dorm + Monthly Stipend covered' },
      { label: 'Self-Funded Language / UG', value: '5,000 – 22,000 RMB/yr', note: 'Lower than private universities in Pakistan/UK' },
      { label: 'Halal Food & Dorms', value: 'Available on All Partner Campuses', note: 'Dedicated Qingzhen halal dining halls' },
      { label: 'Medical Regulatory Alignment', value: 'PMDC Listed Universities', note: 'Verify English-medium status before applying' },
      { label: 'Document Attestation', value: 'IBCC / HEC + MOFA + Embassy', note: 'Ensure clean certified copies for X1 visa' },
      { label: 'Upcoming Intakes', value: 'March & September 2027', note: 'Spring language & Fall full degree seats' },
    ],
    sections: [
      {
        id: 'pakistan-scholarships',
        heading: 'Which Scholarships Can Pakistani Students Win in China?',
        directAnswer:
          'Pakistani students qualify for CSC Type A (via HEC Pakistan), CSC Type B (direct university nomination), Provincial Government Scholarships, and Belt & Road University Scholarships. Combining strong FSc/Bachelor grades with early supervisor acceptance letters maximizes full-funding offers.',
        paragraphs: [
          'Master’s and PhD applicants from Pakistan enjoy especially high CSC Type B success in Computer Science, Artificial Intelligence, Civil Engineering, Renewable Energy, Agriculture, and Material Sciences.',
          'Undergraduate and 1-year Chinese language students can also access 25% to 100% first-year tuition waivers in Hangzhou, Guangzhou, and Lanzhou through Nihao.edu partner quotas.',
        ],
      },
      {
        id: 'pakistan-majors-halal',
        heading: 'How Supportive Is Campus Life for Pakistani Students?',
        directAnswer:
          'Every major partner university in Hangzhou, Beijing, Shanghai, Guangzhou, and Harbin operates dedicated Muslim halal (Qingzhen) dining windows, campus student societies, and affordable on-campus dormitories. Pakistani students regularly form one of the most active international communities on campus.',
        paragraphs: [
          'Canteen halal meals typically cost 12 to 22 RMB ($1.70–$3 USD), keeping total monthly food and local transit spending around $220–$350 USD in cities like Hangzhou.',
          'For MBBS candidates, Nihao.edu assists families in selecting recognized English-taught medical faculties aligned with PMDC requirements and hospital clinical rotations.',
        ],
      },
      {
        id: 'pakistan-documents',
        heading: 'What Attestations & Documents Do Pakistani Applicants Need?',
        directAnswer:
          'Pakistani students should prepare Matric and FSc certificates (IBCC attested), Bachelor/Master degrees (HEC attested where applicable), a valid Police Character Certificate, a stamped medical examination report, and two academic recommendation letters. Valid passport validity of 18+ months is essential before JW201/JW202 submission.',
        paragraphs: [
          'For English-taught courses, an official English Proficiency Certificate from your previous college or university is accepted by many Chinese partner universities, saving extra IELTS test fees.',
          'Our advisors review every scanned page in advance so your file passes university preliminary screening on the first review cycle.',
        ],
      },
      {
        id: 'pakistan-visa-arrival',
        heading: 'How Does the X1 Visa & Arrival Process Work from Pakistan?',
        directAnswer:
          'After receiving your Admission Notice and digital e-JW201 or e-JW202 visa form, apply for your X1 student visa through the Gerry’s / Chinese Embassy visa centers in Islamabad, Lahore, or Karachi. Upon landing in Hangzhou, Nihao.edu meets you at the airport and guides dorm check-in and 30-day Residence Permit registration.',
        paragraphs: [
          'Direct flights and one-stop routes via Urumqi, Beijing, or Guangzhou connect Islamabad, Lahore, and Karachi easily with Hangzhou and Shanghai.',
          'Within 48 hours of landing, we ensure your Chinese mobile SIM, campus card, Alipay/WeChat digital wallet, and medical check verification are complete.',
        ],
      },
    ],
    faqHeading: 'Study in China from Pakistan — 6 Key Questions',
    faqLead:
      'Answers to the six most frequent admissions, scholarship, halal living, and X1 visa questions from Pakistani students.',
    faqs: [
      {
        question: 'How do I apply for the CSC scholarship from Pakistan?',
        answer:
          'Apply via HEC Pakistan (CSC Type A) or directly on the Campus China portal with a Chinese university Agency Number (CSC Type B) between January and April using attested FSc/HEC transcripts, Study Plan, two recommendation letters, and medical form.',
      },
      {
        question: 'How much does it cost to study in China from Pakistan?',
        answer:
          'CSC and full scholarships cover 100% of tuition and dorms plus 2,500–3,500 RMB/month stipend. Self-funded Chinese language programs start around 5,000–7,000 RMB/semester, and degree programs average 16,000–28,000 RMB/year.',
      },
      {
        question: 'Which universities teach in English for Pakistani students?',
        answer:
          'Top English-taught universities include Zhejiang University, Zhejiang University of Technology, Harbin Institute of Technology, Fudan University, Shanghai Jiao Tong University, and China Jiliang University.',
      },
      {
        question: 'How do I get an X1 student visa in Pakistan?',
        answer:
          'Submit your original passport, University Admission Notice, digital e-JW201/JW202 form, physical exam report, and police clearance through the Chinese Visa Center in Islamabad, Lahore, or Karachi.',
      },
      {
        question: 'Can I study in China without HSK from Pakistan?',
        answer:
          'Yes, English-taught degree programs require no HSK score, and complete beginners can join a 1-semester or 1-year Mandarin language course in Hangzhou or Guangzhou before starting a Chinese-taught degree.',
      },
      {
        question: 'Is halal food easily available on Chinese university campuses?',
        answer:
          'Yes, practically every partner university has a dedicated Qingzhen (halal) cafeteria kitchen on campus alongside Muslim prayer spaces and nearby halal grocery options.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Full breakdown of Type A (HEC) & Type B university quotas.',
      },
      {
        title: 'Hangzhou Chinese Language Program',
        path: '/chinese-language-program-hangzhou',
        description: 'March 2027 scholarships & halal-friendly Hangzhou campuses.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'JW201/JW202 checklist & 30-day Residence Permit rules.',
      },
    ],
  },

  '/study-in-china-from-bangladesh': {
    slug: '/study-in-china-from-bangladesh',
    breadcrumbName: 'Study in China from Bangladesh',
    badge: 'Bangladesh Admissions Desk · Scholarships & Budget Programs',
    title: 'Study in China from Bangladesh 2027 Guide | Nihao.edu',
    description:
      'Complete 2027 guide for Bangladeshi students: CSC & provincial scholarships, affordable tuition from 5,000 RMB/sem, English degrees, and X1 visa filing.',
    h1: 'Study in China from Bangladesh 2027: Costs & Scholarships',
    heroSummary:
      'Students from Dhaka, Chattogram, Sylhet, and across Bangladesh are choosing China for high-value Computer Science, Civil Engineering, Business, Pharmacy, MBBS, and Mandarin language programs. With scholarships covering up to 100% of tuition and flight times under five hours, China delivers unmatched ROI for Bangladeshi families.',
    heroHighlights: [
      'Direct Flights from Dhaka to China (< 5 Hours)',
      'Tuition Starting from 5,000 RMB/sem (With Aid)',
      'CSC, Provincial & University Presidential Grants',
    ],
    whatsappTopic: 'Study in China from Bangladesh (2027 Scholarships & Admissions)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'Bangladeshi students preparing for Chinese university admission with Nihao.edu',
    keyFactsTitle: 'Bangladesh to China Admissions & Budget Snapshot',
    keyFactsLead:
      'Bangladeshi students enjoy fast flight connections, transparent tuition pricing, and generous first-year tuition waivers across Hangzhou and Guangzhou. Compare typical costs and intakes below.',
    keyFacts: [
      { label: 'Language Program Tuition', value: '5,000 – 10,000 RMB / Sem', note: 'Up to 100% first-year waiver options' },
      { label: 'Bachelor’s Degree Tuition', value: '15,000 – 26,000 RMB / yr', note: 'Provincial scholarships reduce cost sharply' },
      { label: 'CSC Monthly Stipend', value: '2,500 – 3,500 RMB / mo', note: 'Free dorm + medical insurance included' },
      { label: 'Monthly Living Budget', value: '1,600 – 2,500 RMB / mo', note: 'Includes campus halal canteen meals' },
      { label: 'Qualification Required', value: 'HSC / A-Levels / Bachelor', note: 'English Medium certificate often accepted' },
      { label: 'Dhaka Visa Filing', value: 'Chinese Visa Center Dhaka', note: 'With e-JW201/JW202 & Admission Letter' },
    ],
    sections: [
      {
        id: 'bangladesh-roi',
        heading: 'Why Are Bangladeshi Students Choosing China Over Western Countries?',
        directAnswer:
          'China offers globally ranked STEM, Business, and Medical degrees at one-fourth the cost of Australia, Canada, or the UK, with much higher scholarship availability and faster visa processing. Proximity to Dhaka keeps airfare affordable for family visits during semester breaks.',
        paragraphs: [
          'For Bangladeshi students with strong SSC and HSC results (or Bachelor’s graduates seeking Master’s/PhD funding), Chinese provincial and presidential scholarships cover 50% to 100% of tuition even outside the main CSC quota.',
          'Halal dining halls on campuses across Zhejiang, Guangdong, Jiangsu, and Beijing make daily life comfortable and budget-predictable.',
        ],
      },
      {
        id: 'bangladesh-programs',
        heading: 'Which Degree & Language Tracks Fit Bangladeshi Applicants Best?',
        directAnswer:
          'English-taught Computer Science, Software Engineering, AI, Civil Engineering, International Trade, and Chinese language diploma tracks are the top choices for Bangladeshi students. Many begin with a 1-year March or September Chinese language scholarship before entering a funded 4-year Bachelor’s degree.',
        paragraphs: [
          'Our 7 Non-Degree Chinese Language programs in Hangzhou, Guangzhou, Bengbu, and Lanzhou accept applicants directly with HSC/diploma completion and minimal application fees starting at 200 RMB.',
          'Students already holding a Bangladeshi Bachelor’s degree in Engineering, Science, or Business can target CSC Type B and Zhejiang Provincial Master’s tracks taught 100% in English.',
        ],
      },
      {
        id: 'bangladesh-docs-visa',
        heading: 'How Do Bangladeshi Students Prepare Documents & X1 Visas?',
        directAnswer:
          'Prepare your valid passport, notarized SSC and HSC (or Bachelor’s) certificates and transcripts, a Police Clearance Certificate, and a hospital-stamped Foreigner Physical Examination Form. Once admitted, bring your Admission Notice and digital e-JW201/JW202 form to the Chinese Visa Application Service Center in Dhaka.',
        paragraphs: [
          'Using a recent English proficiency letter from an English-medium institution or an IELTS 5.5–6.0 score opens doors to dozens of English-taught programs.',
          'Nihao.edu reviews all Bangladeshi documents line-by-line before university submission to eliminate translation errors or missing notary stamps.',
        ],
      },
      {
        id: 'bangladesh-arrival',
        heading: 'What Arrival Support Does Nihao.edu Provide?',
        directAnswer:
          'Our Hangzhou headquarters team greets incoming Bangladeshi students upon arrival, arranges campus dormitory check-in, completes local police registration, and assists with converting the X1 visa into a Residence Permit within 30 days. We also set up Alipay, WeChat Pay, and local banking in your first 48 hours.',
        paragraphs: [
          'Being physically based inside Xiasha Higher Education Zone means Bangladeshi students and parents have a trusted local point of contact throughout the entire degree.',
          'Message our advisors directly on WhatsApp to receive a free shortlist matching your GPA and family budget.',
        ],
      },
    ],
    faqHeading: 'Study in China from Bangladesh — 6 Essential FAQs',
    faqLead:
      'Clear answers for Bangladeshi students and families planning 2027 university or Chinese language applications.',
    faqs: [
      {
        question: 'How do I apply for the CSC scholarship from Bangladesh?',
        answer:
          'Apply through Bangladesh’s Ministry of Education (Type A) or directly to Chinese universities via the CSC portal (Type B) between January and April using attested SSC/HSC or Bachelor transcripts, Study Plan, two reference letters, and medical form.',
      },
      {
        question: 'How much does it cost to study in China for a Bangladeshi student?',
        answer:
          'Self-funded Chinese language courses start from 5,000–7,000 RMB per semester (less with scholarships), while Bachelor’s degrees average 16,000–26,000 RMB/year plus ~1,800 RMB/month for dorm meals and daily expenses.',
      },
      {
        question: 'Which universities teach in English for Bangladeshi students?',
        answer:
          'Zhejiang University, Zhejiang University of Technology, China Jiliang University, Fudan University, Shanghai Jiao Tong University, and Harbin Institute of Technology offer full English-taught degrees.',
      },
      {
        question: 'How do I get an X1 student visa in Dhaka, Bangladesh?',
        answer:
          'Submit your passport, University Admission Notice, digital e-JW201/JW202 form, Foreigner Physical Examination Form, and Police Clearance Certificate at the Chinese Visa Application Service Center in Dhaka.',
      },
      {
        question: 'Can I study in China without HSK or IELTS from Bangladesh?',
        answer:
          'Yes, English-taught majors require no HSK, and many partner universities accept an English Medium of Instruction certificate from your school or college in Bangladesh.',
      },
      {
        question: 'Are bank statements required for self-funded Bangladeshi students?',
        answer:
          'Yes, self-funded applicants typically show a parent or sponsor bank solvency statement covering at least one year of tuition and living costs (roughly $4,000–$6,000 USD equivalent), whereas full scholarship winners do not.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Full-funding Type A & B rules and stipends.',
      },
      {
        title: 'Hangzhou Chinese Language Program',
        path: '/chinese-language-program-hangzhou',
        description: 'Budget-friendly March 2027 scholarship seats.',
      },
      {
        title: 'Apply / Contact Nihao.edu',
        path: '/contact',
        description: 'Filter Chinese universities within your annual RMB budget.',
      },
    ],
  },

  '/study-in-china-from-nepal': {
    slug: '/study-in-china-from-nepal',
    breadcrumbName: 'Study in China from Nepal',
    badge: 'Nepal Admissions Desk · Engineering, MBBS & Language Intakes',
    title: 'Study in China from Nepal 2027 Guide | Nihao.edu',
    description:
      'Apply to study in China from Nepal for 2027. Explore MBBS, engineering, Chinese language seats, scholarships, and step-by-step X1 visa document help.',
    h1: 'Study in China from Nepal 2027: Universities & Visas',
    heroSummary:
      'Nepali students from Kathmandu, Pokhara, Biratnagar, and across Nepal increasingly choose China for affordable English-taught MBBS, Civil & Computer Engineering, Business, and Chinese language scholarships. Directly neighboring China, Nepal offers fast travel, cultural familiarity, and high scholarship match rates through Nihao.edu.',
    heroHighlights: [
      'MBBS, Civil Engineering, CS & Mandarin Programs',
      'CSC, Provincial & Language Tuition Waivers',
      'Step-by-Step Kathmandu X1 Visa & NMC Guidance',
    ],
    whatsappTopic: 'Study in China from Nepal (2027 Admissions & Scholarships)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'Nepali international students studying Engineering and Medicine in China',
    keyFactsTitle: 'Nepal to China 2027 Study Costs & Pathways',
    keyFactsLead:
      'Nepali students can choose between tuition-waived Chinese language courses, self-funded English-medium degrees, and full CSC scholarships. Compare core costs and criteria below.',
    keyFacts: [
      { label: 'Language Tuition', value: '5,000 – 10,000 RMB / Sem', note: 'Up to 100% tuition scholarship in Hangzhou' },
      { label: 'Bachelor’s Degree Cost', value: '16,000 – 28,000 RMB / yr', note: 'Engineering, Business, IT & Nursing' },
      { label: 'MBBS Eligibility (Nepal)', value: 'MEC Entrance Compliance', note: 'Follow Nepal Medical Council NOC & MEC rules' },
      { label: 'CSC Full Scholarship', value: '2,500 – 3,500 RMB / mo', note: 'Tuition, dormitory & stipend included' },
      { label: 'Living Costs in Hangzhou', value: '1,600 – 2,500 RMB / mo', note: 'Dorm + campus dining + transit' },
      { label: 'Visa Submission', value: 'Chinese Embassy Kathmandu', note: 'With Admission Notice & e-JW201/JW202' },
    ],
    sections: [
      {
        id: 'nepal-why-china',
        heading: 'Why Is China a Smart Choice for Nepali Students in 2027?',
        directAnswer:
          'China delivers world-class STEM and medical education next door to Nepal at 60–75% lower total cost than Australia, Europe, or the United States. Strong bilateral scholarship ties create consistent opportunities for Nepali students in both degree and Mandarin language programs.',
        paragraphs: [
          'Direct air links between Kathmandu and major Chinese hubs such as Chengdu, Kunming, Guangzhou, and Shanghai keep family travel quick and affordable.',
          'Nepali graduates fluent in English and Mandarin gain huge hiring advantages across hydropower engineering, cross-border infrastructure, technology, tourism, and healthcare.',
        ],
      },
      {
        id: 'nepal-scholarships-majors',
        heading: 'Which Programs & Scholarships Suit Nepali Applicants?',
        directAnswer:
          'Nepali applicants excel in Civil Engineering, Hydropower, Computer Science, AI, International Trade, MBBS (with valid MEC eligibility), and 1-year Chinese language courses. First-year tuition waivers in Hangzhou and Guangzhou offer an easy entry point for students aiming at 1+4 pathways.',
        paragraphs: [
          'For Master’s and PhD candidates from Tribhuvan University, Kathmandu University, or Pokhara University, CSC Type B university scholarships fund full tuition, housing, and monthly stipends.',
          'Undergraduate +2 graduates with strong Class 12 marks qualify directly for Zhejiang and university-level partial tuition scholarships.',
        ],
      },
      {
        id: 'nepal-noc-docs',
        heading: 'What Documents & NOC Steps Do Nepali Students Need?',
        directAnswer:
          'Nepali students need SEE and +2 transcripts and character certificates (or Bachelor’s degree), a valid passport, Police Clearance Report, Foreigner Physical Examination Form, and Nepal Ministry of Education No Objection Certificate (NOC) before travel and currency exchange. Our advisors double-check every document prior to portal submission.',
        paragraphs: [
          'For MBBS applicants, verifying Nepal Medical Education Commission (MEC) eligibility and securing NOC approval early ensures smooth recognition upon returning to practice in Nepal.',
          'Self-funded applicants prepare a clean sponsor bank balance statement aligned with university admission office guidelines.',
        ],
      },
      {
        id: 'nepal-arrival',
        heading: 'How Does Nihao.edu Support Nepali Students After Admission?',
        directAnswer:
          'From airport reception in Hangzhou to 30-day Residence Permit registration, dorm room move-in, SIM activation, and Alipay setup, Nihao.edu manages every arrival task on the ground. Nepali students join an active international community with 24/7 WhatsApp support from our HQ team.',
        paragraphs: [
          'Parents in Nepal can reach our Hangzhou advisory desk directly whenever questions arise about tuition payment receipts, dorm safety, or academic registration.',
          'Click Free Consultation on WhatsApp to receive matched university options based on your +2 or Bachelor’s percentage.',
        ],
      },
    ],
    faqHeading: 'Study in China from Nepal — 6 Common Questions',
    faqLead:
      'Direct answers on CSC scholarships, costs, MEC/MBBS rules, NOC, and X1 visas for students applying from Nepal.',
    faqs: [
      {
        question: 'How do I apply for the CSC scholarship from Nepal?',
        answer:
          'Nepali students apply either via Nepal’s Ministry of Education / Embassy channel (Type A) or directly to partner Chinese universities (Type B) between January and April with notarized +2/Bachelor transcripts, Study Plan, two recommendation letters, and medical form.',
      },
      {
        question: 'How much does it cost to study in China from Nepal?',
        answer:
          'Non-degree Chinese language tuition starts around 5,000–7,000 RMB/semester, Bachelor’s tuition averages 16,000–28,000 RMB/year, and living expenses in Hangzhou run roughly 1,600–2,500 RMB/month, with scholarships reducing or eliminating tuition.',
      },
      {
        question: 'Which universities in China teach in English for Nepali students?',
        answer:
          'Zhejiang University, Zhejiang University of Technology, China Jiliang University, Harbin Institute of Technology, and Shanghai Jiao Tong University offer accredited English-taught degrees in Engineering, CS, Business, and Science.',
      },
      {
        question: 'How do I get an X1 student visa in Kathmandu, Nepal?',
        answer:
          'Present your passport, University Admission Letter, digital e-JW201/JW202 form, stamped Physical Examination Record, and Police Clearance at the Chinese Visa Application Center / Embassy in Kathmandu.',
      },
      {
        question: 'Can I study in China without HSK from Nepal?',
        answer:
          'Yes, English-taught degree courses do not require HSK, and complete beginners can start with a 1-year Chinese language program in Hangzhou before progressing into Chinese-taught majors.',
      },
      {
        question: 'Do Nepali students need an NOC from the Ministry of Education?',
        answer:
          'Yes, Nepali students going abroad for higher study obtain a No Objection Certificate (NOC) from Nepal’s Ministry of Education using their University Admission Letter for banking remittance and immigration clearance.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Full-funding scholarships & monthly stipends for Nepali students.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'Detailed guide to e-JW202, medical forms & Residence Permits.',
      },
      {
        title: 'Hangzhou Chinese Language Program',
        path: '/chinese-language-program-hangzhou',
        description: 'Spring & Fall 2027 Mandarin language seats with scholarships.',
      },
    ],
  },

  '/study-in-china-from-africa': {
    slug: '/study-in-china-from-africa',
    breadcrumbName: 'Study in China from Africa',
    badge: 'Africa Admissions Desk · 54 Countries Supported',
    title: 'Study in China from Africa 2027 Guide | Nihao.edu',
    description:
      'University admissions & CSC scholarships for students from Nigeria, Kenya, Ghana, South Africa, Egypt & across Africa. Airport pickup in Hangzhou included.',
    h1: 'Study in China from Africa 2027: Scholarships & Admissions',
    heroSummary:
      'Over 80,000 international students from Nigeria, Kenya, Ghana, South Africa, Egypt, Ethiopia, Morocco, Tanzania, and across Africa choose China for top-ranked engineering, medicine, business, and technology degrees. Nihao.edu delivers verified admissions, CSC and Belt & Road scholarship guidance, and full airport-to-dorm arrival care in Hangzhou.',
    heroHighlights: [
      'Supporting Nigeria, Kenya, Ghana, South Africa, Egypt & All Africa',
      'CSC, FOCAC & University Scholarship Matching',
      'Airport Pickup & 48-Hour Digital Onboarding in China',
    ],
    whatsappTopic: 'Study in China from Africa (2027 University & Scholarship Admissions)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'African international students studying Engineering and Medicine in China',
    keyFactsTitle: 'Africa to China Admissions & Scholarship Snapshot (2027)',
    keyFactsLead:
      'African students benefit from dedicated China-Africa education quotas, affordable campus dormitories, and full arrival support. Review key numbers across degree and language programs.',
    keyFacts: [
      { label: 'Countries Served', value: 'All 54 African Nations', note: 'Nigeria, Kenya, Ghana, SA, Egypt, Ethiopia & more' },
      { label: 'CSC / FOCAC Scholarships', value: '100% Tuition + Dorm + Stipend', note: '2,500 – 3,500 RMB monthly allowance' },
      { label: 'Language Tuition (China)', value: '5,000 – 10,000 RMB / Sem', note: 'Up to 100% first-year waiver options' },
      { label: 'On-Campus Dormitories', value: '3,900 – 9,000 RMB / yr', note: 'Guaranteed campus rooms on partner tracks' },
      { label: 'Teaching Languages', value: 'English or Chinese (HSK)', note: 'WAEC / KCSE / A-Level / Baccalaureate accepted' },
      { label: 'On-Ground Support', value: 'Hangzhou HQ 48h Arrival Care', note: 'Airport pickup, SIM, Alipay & Residence Permit' },
    ],
    sections: [
      {
        id: 'africa-opportunities',
        heading: 'Why Is China the Top Study Destination for African Students?',
        directAnswer:
          'China combines globally ranked Engineering, Computer Science, MBBS, Civil Infrastructure, and International Trade degrees with far higher scholarship funding and lower tuition than European or North American universities. China-Africa trade and infrastructure partnerships also give Mandarin-literate African graduates huge career mobility.',
        paragraphs: [
          'Students holding WAEC/NECO (Nigeria/Ghana), KCSE (Kenya), Matric (South Africa), Thanawiya Amma (Egypt), or French Baccalaureate credentials are widely recognized across Chinese partner admissions offices.',
          'Unlike unverified middlemen, Nihao.edu operates directly inside Hangzhou’s Xiasha Higher Education Zone with real university partnerships, transparent fee schedules, and documented admission letters.',
        ],
      },
      {
        id: 'africa-scholarships',
        heading: 'Which Scholarships Are Open to African Students in 2027?',
        directAnswer:
          'African applicants can apply for CSC Type A scholarships (through local Chinese Embassies), CSC Type B university scholarships, MOFCOM / Belt & Road awards, Provincial Government Scholarships, and university tuition waivers. Early applications between November and March carry the highest scholarship approval rates.',
        paragraphs: [
          'Self-funded African students can also slash first-year expenses through our 7 Non-Degree Chinese Language programs—where Hangzhou (NH-U1041) offers up to 100% first-year tuition waivers and Guangzhou (NH-U1863) reduces semester tuition to ~3,000 RMB after scholarship.',
          'Once on campus with strong first-year grades, many African students qualify for upper-year provincial or presidential merit scholarships.',
        ],
      },
      {
        id: 'africa-documents-visa',
        heading: 'What Documents & X1 Visa Steps Are Required Across Africa?',
        directAnswer:
          'Applicants need a valid passport, notarized high school or university transcripts and certificates, a non-criminal police clearance certificate, a stamped Foreigner Physical Examination Form, and English or HSK proof. After receiving your Admission Notice and digital e-JW201/JW202 form, submit your X1 visa file at the Chinese Embassy or Visa Center in your country.',
        paragraphs: [
          'Applicants from English-speaking African countries (such as Nigeria, Kenya, Ghana, Uganda, Zimbabwe, and South Africa) generally do not need IELTS if their secondary or university instruction was in English—an official Medium of Instruction letter suffices.',
          'French-, Arabic-, and Portuguese-speaking African students can apply either to English-taught majors (with English proficiency proof) or start with a 1-year Chinese language course in Hangzhou.',
        ],
      },
      {
        id: 'africa-campus-arrival',
        heading: 'How Does Nihao.edu Support African Students After Landing?',
        directAnswer:
          'Upon landing in China, Nihao.edu greets incoming African students at the airport, escorts them to verified university dormitories, completes police registration, and guides the mandatory 30-day Residence Permit process. We also set up Chinese SIM cards, bank accounts, Alipay, WeChat Pay, and Ping An insurance.',
        paragraphs: [
          'Having an international alumni-led team in Hangzhou ensures African students never feel stranded navigating banking, medical re-verification, or campus registration in their first week.',
          'Reach out on WhatsApp today for a free profile check tailored to your country, exam board, and target major.',
        ],
      },
    ],
    faqHeading: 'Study in China from Africa — 6 Essential Questions',
    faqLead:
      'Answers to the most common questions asked by prospective students from Nigeria, Kenya, Ghana, South Africa, Egypt, and across Africa.',
    faqs: [
      {
        question: 'How do I apply for the CSC scholarship from Africa?',
        answer:
          'Apply through the Chinese Embassy in your country (Type A) or directly to Chinese partner universities on the Campus China portal (Type B) between January and April using notarized transcripts, diploma, Study Plan, two reference letters, police clearance, and medical form.',
      },
      {
        question: 'How much does it cost to study in China for an African student?',
        answer:
          'Language courses start from 5,000–7,000 RMB/semester and Bachelor’s degrees average 16,000–28,000 RMB/year (~$2,200–$3,900 USD), with dorms around $550–$1,250 USD/year and scholarships reducing tuition by 25% to 100%.',
      },
      {
        question: 'Which universities teach in English for African students?',
        answer:
          'Zhejiang University, Zhejiang University of Technology, China Jiliang University, Hangzhou Normal University, Fudan University, and Harbin Institute of Technology offer full English-taught degrees across Engineering, CS, Business, and Medicine.',
      },
      {
        question: 'How do I get an X1 student visa in Nigeria, Kenya, Ghana, or South Africa?',
        answer:
          'Submit your passport, Admission Letter, digital e-JW201/JW202 form, stamped medical exam, and police clearance at your local Chinese Embassy or Visa Application Service Center, then convert the X1 visa into a Residence Permit within 30 days of landing in China.',
      },
      {
        question: 'Can I study in China without HSK or IELTS?',
        answer:
          'Yes, English-taught degrees require no HSK, and students from Nigeria, Kenya, Ghana, South Africa, and English-medium schools typically qualify with an English Medium of Instruction letter rather than IELTS.',
      },
      {
        question: 'Are WAEC, KCSE, Matric, and Baccalaureate accepted in China?',
        answer:
          'Yes, Chinese universities accept WAEC/NECO (Nigeria and Ghana), KCSE (Kenya), NSC Matric (South Africa), Thanawiya Amma (Egypt), and French/IB diplomas when officially notarized and translated if needed.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Type A Embassy & Type B University full scholarships.',
      },
      {
        title: 'Hangzhou Chinese Language Program',
        path: '/chinese-language-program-hangzhou',
        description: 'Affordable Mandarin programs with up to 100% first-year waiver.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'Step-by-step e-JW202 & 30-day Residence Permit rules.',
      },
    ],
  },

  '/study-in-china-from-usa': {
    slug: '/study-in-china-from-usa',
    breadcrumbName: 'Study in China from USA',
    badge: 'USA & North America Desk · Degrees, Mandarin & Exchange',
    title: 'Study in China from USA 2027 Guide | Nihao.edu',
    description:
      'Guide for US & North American students to study in China. Mandarin immersion in Hangzhou, English-taught degrees, scholarships, and X1/X2 student visas.',
    h1: 'Study in China from USA 2027: Programs, Costs & Visas',
    heroSummary:
      'Students from the United States and Canada choose China to graduate debt-free with C9/Double First-Class degrees, accelerate Mandarin fluency in Hangzhou or Shanghai, and gain first-hand experience in Asia’s largest innovation economy. Nihao.edu simplifies US/Canadian applications, scholarships, X1/X2 visas, and digital cashless onboarding.',
    heroHighlights: [
      'Tuition 70–85% Lower Than US Private & Out-of-State Colleges',
      '1-Semester & 1-Year Mandarin Immersion in Hangzhou',
      'English-Taught Tech, AI, Global Business & Policy Degrees',
    ],
    whatsappTopic: 'Study in China from USA / Canada (2027 Programs & Visas)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'American and Canadian university students studying in Hangzhou and Shanghai, China',
    keyFactsTitle: 'USA & Canada to China 2027 Cost & Visa Overview',
    keyFactsLead:
      'Studying in China lets North American students save tens of thousands of dollars per year while accessing top research labs and full Mandarin immersion. Compare typical fees and visa tracks below.',
    keyFacts: [
      { label: 'Mandarin Semester (China)', value: '~$700 – $1,400 USD / Sem', note: '5,000 – 10,000 RMB; scholarships up to 100%' },
      { label: 'Full English Degree Tuition', value: '~$2,800 – $6,500 USD / yr', note: 'C9 & top Chinese universities vs $40k+ in US' },
      { label: 'On-Campus Single / Twin Dorm', value: '~$550 – $2,500 USD / yr', note: 'Private single rooms available on Hangzhou tracks' },
      { label: 'Monthly Living Budget', value: '$400 – $700 USD / mo', note: 'Hangzhou is ~35% cheaper than Shanghai/Beijing' },
      { label: 'Short-Term Stay (<180d)', value: 'X2 Student Visa', note: 'Ideal for 1-semester exchange or summer immersion' },
      { label: 'Long-Term Stay (>180d)', value: 'X1 Student Visa', note: 'Converted to Residence Permit within 30 days' },
    ],
    sections: [
      {
        id: 'usa-value',
        heading: 'Why Do US & Canadian Students Study in China?',
        directAnswer:
          'Chinese universities offer globally ranked Computer Science, AI, Business, Architecture, and Mandarin programs at $2,800 to $6,500 USD per year—allowing American and Canadian students to graduate debt-free with sought-after Asia-Pacific fluency. Students also benefit from vibrant international campuses in Hangzhou, Shanghai, and Beijing.',
        paragraphs: [
          'For gap-year high school graduates or college transfer students, a 1-semester or 1-year non-degree Mandarin immersion program in Hangzhou builds practical HSK 3–5 fluency and cross-cultural insight that stands out immediately on US tech, finance, and consulting resumes.',
          'Degree seekers can target Tsinghua, Peking, Fudan, Shanghai Jiao Tong, and Zhejiang University in English while taking credit-bearing electives in Chinese language and regional economics.',
        ],
      },
      {
        id: 'usa-mandarin-hangzhou',
        heading: 'How Do 1-Semester & 1-Year Hangzhou Mandarin Programs Work?',
        directAnswer:
          'Non-degree Chinese language programs admit US citizens aged 18–55 (depending on university track) for 16–20 hours of weekly small-group Mandarin classes starting every March and September. Tuition starts at 7,000 RMB (~$980 USD) per semester with private single rooms available and up to 100% tuition-waiver scholarships.',
        paragraphs: [
          'Programs like NH-U1041 and NH-HZ03 in Hangzhou pair structured Elementary-to-Advanced HSK classes with weekend access to UNESCO West Lake, high-speed bullet trains to Shanghai (45 minutes), and Nihao.edu’s cultural immersion network.',
          'Our advisors handle housing confirmation and onboarding so US students never struggle with China’s cashless Alipay, WeChat Pay, VPN-free campus Wi-Fi setup, or local SIM registration.',
        ],
      },
      {
        id: 'usa-visa-process',
        heading: 'How Do US Citizens Obtain an X1 or X2 Chinese Student Visa?',
        directAnswer:
          'After admission, your Chinese university issues an official Admission Notice and digital e-JW202/JW201 form, which you submit with your US passport and visa application to the Chinese Embassy or designated Consulate in the United States. Programs under 180 days use an X2 visa, while 1-year or multi-year programs use an X1 visa.',
        paragraphs: [
          'Because US regional consulates operate jurisdictional divisions across Washington D.C., New York, Chicago, San Francisco, and Los Angeles, preparing clean printed e-JW202 forms and passport photos avoids shipping delays.',
          'For X1 holders, Nihao.edu guides your post-arrival physical exam verification and 30-day Residence Permit application in Hangzhou so your legal stay remains spotless.',
        ],
      },
      {
        id: 'usa-support',
        heading: 'How Nihao.edu Bridges North America & Hangzhou HQ',
        directAnswer:
          'Nihao.edu gives US and Canadian families direct, bilingual human support inside Hangzhou—eliminating time-zone guesswork, language barriers with Chinese registrars, and first-week arrival stress. From university shortlisting to linking your US Visa/Mastercard inside Alipay, we guide every step.',
        paragraphs: [
          'Book a free WhatsApp consultation or 1-on-1 video call with our Hangzhou advisory team to compare US-friendly single dormitories, tuition waivers, and March or September 2027 deadlines.',
        ],
      },
    ],
    faqHeading: 'Study in China from USA — 6 Key Questions',
    faqLead:
      'Direct answers for American and Canadian students exploring degrees, Mandarin courses, costs, and visas in China.',
    faqs: [
      {
        question: 'How do I apply for a CSC or Chinese university scholarship from the USA?',
        answer:
          'US citizens can apply for CSC Type B scholarships directly through Chinese university portals (January–April) or apply for non-degree tuition waivers in Hangzhou using your passport, transcripts, recommendation letters, study plan, and medical form.',
      },
      {
        question: 'How much does it cost to study in China for a US student?',
        answer:
          'Non-degree Mandarin tuition runs ~$980–$1,400 USD per semester, full English-taught degrees average ~$2,800–$6,500 USD per year, and total monthly living expenses average $400–$700 USD.',
      },
      {
        question: 'Which universities in China teach in English?',
        answer:
          'Tsinghua University, Peking University, Fudan University, Shanghai Jiao Tong University, Zhejiang University, and Zhejiang University of Technology offer accredited English-taught Bachelor’s, Master’s, and PhD programs.',
      },
      {
        question: 'How do I get an X1 or X2 student visa in the USA?',
        answer:
          'Apply at the Chinese Embassy or Consulate covering your US state with your passport, University Admission Notice, and digital e-JW202 form; stays up to 180 days use X2, while stays over 180 days require X1 and Residence Permit conversion within 30 days of landing.',
      },
      {
        question: 'Can I study in China without HSK or speaking Mandarin?',
        answer:
          'Yes, English-taught degree programs and all beginner non-degree Chinese language programs require zero prior Mandarin or HSK score.',
      },
      {
        question: 'Can US students use Alipay, WeChat Pay, and foreign bank cards in China?',
        answer:
          'Yes, both Alipay and WeChat Pay support linking international US Visa and Mastercard debit/credit cards directly, and Nihao.edu also helps long-term X1 students open a local Chinese bank account in Hangzhou.',
      },
    ],
    relatedLinks: [
      {
        title: 'Hangzhou Chinese Language Program',
        path: '/chinese-language-program-hangzhou',
        description: '1-semester & 1-year Mandarin immersion with single dorm options.',
      },
      {
        title: 'English-Taught Universities in China',
        path: '/english-taught-universities-china',
        description: 'Top QS-ranked Chinese universities teaching in English.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'Full breakdown of X1, X2 & e-JW202 embassy filing.',
      },
    ],
  },

  '/english-taught-universities-china': {
    slug: '/english-taught-universities-china',
    breadcrumbName: 'English-Taught Universities',
    badge: 'No HSK Required · Bachelor, Master, PhD & MBBS',
    title: 'English-Taught Universities in China 2027 | Nihao.edu',
    description:
      'Browse top English-taught universities in China for Computer Science, AI, Engineering, Business & MBBS. No HSK required to start. Free WhatsApp matching.',
    h1: 'English-Taught Universities in China 2027',
    heroSummary:
      'Hundreds of accredited Chinese universities—including top QS World Top 100 institutions—deliver Bachelor’s, Master’s, PhD, and MBBS degrees 100% in English. You do not need an HSK score to begin studying, and Nihao.edu matches you directly with leading campuses in Hangzhou, Shanghai, Beijing, Guangzhou, and Harbin.',
    heroHighlights: [
      'Zero Mandarin / HSK Needed at Application',
      'QS Top 100 Universities: Zhejiang, Tsinghua, Peking, Fudan & SJTU',
      'AI, Computer Science, Engineering, MBA & MBBS Tracks',
    ],
    whatsappTopic: 'English-Taught Universities in China (2027 Degree Matching)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'Campus of top English-taught university in China welcoming international students',
    keyFactsTitle: 'Leading English-Taught Partner Universities in China',
    keyFactsLead:
      'China’s C9 and Double First-Class universities offer internationally recognized English-medium degrees with substantial scholarship options. Compare our top partner institutions below.',
    keyFacts: [
      { label: 'Zhejiang University (Hangzhou)', value: 'QS Top 50 Global', note: 'Engineering, AI, MBBS, Business & Research' },
      { label: 'Tsinghua & Peking Univ (Beijing)', value: 'QS Top 20 Global', note: 'Global Affairs, CS, Economics & STEM Master’s/PhD' },
      { label: 'Fudan & SJTU (Shanghai)', value: 'C9 Elite League', note: 'Finance, Computer Science, Biotech & Medicine' },
      { label: 'Zhejiang Univ of Tech (Hangzhou)', value: 'Strong Scholarship Quotas', note: 'Civil, Mechanical, CS & Chemical Engineering' },
      { label: 'China Jiliang University (Hangzhou)', value: 'Nihao Alumni Flagship', note: 'Metrology, Computer Science, Trade & Automation' },
      { label: 'Harbin Institute of Technology', value: 'C9 Aerospace & Engineering', note: 'Strong CSC Type B research scholarships' },
    ],
    sections: [
      {
        id: 'english-popular-degrees',
        heading: 'Which Degrees Can You Study 100% in English in China?',
        directAnswer:
          'International students can study Computer Science, Artificial Intelligence, Civil and Mechanical Engineering, International Business, MBA, Architecture, and Clinical Medicine (MBBS) entirely in English at recognized Chinese universities. While lectures and exams run in English, most universities also include beginner Chinese classes to help with daily life.',
        paragraphs: [
          'English-taught Master’s and PhD tracks are particularly extensive across C9 and provincial universities, pairing students with international research teams publishing in English-language SCI and IEEE journals.',
          'At the Bachelor’s level, tuition for English-taught programs typically ranges from 16,000 to 32,000 RMB/year ($2,200–$4,400 USD), with Zhejiang and university scholarships cutting fees significantly.',
        ],
      },
      {
        id: 'english-proof-no-hsk',
        heading: 'What Language Proof Is Required Without HSK?',
        directAnswer:
          'Instead of HSK, English-taught programs require either an IELTS (typically 5.5–6.5), TOEFL (75–90), Duolingo English Test, or an official Medium of Instruction letter proving prior schooling in English. Native speakers from the US, UK, Canada, and Australia are automatically exempt from English testing.',
        paragraphs: [
          'For applicants from India, Pakistan, Nigeria, Kenya, Ghana, and Bangladesh who studied in English-medium high schools or colleges, Nihao.edu helps confirm which partner universities waive IELTS with an official school certificate.',
          'To graduate from a 4-year English-taught Bachelor’s program, universities normally expect only basic HSK 3 or HSK 4 conversational Chinese—which you easily earn through built-in campus classes.',
        ],
      },
      {
        id: 'english-hangzhou-shanghai',
        heading: 'Should You Choose Hangzhou, Shanghai, or Beijing?',
        directAnswer:
          'Beijing and Shanghai host China’s highest-ranked global financial and policy campuses, while Hangzhou delivers C9-level academics at 30–40% lower housing and living costs. Choosing Hangzhou also puts you steps away from Nihao.edu’s local advisory office.',
        paragraphs: [
          'Hangzhou’s Xiasha Higher Education Zone houses more than a dozen universities side-by-side, creating a walkable, safe student ecosystem connected by clean metro lines.',
          'With Shanghai only 45 minutes away by high-speed bullet train, students in Hangzhou access international internships and tech career fairs without paying megacity rent.',
        ],
      },
      {
        id: 'english-scholarships',
        heading: 'Can English-Taught Degrees Receive CSC & Provincial Scholarships?',
        directAnswer:
          'Yes—CSC Type A, CSC Type B, Zhejiang Government, Shanghai Municipal, and University Presidential scholarships all fund English-taught Bachelor’s, Master’s, and PhD students. Submitting complete files by February–March places you ahead of strict university quotas.',
        paragraphs: [
          'Message our Hangzhou advisors on WhatsApp with your transcript average, passport nationality, and target major to get a tailored shortlist of English-taught programs open for 2027.',
        ],
      },
    ],
    faqHeading: 'English-Taught Universities in China — 6 FAQs',
    faqLead:
      'Essential answers on English-medium admissions, degree recognition, scholarships, and visas in China.',
    faqs: [
      {
        question: 'Which universities teach in English in China?',
        answer:
          'Zhejiang University, Tsinghua University, Peking University, Fudan University, Shanghai Jiao Tong University, Zhejiang University of Technology, China Jiliang University, and Harbin Institute of Technology offer full English-taught degrees.',
      },
      {
        question: 'Can I study in China without HSK on an English-taught program?',
        answer:
          'Yes, zero HSK score is needed to apply or enroll in English-taught Bachelor’s, Master’s, PhD, and MBBS programs; beginner Mandarin courses are included during campus study.',
      },
      {
        question: 'How do I apply for the CSC scholarship for an English-taught degree?',
        answer:
          'Select your English-taught program’s university Agency Number under CSC Type B (or apply via Embassy Type A) between January and April and attach your IELTS/English Medium proof, transcripts, study plan, and medical exam.',
      },
      {
        question: 'How much does it cost to study in English in China?',
        answer:
          'Tuition ranges from 16,000 to 35,000 RMB/year ($2,200–$4,900 USD) depending on city and major, with dorms from 4,000–12,000 RMB/year and CSC/provincial scholarships reducing costs by 25%–100%.',
      },
      {
        question: 'Are English-taught Chinese degrees recognized worldwide?',
        answer:
          'Yes, accredited Chinese public universities are listed with UNESCO, WHED, and bilateral degree-recognition treaties across the US, UK, Europe, South Asia, and Africa.',
      },
      {
        question: 'How do I get an X1 visa for an English-taught degree?',
        answer:
          'Once admitted, submit your official English-program Admission Notice, digital e-JW201/JW202 form, passport, and physical exam report at your nearest Chinese Embassy or Visa Center.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Learn how to fund an English-taught Master’s or PhD 100%.',
      },
      {
        title: 'Explore All 12 Partner Universities',
        path: '/resources',
        description: 'Browse campus resources, enrollment criteria & scholarship tracks.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'Step-by-step JW202 & Residence Permit checklist.',
      },
    ],
  },

  '/x1-student-visa-china': {
    slug: '/x1-student-visa-china',
    breadcrumbName: 'X1 Student Visa China',
    badge: '2027 Immigration Compliance · X1, X2 & e-JW202',
    title: 'X1 Student Visa China 2027 Guide & Rules | Nihao.edu',
    description:
      'Step-by-step X1 & X2 China student visa guide: e-JW201/JW202 forms, physical exam, non-criminal record, embassy interview, and 30-day Residence Permit.',
    h1: 'X1 Student Visa China 2027: Requirements & 30-Day Permit',
    heroSummary:
      'Every international student planning to study in China for more than 180 days enters on an X1 Student Visa, while shorter 1-semester stays under 180 days use an X2 Visa. Nihao.edu guides applicants through digital e-JW201/JW202 clearance, Foreigner Physical Examination stamps, embassy interviews, and mandatory 30-day Residence Permit conversion in China.',
    heroHighlights: [
      'X1 (>180 Days) vs. X2 (≤180 Days) Clearly Explained',
      'Digital e-JW201 / e-JW202 Form Verification',
      'On-Ground 30-Day Residence Permit Support in Hangzhou',
    ],
    whatsappTopic: 'China X1 / X2 Student Visa & e-JW202 Guidance (2027)',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'Nihao.edu team guiding international students with China X1 student visas and arrivals',
    keyFactsTitle: 'X1 vs. X2 Student Visa & Compliance Rules (2027)',
    keyFactsLead:
      'Understanding the exact difference between X1 and X2 student visas prevents overstay fines and delays at airport immigration. Keep these core immigration deadlines in mind.',
    keyFacts: [
      { label: 'X1 Visa Duration', value: 'Study > 180 Days', note: 'Required for 1-year language & all degree programs' },
      { label: 'X2 Visa Duration', value: 'Study ≤ 180 Days', note: 'Used for 1-semester language or short exchange' },
      { label: 'JW201 Form', value: 'Full Government Scholarship', note: 'Issued digitally (e-JW201) for CSC winners' },
      { label: 'JW202 Form', value: 'University / Self-Funded', note: 'Issued digitally (e-JW202) after admission deposit' },
      { label: '30-Day Conversion Rule', value: 'Mandatory for X1 Visa', note: 'Convert to Residence Permit within 30 days of entry' },
      { label: 'Medical Validity', value: 'Valid Within 6 Months', note: 'Official Foreigner Physical Exam form + blood reports' },
    ],
    sections: [
      {
        id: 'visa-x1-vs-x2',
        heading: 'What Is the Difference Between China’s X1 and X2 Student Visas?',
        directAnswer:
          'China issues the X1 visa for study programs lasting longer than 180 days—such as 1-year Mandarin courses, Bachelor’s, Master’s, and PhD degrees—and the X2 visa for short programs up to 180 days. Critically, X1 visa holders must convert their entry stamp into a multi-entry Residence Permit within 30 days of landing in China.',
        paragraphs: [
          'An X1 visa printed in your passport is normally valid for single entry for 30 days after arrival; once converted into a Residence Permit at the local Exit & Entry Bureau, you can travel freely in and out of China throughout the academic year.',
          'X2 visas allow the exact number of days stated on the visa sticker (usually 90–180 days) and do not require Residence Permit conversion, though X2 holders should verify whether single or multiple entries apply before booking vacation travel.',
        ],
      },
      {
        id: 'visa-required-docs',
        heading: 'Which Documents Are Needed for the Embassy X1 Visa Appointment?',
        directAnswer:
          'Your Chinese Embassy or Visa Application Service Center requires an original passport with 18+ months validity, printed Admission Notice, digital e-JW201 or e-JW202 form, stamped Foreigner Physical Examination Form, and completed COVA online visa form. Some consulates also check your Non-Criminal Record Certificate and sponsor bank statement.',
        paragraphs: [
          'Always inspect your Admission Notice and e-JW202 PDF carefully for exact passport number spelling, full middle names, and date of birth—even a one-letter typo must be corrected by the university before your visa appointment.',
          'For the Foreigner Physical Examination Form, bring the original chest X-ray film, ECG, HIV/Syphilis blood lab slips, and physician hospital seal to both your visa submission and Chinese airport/medical verification.',
        ],
      },
      {
        id: 'visa-30-days',
        heading: 'What Happens in Your First 30 Days After Landing in China?',
        directAnswer:
          'Within 24 hours of arrival, every international student must register their temporary residence address with local police (handled automatically by on-campus dorms), then complete China Customs/Entry-Exit medical verification and apply for a Residence Permit within 30 days. Missing the 30-day window leads to daily immigration fines.',
        paragraphs: [
          'At Nihao.edu in Hangzhou, our on-ground team walks incoming students directly through hospital physical re-verification, university international office stamps, and Exit & Entry Bureau Residence Permit biometrics.',
          'Once your Residence Permit sticker is placed inside your passport (usually within 7–10 working days), you hold legal long-term resident status valid for 1 year at a time and renewable through your university.',
        ],
      },
      {
        id: 'visa-pitfalls',
        heading: 'What Common X1 Student Visa Mistakes Should You Avoid?',
        directAnswer:
          'The top visa delays stem from passports expiring under 18 months, incomplete hospital stamps on medical exams, missing parental financial letters, or entering China on a tourist (L) visa instead of waiting for your JW202 form. Converting an L tourist visa to an X1 residence status inside China is generally not permitted.',
        paragraphs: [
          'Never book non-refundable flight tickets until your e-JW201/JW202 has been issued and your X1 visa sticker is stamped back in your passport.',
          'Message our WhatsApp desk anytime for a free pre-appointment audit of your passport, medical sheet, and e-JW202 before visiting the embassy.',
        ],
      },
    ],
    faqHeading: 'X1 Student Visa China — 6 Essential Questions',
    faqLead:
      'Verified answers covering X1/X2 visas, e-JW202 forms, medical checks, work rules, and arrival compliance in China.',
    faqs: [
      {
        question: 'How do I get an X1 visa to study in China?',
        answer:
          'Receive your official Admission Notice and digital e-JW201/JW202 form from your Chinese university, complete the online COVA visa form, attach your stamped Foreigner Physical Examination Form, and apply at your local Chinese Embassy or Visa Center.',
      },
      {
        question: 'How do I apply for the CSC scholarship and get a JW201 form?',
        answer:
          'When you win a Chinese Government Scholarship (CSC) between January and June, the China Scholarship Council automatically issues a digital e-JW201 form alongside your university Admission Notice for X1 visa filing.',
      },
      {
        question: 'How much does it cost to get a Chinese student visa and study in China?',
        answer:
          'Embassy X1 visa fees vary by nationality (~$40–$185 USD), while university tuition ranges from 5,000–10,000 RMB/semester for Mandarin courses and 16,000–35,000 RMB/year for English-taught degrees.',
      },
      {
        question: 'Which universities teach in English and provide JW202 visa sponsorship?',
        answer:
          'All accredited partner universities—including Zhejiang University, Zhejiang University of Technology, China Jiliang University, Fudan, Peking, Tsinghua, and SJTU—issue official JW202/JW201 sponsorship for admitted degree students.',
      },
      {
        question: 'Can I study in China without HSK and still receive an X1 visa?',
        answer:
          'Yes, both English-taught degree admissions and 1-year beginner Chinese language programs qualify fully for an X1 student visa with zero prior HSK certificate required.',
      },
      {
        question: 'Can international students work part-time on an X1 student visa?',
        answer:
          'Direct unauthorized employment is strictly prohibited on an X1 visa; however, registered students may apply for official off-campus internship endorsement from both their university and the Exit & Entry Bureau once eligible.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'CSC winners receive e-JW201 full scholarship visa sponsorship.',
      },
      {
        title: 'Study in China FAQ 2027',
        path: '/faq',
        description: 'All admissions, cost, scholarship & campus life answers.',
      },
      {
        title: 'Book Free Visa & Document Review',
        path: '/contact',
        description: 'Upload or describe your profile for free advisor matching.',
      },
    ],
  },

  '/faq': {
    slug: '/faq',
    breadcrumbName: 'FAQ',
    badge: 'Official Answers · Admissions, CSC Aid, English Degrees & X1 Visas',
    title: 'Study in China FAQ 2027: Visas & CSC Aid | Nihao.edu',
    description:
      'Answers to top Study in China questions: CSC scholarships, tuition & living costs, English-taught degrees without HSK, X1/X2 visas & timelines.',
    h1: 'Study in China FAQ 2027: Admissions, Scholarships & Visas',
    heroSummary:
      'Everything international students and parents from over 100 countries ask before applying to Chinese universities—organized clearly for quick reading and direct WhatsApp advising. Explore tuition budgets, CSC scholarships, English-taught degree rules, HSK exemptions, and X1 student visa steps.',
    heroHighlights: [
      'Direct Answers on CSC Type A & Type B Scholarships',
      'Full 2027 Tuition, Dorm & Living Cost Breakdown',
      'Verified X1/X2 Visa & 30-Day Residence Permit Rules',
    ],
    whatsappTopic: 'General Study in China 2027 Questions & Eligibility Check',
    heroImage: '/about_hero.jpg',
    heroImageAlt: 'Nihao.edu advisory team answering international student questions in Hangzhou',
    keyFactsTitle: 'Quick Reference Cheat Sheet for Studying in China (2027)',
    keyFactsLead:
      'Review core facts at a glance before diving into detailed answers on funding, language requirements, and immigration compliance.',
    keyFacts: [
      { label: 'Self-Funded Language Cost', value: '5,000 – 10,000 RMB / Sem', note: 'Up to 100% first-year waiver in Hangzhou' },
      { label: 'Self-Funded Degree Tuition', value: '16,000 – 35,000 RMB / yr', note: 'Lower in Hangzhou/Bengbu vs Beijing/Shanghai' },
      { label: 'Living Expenses (Hangzhou)', value: '$250 – $450 USD / mo', note: 'On-campus dorm ~3,900–9,000 RMB/year' },
      { label: 'CSC Monthly Stipend', value: '2,500 / 3,000 / 3,500 RMB', note: 'Bachelor’s / Master’s / PhD monthly support' },
      { label: 'Main Intake Dates', value: 'March (Spring) & Sept (Fall)', note: 'Language programs also have monthly rolling seats' },
      { label: 'Required Visa', value: 'X1 (>180d) or X2 (≤180d)', note: 'Backed by e-JW201 or e-JW202 form' },
    ],
    sections: [
      {
        id: 'faq-admissions',
        heading: 'Who Can Apply to Study in China & What Documents Are Required?',
        directAnswer:
          'Non-Chinese citizens holding a valid foreign passport (typically aged 16–35 for degrees, or up to 45–55 for Chinese language courses) are eligible to apply across Chinese universities. Core documents include your passport, highest diploma and transcripts, language proof, study plan, stamped physical exam, and non-criminal record.',
        paragraphs: [
          'Final-year high school or undergraduate students who have not yet received their physical diploma can submit an official Expected Graduation Certificate from their school to secure conditional pre-admission.',
          'All non-English/non-Chinese documents must include a certified translation prior to portal upload.',
        ],
      },
      {
        id: 'faq-scholarships-cost',
        heading: 'How Much Does It Really Cost to Study in China?',
        directAnswer:
          'Even without a scholarship, studying in China typically costs $3,000 to $6,500 USD per year covering both university tuition and on-campus dormitory housing. With CSC, Provincial Government, or Hangzhou language tuition waivers, students pay zero or minimal tuition and live comfortably on $250–$450 USD per month.',
        paragraphs: [
          'University cafeterias across Hangzhou, Guangzhou, and Shanghai serve subsidized meals between $1.50 and $3.50 USD, including certified halal and vegetarian selections.',
          'Application fees at partner universities range from 200 to 600 RMB, and mandatory international medical insurance is roughly 500 RMB per semester or 800 RMB per year.',
        ],
      },
      {
        id: 'faq-english-hsk',
        heading: 'Can You Study in China Entirely in English Without HSK?',
        directAnswer:
          'Yes, hundreds of accredited Bachelor’s, Master’s, PhD, and MBBS programs across top C9 and Double First-Class Chinese universities are taught 100% in English with zero HSK needed to start. Alternatively, beginner non-degree Chinese language courses train you to HSK 3–5 in one year.',
        paragraphs: [
          'Students from English-medium high schools or universities can often substitute an official Medium of Instruction letter instead of paying for a separate IELTS exam.',
        ],
      },
      {
        id: 'faq-nihao-support',
        heading: 'Why Apply With Nihao.edu Instead of Guessing Portals Alone?',
        directAnswer:
          'Nihao.edu operates directly inside Hangzhou’s Xiasha Higher Education Zone, reviewing every compliance file before submission and coordinating directly with university admission offices across China. Once you land, our team handles airport pickup, dorm check-in, Residence Permit conversion, SIM cards, and Alipay/bank onboarding.',
        paragraphs: [
          'Students in over 100 countries trust our verified timelines, transparent fee tables, and 24/7 WhatsApp support from initial shortlist through university graduation.',
        ],
      },
    ],
    faqHeading: 'Top 6 Questions About Studying in China',
    faqLead:
      'Every essential question answered clearly in one place—bookmark or share this page with parents and advisors.',
    faqs: [
      {
        question: 'How do I apply for the CSC scholarship?',
        answer:
          'Create an account on Campus China between January and April, choose Type A (Chinese Embassy) or Type B (direct University Agency Number), upload notarized diploma/transcripts, Study Plan, two recommendation letters, physical exam, and non-criminal record, and submit the corresponding university portal application.',
      },
      {
        question: 'How much does it cost to study in China?',
        answer:
          'Chinese language courses cost 5,000–10,000 RMB/semester (often with scholarships), Bachelor’s tuition averages 16,000–30,000 RMB/year, campus dorms cost 3,900–9,000 RMB/year, and living expenses average $300–$600 USD/month depending on city.',
      },
      {
        question: 'Which universities teach in English in China?',
        answer:
          'Zhejiang University, Tsinghua University, Peking University, Fudan University, Shanghai Jiao Tong University, Zhejiang University of Technology, China Jiliang University, and Harbin Institute of Technology all offer accredited English-taught degrees.',
      },
      {
        question: 'How do I get an X1 visa to study in China?',
        answer:
          'Present your passport, University Admission Notice, digital e-JW201/JW202 form, stamped Foreigner Physical Examination Form, and online COVA application at your local Chinese Embassy or Visa Center, then convert the X1 visa to a Residence Permit within 30 days of landing.',
      },
      {
        question: 'Can I study in China without HSK?',
        answer:
          'Yes, English-taught degree programs require no HSK score at admission, and non-degree Chinese language courses accept absolute beginners with zero prior Mandarin knowledge.',
      },
      {
        question: 'When are the main university deadlines in China for 2027?',
        answer:
          'March 2027 Spring language seats close between December 2026 and January 2027, CSC and scholarship-priority degree portals close between February and April 2027, and most self-funded September 2027 portals close between May and June 2027.',
      },
    ],
    relatedLinks: [
      {
        title: 'CSC Scholarships China 2027',
        path: '/study-in-china-scholarships-csc',
        description: 'Detailed guide to full funding, Type A/B & stipends.',
      },
      {
        title: 'Hangzhou Chinese Language Program',
        path: '/chinese-language-program-hangzhou',
        description: 'Explore all 7 open non-degree Mandarin programs.',
      },
      {
        title: 'X1 Student Visa China Guide',
        path: '/x1-student-visa-china',
        description: 'Complete X1/X2 visa & 30-day Residence Permit guide.',
      },
    ],
  },
};

export const COUNTRY_AND_TOPIC_NAV_LINKS: { label: string; path: string }[] = [
  { label: 'CSC Scholarships', path: '/study-in-china-scholarships-csc' },
  { label: 'Hangzhou Language', path: '/chinese-language-program-hangzhou' },
  { label: 'English Universities', path: '/english-taught-universities-china' },
  { label: 'X1 Student Visa', path: '/x1-student-visa-china' },
  { label: 'Study from India', path: '/study-in-china-from-india' },
  { label: 'Study from Pakistan', path: '/study-in-china-from-pakistan' },
  { label: 'Study from Bangladesh', path: '/study-in-china-from-bangladesh' },
  { label: 'Study from Nepal', path: '/study-in-china-from-nepal' },
  { label: 'Study from Africa', path: '/study-in-china-from-africa' },
  { label: 'Study from USA', path: '/study-in-china-from-usa' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact / Apply', path: '/contact' },
];
