export interface TrackItem {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  focusArea: 'Business & Strategy' | 'Technology & AI' | 'Sustainability & Governance' | 'Wellness & Society';
  subThemes: string[];
  coordinators: string[];
}

export interface CommitteeMember {
  name: string;
  role: string;
  designation?: string;
  category: 'Patrons & Leadership' | 'Conference Coordinators' | 'Core Committee' | 'Track Coordinators' | 'Organizing Committee';
}

export interface ImportantDateItem {
  label: string;
  date: string;
  description: string;
  highlight?: boolean;
}

export interface GallerySlide {
  id: string;
  image: string;
  alt: string;
  category: string;
  title: string;
  caption: string;
  isCampusPhoto?: boolean;
}

export interface ContactCoordinator {
  name: string;
  phone: string;
  href: string;
}

export const CONFERENCE_INFO = {
  institution: 'B.K. BIRLA COLLEGE, KALYAN',
  institutionFull: 'B. K. Birla College of Arts, Science and Commerce (Empowered Autonomous Status), Kalyan',
  affiliation: 'Affiliated to University of Mumbai',
  accreditation: "Reaccredited (4th Cycle) by NAAC with 'A++' Grade (CGPA 3.51)",
  society: "Conducted by Kalyan Citizens' Education Society",
  departments: 'Department of Management Studies & Department of CS & IT',
  association: 'In Association with Internal Quality Assurance Cell',
  title: 'R-Con 2027',
  edition: '11th International Research Conference',
  theme: 'Resilience in the Age of Disruption',
  dateDisplay: 'Saturday, 27 February 2027',
  dateOrdinal: 'Saturday, 27th February 2027',
  targetIsoDate: '2027-02-27T09:00:00+05:30',
  venue: 'Seminar Hall, IT Building, B.K. Birla College, Kalyan',
  mode: 'Hybrid Mode',
  email: 'researchconference@bkbck.edu.in',
  brochurePdfUrl: '/assets/aistudio/R-Con__3rd_Dec_2026__975a1ff9.pdf',
};

export const HERO_CAMPUS_BACKDROPS = [
  {
    id: 'hero-gate',
    image: '/assets/campus-gate.jpg',
    alt: 'B.K. Birla College, Kalyan main entrance gate',
    label: 'B.K. Birla College Entrance, Kalyan',
  },
  {
    id: 'hero-garden',
    image: '/assets/campus-garden.jpg',
    alt: 'Lush green academic courtyard at B.K. Birla College campus',
    label: 'Green Campus Courtyard & Academic Block',
  },
  {
    id: 'hero-statue',
    image: '/assets/campus-statue.jpg',
    alt: 'Founder tribute bust of Pujya Shri B.K. Birla ji on campus',
    label: 'Founder Memorial Garden · Est. 1972',
  },
  {
    id: 'hero-seminar',
    image: '/src/assets/images/hero_conference_campus_1796581041854.jpg',
    alt: 'International academic research conference seminar auditorium',
    label: 'Seminar Hall · Hybrid Research Conference',
  },
];

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'campus-gate',
    image: '/assets/campus-gate.jpg',
    alt: 'Main entrance gate of B.K. Birla College, Kalyan surrounded by campus greenery',
    category: 'Host Institution',
    title: 'B.K. Birla College, Kalyan Campus',
    caption: 'Empowered Autonomous Institution affiliated to University of Mumbai, established in 1972.',
    isCampusPhoto: true,
  },
  {
    id: 'campus-garden',
    image: '/assets/campus-garden.jpg',
    alt: 'Lush green botanical corridor and academic building at B.K. Birla College, Kalyan',
    category: 'Campus Environment',
    title: 'Eco-Green Academic Campus',
    caption: 'Vibrant botanical walkways and vertical gardens surrounding the teaching and research blocks in Kalyan.',
    isCampusPhoto: true,
  },
  {
    id: 'campus-statue',
    image: '/assets/campus-statue.jpg',
    alt: 'Bust of Pujya Shri B.K. Birla ji in the landscaped campus garden',
    category: 'College Heritage',
    title: 'Founder Tribute Garden',
    caption: "Established by Kalyan Citizens' Education Society with the blessings of Pujya Shri B.K. Birla ji and Pujya Smt. Sarala ji Birla.",
    isCampusPhoto: true,
  },
  {
    id: 'auditorium',
    image: '/src/assets/images/hero_conference_campus_1796581041854.jpg',
    alt: 'International research conference keynote lecture in an academic seminar hall',
    category: 'Plenary & Tracks',
    title: 'Resilience in the Age of Disruption',
    caption: '11th International Research Conference convening scholars in Hybrid Mode at the Seminar Hall, IT Building.',
  },
  {
    id: 'keynote',
    image: '/src/assets/images/gallery_academic_keynote_1796581042015.jpg',
    alt: 'Academician presenting empirical research findings to faculty and scholars',
    category: 'Scholarly Exchange',
    title: 'Faculty, Scholars & Industry Dialogue',
    caption: 'Blind peer-reviewed research presentations with 10-minute talks and 5-minute panel Q&A sessions.',
  },
  {
    id: 'students',
    image: '/src/assets/images/gallery_student_presentation_1796581042476.jpg',
    alt: 'Undergraduate and postgraduate student teams collaborating on research presentations',
    category: 'Student Research',
    title: 'Undergraduate & Postgraduate Research',
    caption: 'Interdisciplinary student teams presenting original investigations guided by college faculty.',
  },
  {
    id: 'technology',
    image: '/src/assets/images/gallery_ai_technology_1796581042563.jpg',
    alt: 'University artificial intelligence and robotics research laboratory',
    category: 'Technology & AI',
    title: 'AI, Robotics & Digital Transformation',
    caption: 'Applied research across generative AI, cybersecurity, big data analytics, cloud systems, and robotics.',
  },
  {
    id: 'business',
    image: '/src/assets/images/gallery_business_innovation_1796581043781.jpg',
    alt: 'Management studies conference roundtable on strategy and governance',
    category: 'Management & Strategy',
    title: 'Strategic Leadership & Governance',
    caption: 'Exploring organisational resilience, risk oversight, FinTech, and emerging business models.',
  },
  {
    id: 'sustainability',
    image: '/src/assets/images/gallery_sustainability_green_1796581045591.jpg',
    alt: 'Sustainable green university campus courtyard with vertical greenery',
    category: 'Sustainability & ESG',
    title: 'Sustainability & Holistic Well-being',
    caption: 'Advancing circular economies, green finance, climate adaptation, and Indian Knowledge Systems.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    metric: '11th Edition',
    title: '11th International Conference',
    description: 'Continuing a flagship international scholarly forum hosted by B.K. Birla College, Kalyan.',
  },
  {
    metric: 'Hybrid',
    title: 'Hybrid Conference',
    description: 'Accessible for both on-campus presenters at IT Building Seminar Hall and international online delegates.',
  },
  {
    metric: '07 Tracks',
    title: '7 Research Tracks',
    description: 'Interdisciplinary tracks spanning management, AI & robotics, ESG, governance, IKS, humanities, and startups.',
  },
  {
    metric: 'ISSN / ISBN',
    title: 'International Research Platform',
    description: 'Blind peer-reviewed papers considered for publication in journals or proceedings with ISSN/ISBN.',
  },
];

export const COLLEGE_ACHIEVEMENTS: string[] = [
  "Reaccredited (4th Cycle) by NAAC with 'A++' Grade, CGPA 3.51 (2024)",
  'Empowered Autonomous Status (2023–2033)',
  'Best College Award, University of Mumbai (2009)',
  'College of Excellence (UGC, 2015–2020)',
  'ISO 9001:2015 Certified Institution',
  'Autonomous Status (10 Years)',
  'RUSA Financial Support for Quality Enhancement',
  'Mentor Institution under UGC-PARAMARSH (2019–20)',
  'Celebrated 50 Glorious Years in 2021–22',
];

export const CONFERENCE_TRACKS: TrackItem[] = [
  {
    id: 1,
    code: 'Track 1',
    title: 'Business Strategy, Leadership and Organizational Resilience',
    shortTitle: 'Business Strategy & Leadership',
    focusArea: 'Business & Strategy',
    subThemes: [
      'Strategic management in disruptive environments',
      'Supply chain resilience and operational risk',
      'AI-driven recruitment and talent analytics',
      'Future skills, reskilling and upskilling',
      'Digital marketing and consumer analytics',
      'Generative AI and Marketing automation',
      'Financial risk management and sustainability',
      'FinTech, digital payments and financial inclusion',
      'Investment behaviour and market volatility',
    ],
    coordinators: ['Dr. Pooja Oak', 'Ms. Navya Prem Darsh'],
  },
  {
    id: 2,
    code: 'Track 2',
    title: 'Artificial Intelligence, IT, Robotics and Digital Transformation',
    shortTitle: 'AI, IT, Robotics & Digital',
    focusArea: 'Technology & AI',
    subThemes: [
      'Generative AI and Large Language Models',
      'Big Data Analytics and Decision Support Systems',
      'Cybersecurity and threat intelligence',
      'Cloud computing and digital infrastructure',
      'IoT, blockchain and intelligent automation',
      'Robotics design, development and real-world applications',
    ],
    coordinators: ['Mr. Akash Kamble', 'Ms. Rohini Patil'],
  },
  {
    id: 3,
    code: 'Track 3',
    title: 'Sustainability, ESG and Responsible Business Innovation',
    shortTitle: 'Sustainability & ESG',
    focusArea: 'Sustainability & Governance',
    subThemes: [
      'ESG performance and sustainable strategy',
      'Green technology and circular economy',
      'Climate risk and business adaptation',
      'Green finance and sustainable investment',
      'Social entrepreneurship and inclusive innovation',
    ],
    coordinators: ['Dr. Sonal Tawde', 'Dr. Annika Gupta'],
  },
  {
    id: 4,
    code: 'Track 4',
    title: 'Governance, Ethics & Regulatory Framework',
    shortTitle: 'Governance & Ethics',
    focusArea: 'Sustainability & Governance',
    subThemes: [
      'Corporate governance and risk oversight',
      'Data protection and cybersecurity governance',
      'Responsible AI and algorithmic transparency',
      'Regulatory compliance in digital business',
      'Business ethics and stakeholder accountability',
    ],
    coordinators: ['Dr. Madhu Shukrey', 'Ms. Vandana Maurya'],
  },
  {
    id: 5,
    code: 'Track 5',
    title: 'Indian Knowledge Systems (IKS), Holistic Health & Wellness',
    shortTitle: 'IKS & Holistic Wellness',
    focusArea: 'Wellness & Society',
    subThemes: [
      'Traditional Knowledge and Indigenous Practices',
      'IKS for Sustainable Development and Contemporary Society',
      'Physical Health, Fitness and Lifestyle Management',
      'Mental Health and Psychological Well-being',
      'Yoga, Mindfulness and Holistic Wellness',
      'Healthcare Innovation and Emerging Technologies',
      'Community Health, Public Health and Sustainable Well-being',
    ],
    coordinators: ['Mr. Prakash Sansare', 'Dr. Sonali Patel'],
  },
  {
    id: 6,
    code: 'Track 6',
    title: 'Humanities, Society, Culture and Contemporary Perspectives',
    shortTitle: 'Humanities & Society',
    focusArea: 'Wellness & Society',
    subThemes: [
      'Language, Literature and Cultural Studies',
      'Society, Social Transformation and Contemporary Issues',
      'Education, Ethics and Human Values',
      'Media, Communication and Digital Humanities',
      'Psychology, Human Behaviour and Interdisciplinary Studies',
    ],
    coordinators: ['Ms. Priti Sawale', 'Ms. Hemangi Rane'],
  },
  {
    id: 7,
    code: 'Track 7',
    title: 'Entrepreneurship, Innovation and Emerging Business Models',
    shortTitle: 'Entrepreneurship & Innovation',
    focusArea: 'Business & Strategy',
    subThemes: [
      'AI-enabled entrepreneurship and digital start-ups',
      'Platform businesses and the sharing economy',
      'Technology-based business ideas and prototypes',
      'Social enterprises and purpose-driven models',
      'Design thinking and creative problem-solving',
    ],
    coordinators: ['Dr. Akansha Thakur', 'Ms. Kaksha Waghmare'],
  },
];

export const IMPORTANT_DATES: ImportantDateItem[] = [
  {
    label: 'Abstract Submission Deadline',
    date: '5th January 2026',
    description: 'Initial deadline for submitting research abstracts aligned with R-Con 2027 tracks (as published in brochure).',
  },
  {
    label: 'Acceptance Notification',
    date: '10th January 2027',
    description: 'Evaluation panel decisions communicated to primary authors prior to full manuscript preparation.',
  },
  {
    label: 'Full Paper Submission Deadline',
    date: '31st January 2027',
    description: 'Final deadline to upload original, unpublished full manuscripts (max 3,500 words) via Microsoft CMT.',
  },
  {
    label: 'Registration Deadline',
    date: '31st January 2027',
    description: 'All authors, including every co-author, must complete conference registration separately by this date.',
  },
  {
    label: 'Conference Date',
    date: 'Saturday, 27th February 2027',
    description: '11th International Research Conference hosted in Hybrid Mode at Seminar Hall, IT Building, B.K. Birla College, Kalyan.',
    highlight: true,
  },
];

export const REGISTRATION_FEES = [
  {
    id: 'indian-students',
    region: 'Indian',
    participantType: 'Undergraduate and Postgraduate Students',
    fee: '₹1,000/-',
    numericAmount: 1000,
    currency: 'INR',
    unit: 'Per Team (Max. 4 members allowed)',
    note: 'A faculty member from the respective college or institution may guide the student team.',
  },
  {
    id: 'indian-faculty',
    region: 'Indian',
    participantType: 'Faculty / Industry / Research Scholar',
    fee: '₹1,500/-',
    numericAmount: 1500,
    currency: 'INR',
    unit: 'Per Head',
    note: 'Each author and co-author must complete registration separately.',
  },
  {
    id: 'intl-students',
    region: 'International',
    participantType: 'International Undergraduate and Postgraduate Students',
    fee: '$15 US',
    numericAmount: 15,
    currency: 'USD',
    unit: 'Per Team (Max. 4 members allowed)',
    note: 'Includes Hybrid Mode online presentation eligibility.',
  },
  {
    id: 'intl-faculty',
    region: 'International',
    participantType: 'International Faculty / Industry / Research Scholar',
    fee: '$20 US',
    numericAmount: 20,
    currency: 'USD',
    unit: 'Per Head',
    note: 'Each author and co-author must complete registration separately.',
  },
];

export const BANK_DETAILS = {
  beneficiary: 'BKBCK (NEFT Details of B.K. Birla College, Kalyan)',
  bankName: 'Canara Bank A/C',
  accountType: 'Savings',
  accountNumber: '0209101047971',
  ifscCode: 'CNRB0000209',
  branch: 'Kalyan Main',
  confirmationNote:
    'Participants making NEFT payment should send a scan copy of the payment slip for confirmation at researchconference@bkbck.edu.in.',
};

export const PAPER_PREP_RULES = [
  {
    title: 'Originality and Length',
    detail:
      'Submit the complete research paper, including an abstract. The paper must be original, previously unpublished, and a maximum of 3,500 words.',
  },
  {
    title: 'Title Page Requirements',
    detail:
      'Include the paper title, names of all authors in the intended order, institutional affiliations, applicable faculty and student details, complete correspondence address, email address, and selected conference track.',
  },
  {
    title: 'Student Submissions',
    detail:
      'Undergraduate and postgraduate student teams may have up to four student members. A faculty member from the respective college or institution may guide the team.',
  },
  {
    title: 'Typography & Layout Formatting',
    detail:
      'Use Times New Roman, 14-point type for the title, 12-point type for the main text, 1.5 line spacing, and 1-inch margins on all sides.',
  },
  {
    title: 'Citations and References',
    detail: 'Follow American Psychological Association (APA) style for in-text citations and the reference list.',
  },
  {
    title: 'File Upload Specifications',
    detail: 'Follow the accepted file format and size limit displayed on the R-Con 2027 Microsoft CMT submission form.',
  },
];

export const CMT_STEPS = [
  {
    step: 1,
    title: 'Sign in to Microsoft CMT',
    detail: 'Open the official R-Con 2027 CMT link when announced. Sign in or create and verify a Microsoft CMT account.',
  },
  {
    step: 2,
    title: 'Start a Submission',
    detail: 'In the Author Console, click "+ Create new submission" and select the appropriate conference track if prompted.',
  },
  {
    step: 3,
    title: 'Enter Paper Details',
    detail: 'Enter the title and abstract exactly as they appear in your manuscript. Complete all required fields and subject area.',
  },
  {
    step: 4,
    title: 'Add All Co-Authors',
    detail:
      "Use each co-author's correct CMT email address, maintain exact manuscript author order, and verify the primary contact. New co-authors should register using the entered email.",
  },
  {
    step: 5,
    title: 'Upload Full Manuscript',
    detail: 'Verify that the final manuscript file is selected and that the correct filename appears in the upload area.',
  },
  {
    step: 6,
    title: 'Click Submit & Verify',
    detail:
      'Complete remaining prompts, verify in Submission Summary / Author Console that your paper and file are listed, and save your CMT Paper ID for correspondence.',
  },
];

export const PRESENTATION_PUBLICATION_RULES = [
  'All student papers will be evaluated by an esteemed panel; shortlisted papers will be invited for presentation.',
  'Submitted research papers undergo Blind Peer-Review, and reviewer suggestions must be adopted prior to final acceptance.',
  'Plagiarism check will be conducted by the college; only papers clearing the plagiarism screening will be shortlisted for publication.',
  'The decision of the conference committee shall be final and binding regarding publication of papers.',
  'Presentation format allows 10 minutes for paper presentation followed by 5 minutes of Q&A.',
  'Selected research papers will be considered for publication in journals or conference proceedings bearing an ISSN/ISBN number.',
  'Additional charges will apply to students for the provision of soft or hard copy proceedings/publications.',
  'Outstation participants are requested to make their own arrangements for accommodation and commutation.',
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  // Patrons & Leadership
  { name: 'O. R. Chitlange', role: 'Patron', designation: 'Chairman, GC-BKBCK', category: 'Patrons & Leadership' },
  { name: 'Subodh Dave', role: 'Patron', designation: 'Vice Chairman, GC-BKBCK', category: 'Patrons & Leadership' },
  { name: 'Dr. Naresh Chandra', role: 'Chairperson', designation: 'Director, Education', category: 'Patrons & Leadership' },
  { name: 'Dr. Avinash Patil', role: 'Convenor', designation: 'Principal', category: 'Patrons & Leadership' },
  { name: 'Ms. Esmita Gupta', role: 'Co-Convenor', designation: 'Sr. Vice-Principal', category: 'Patrons & Leadership' },
  { name: 'Dr. Vinod Narayane', role: 'Organising Secretary', designation: 'Head, Zoology', category: 'Patrons & Leadership' },
  { name: 'Dr. Anil Tiwari', role: 'Organising Secretary', designation: 'Head, DMS', category: 'Patrons & Leadership' },
  { name: 'Dr. Anand Dharmadhikari', role: 'Organising Secretary', designation: 'Co.E', category: 'Patrons & Leadership' },
  { name: 'Dr. Suraj Agarwala', role: 'Treasurer', designation: 'AVP', category: 'Patrons & Leadership' },

  // Conference Coordinators
  { name: 'Dr. Sadhana Kapote', role: 'Conference Coordinator', category: 'Conference Coordinators' },
  { name: 'Dr. Abhijeet Rawal', role: 'Conference Coordinator', category: 'Conference Coordinators' },
  { name: 'Dr. Revati Hundswadkar', role: 'Conference Coordinator', category: 'Conference Coordinators' },
  { name: 'Dr. Arnold Jathanna', role: 'Conference Coordinator', category: 'Conference Coordinators' },
  { name: 'Mr. Vinod Rajput', role: 'Conference Coordinator', category: 'Conference Coordinators' },
  { name: 'Ms. Pritam Kamble', role: 'Conference Coordinator', category: 'Conference Coordinators' },

  // Core Committee
  { name: 'Ms. Saroj Iyengar', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Dr. Priya Pandharpatte', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Mrs. Nishmita Rana', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Mr. Samarth Nebhani', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Ms. Komal Tiwari', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Mrs. Neha Goshte', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Ms. Mamta Yadav', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Mr. Ganesh Kumawat', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Ms. Soniya Lakhyani', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Mr. Kalpesh Gaikwad', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Ms. Deepmala Maity', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Ms. Kajal Jaisinghani', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Dr. Sampada Deshmukh', role: 'Core Committee Member', category: 'Core Committee' },
  { name: 'Ms. Shreya Tiwari', role: 'Core Committee Member', category: 'Core Committee' },

  // Track Coordinators
  { name: 'Dr. Pooja Oak', role: 'Track 1 Coordinator', designation: 'Business Strategy & Leadership', category: 'Track Coordinators' },
  { name: 'Ms. Navya Prem Darsh', role: 'Track 1 Coordinator', designation: 'Business Strategy & Leadership', category: 'Track Coordinators' },
  { name: 'Mr. Akash Kamble', role: 'Track 2 Coordinator', designation: 'AI, IT, Robotics & Digital Transformation', category: 'Track Coordinators' },
  { name: 'Ms. Rohini Patil', role: 'Track 2 Coordinator', designation: 'AI, IT, Robotics & Digital Transformation', category: 'Track Coordinators' },
  { name: 'Dr. Sonal Tawde', role: 'Track 3 Coordinator', designation: 'Sustainability, ESG & Innovation', category: 'Track Coordinators' },
  { name: 'Dr. Annika Gupta', role: 'Track 3 Coordinator', designation: 'Sustainability, ESG & Innovation', category: 'Track Coordinators' },
  { name: 'Dr. Madhu Shukrey', role: 'Track 4 Coordinator', designation: 'Governance, Ethics & Regulatory Framework', category: 'Track Coordinators' },
  { name: 'Ms. Vandana Maurya', role: 'Track 4 Coordinator', designation: 'Governance, Ethics & Regulatory Framework', category: 'Track Coordinators' },
  { name: 'Mr. Prakash Sansare', role: 'Track 5 Coordinator', designation: 'IKS, Holistic Health & Wellness', category: 'Track Coordinators' },
  { name: 'Dr. Sonali Patel', role: 'Track 5 Coordinator', designation: 'IKS, Holistic Health & Wellness', category: 'Track Coordinators' },
  { name: 'Ms. Priti Sawale', role: 'Track 6 Coordinator', designation: 'Humanities, Society & Culture', category: 'Track Coordinators' },
  { name: 'Ms. Hemangi Rane', role: 'Track 6 Coordinator', designation: 'Humanities, Society & Culture', category: 'Track Coordinators' },
  { name: 'Dr. Akansha Thakur', role: 'Track 7 Coordinator', designation: 'Entrepreneurship & Business Models', category: 'Track Coordinators' },
  { name: 'Ms. Kaksha Waghmare', role: 'Track 7 Coordinator', designation: 'Entrepreneurship & Business Models', category: 'Track Coordinators' },

  // Organizing Committee
  { name: 'Ms. Glodit Raphel', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Rutika Sutar', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Mr. Darshan Phule', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Vidhi Khatwa', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Dr. Ashwini Kulkarni', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Gauri Shirsat', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Prachi Adhiraj', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Mayuri Bhosale', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Aakarshita Pandey', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Zunaira Ansari', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Preeti Pareek', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Kiara Sangtani', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Vimmi Gajbhiye', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Priya Mohite', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Almeera Samari', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Sejal Sawratkar', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Saba Shaikh', role: 'Organizing Committee', category: 'Organizing Committee' },
  { name: 'Ms. Manasi Mali', role: 'Organizing Committee', category: 'Organizing Committee' },
];

export const CONTACT_COORDINATORS: ContactCoordinator[] = [
  { name: 'Dr. Sadhana Kapote', phone: '+91 9833050100', href: 'tel:+919833050100' },
  { name: 'Dr. Abhijeet Rawal', phone: '+91 8082790993', href: 'tel:+918082790993' },
  { name: 'Dr. Revati Hundswadkar', phone: '+91 9833013073', href: 'tel:+919833013073' },
  { name: 'Dr. Arnold Jathanna', phone: '+91 9833949546', href: 'tel:+919833949546' },
  { name: 'Mr. Vinod Rajput', phone: '+91 9321234666', href: 'tel:+919321234666' },
  { name: 'Ms. Pritam Kamble', phone: '+91 9769449049', href: 'tel:+919769449049' },
];
