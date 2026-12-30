export interface NavDropdownItem {
  label: string;
  description: string;
  to: string;
  tone?: 'green' | 'blue' | 'violet' | 'amber' | 'teal';
}

export interface NavGroup {
  id: string;
  label: string;
  to: string;
  highlightTitle: string;
  highlightDesc: string;
  items: NavDropdownItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'platform',
    label: 'Platform',
    to: '/platform',
    highlightTitle: 'CoCraf Authoring Studio',
    highlightDesc: 'Explore how modular authoring, AI, and versioning work together.',
    items: [
      {
        label: 'Platform Overview',
        description: 'End-to-end web-based authoring workspace',
        to: '/platform',
        tone: 'green',
      },
      {
        label: 'Course Authoring',
        description: 'Structured blocks for rapid lesson design',
        to: '/platform/authoring',
        tone: 'blue',
      },
      {
        label: 'AI-Powered Creation',
        description: 'Draft outlines, lessons, and checks faster',
        to: '/platform/ai-creation',
        tone: 'violet',
      },
      {
        label: 'Collaboration',
        description: 'Shared workspaces, reviews, and versions',
        to: '/platform/collaboration',
        tone: 'teal',
      },
      {
        label: 'Publishing',
        description: 'Export formats and responsive web sharing',
        to: '/platform/publishing',
        tone: 'amber',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    to: '/products',
    highlightTitle: 'Complete Creator Suite',
    highlightDesc: 'Every block, quiz, and template designed to work seamlessly.',
    items: [
      {
        label: 'Course Builder',
        description: 'Drag-and-drop modular course studio',
        to: '/products/course-builder',
        tone: 'green',
      },
      {
        label: 'Quiz Builder',
        description: 'Knowledge checks and scored assessments',
        to: '/products/quiz-builder',
        tone: 'blue',
      },
      {
        label: 'Interactive Content',
        description: 'Accordions, tabs, scenarios, and callouts',
        to: '/products/interactive-content',
        tone: 'teal',
      },
      {
        label: 'Templates',
        description: 'Ready-made layouts for workplace training',
        to: '/products/templates',
        tone: 'amber',
      },
      {
        label: 'AI Assistant',
        description: 'Guided writing and question suggestions',
        to: '/products/ai-assistant',
        tone: 'violet',
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    to: '/solutions',
    highlightTitle: 'Built for Real Teams',
    highlightDesc: 'See dedicated workflows tailored to your training goal.',
    items: [
      {
        label: 'Corporate Training',
        description: 'Standardize learning across departments',
        to: '/solutions/corporate-training',
        tone: 'blue',
      },
      {
        label: 'Education',
        description: 'Accessible digital lessons for learners',
        to: '/solutions/education',
        tone: 'violet',
      },
      {
        label: 'Employee Onboarding',
        description: 'Consistent first-30-day team programmes',
        to: '/solutions/employee-onboarding',
        tone: 'green',
      },
      {
        label: 'Compliance Training',
        description: 'Clear policies with auditable updates',
        to: '/solutions/compliance-training',
        tone: 'amber',
      },
      {
        label: 'Customer Education',
        description: 'Self-paced product guides and academies',
        to: '/solutions/customer-education',
        tone: 'teal',
      },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    to: '/community',
    highlightTitle: 'Learn With Peers',
    highlightDesc: 'Workflow stories, layout critiques, and creator notes.',
    items: [
      {
        label: 'Community Overview',
        description: 'Connect with instructional designers and teams',
        to: '/community',
        tone: 'green',
      },
      {
        label: 'User Stories',
        description: 'How teams structure learning programmes',
        to: '/community/stories',
        tone: 'blue',
      },
      {
        label: 'Learning Community',
        description: 'Workshops, templates, and peer feedback',
        to: '/community/discussions',
        tone: 'violet',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    to: '/resources',
    highlightTitle: 'Guides & Help',
    highlightDesc: 'Tutorials, specs, and design writing for faster launches.',
    items: [
      {
        label: 'Blog',
        description: 'Guides on instructional design and authoring',
        to: '/blog',
        tone: 'green',
      },
      {
        label: 'Help Centre',
        description: 'Quick answers for everyday authoring tasks',
        to: '/resources/help-centre',
        tone: 'blue',
      },
      {
        label: 'Tutorials',
        description: 'Step-by-step walkthroughs for new creators',
        to: '/resources/tutorials',
        tone: 'amber',
      },
      {
        label: 'Documentation',
        description: 'Export specs, standards, and workflows',
        to: '/resources/documentation',
        tone: 'teal',
      },
      {
        label: 'FAQs',
        description: 'Answers to common product questions',
        to: '/faq',
        tone: 'violet',
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing',
    to: '/pricing',
    highlightTitle: 'Plans & Estimates',
    highlightDesc: 'Start free or explore Professional starting at $599 / year.',
    items: [
      {
        label: 'Pricing Overview',
        description: 'Flexible plans for individuals and teams',
        to: '/pricing',
        tone: 'green',
      },
      {
        label: 'Compare Plans',
        description: 'Detailed breakdown of authoring capabilities',
        to: '/pricing/compare',
        tone: 'blue',
      },
    ],
  },
];

export interface CourseTemplate {
  id: string;
  title: string;
  category: string;
  lessons: number;
  duration: string;
  description: string;
  image: string;
  alt: string;
}

export const COURSE_TEMPLATES: CourseTemplate[] = [
  {
    id: 'employee-onboarding',
    title: 'Employee Onboarding',
    category: 'HR & People',
    lessons: 6,
    duration: '25 min',
    description:
      'Welcome new hires with structured team introductions, tool checklists, and first-week milestones.',
    image: '/src/assets/images/template_onboarding_1798614842972.jpg',
    alt: 'Two colleagues reviewing an employee onboarding guide at a bright oak desk',
  },
  {
    id: 'workplace-safety',
    title: 'Workplace Safety',
    category: 'Operations',
    lessons: 5,
    duration: '20 min',
    description:
      'Walk staff through equipment protocols, hazard identification, and emergency readiness procedures.',
    image: '/src/assets/images/template_safety_1798614844679.jpg',
    alt: 'Clean modern engineering workbench with safety helmet and protective eyewear',
  },
  {
    id: 'leadership-training',
    title: 'Leadership Training',
    category: 'Management',
    lessons: 8,
    duration: '40 min',
    description:
      'Support first-time managers with practical coaching scenarios, feedback frameworks, and goal setting.',
    image: '/src/assets/images/template_leadership_1798614844728.jpg',
    alt: 'Team leader guiding a small strategy workshop in a sunlit glass conference room',
  },
  {
    id: 'product-training',
    title: 'Product Training',
    category: 'Enablement',
    lessons: 7,
    duration: '30 min',
    description:
      'Explain core workflows, feature comparisons, and customer questions using clear visual blocks.',
    image: '/src/assets/images/template_product_1798614844571.jpg',
    alt: 'Minimalist workspace with tablet, wireframe notebook, and green ribbon bookmark',
  },
  {
    id: 'compliance-training',
    title: 'Compliance Training',
    category: 'Governance',
    lessons: 6,
    duration: '35 min',
    description:
      'Present data privacy, security hygiene, and workplace standards with clear knowledge checks.',
    image: '/src/assets/images/template_compliance_1798614844646.jpg',
    alt: 'Bright modern corporate library and glass atrium with natural indoor greenery',
  },
  {
    id: 'professional-development',
    title: 'Professional Development',
    category: 'Skills',
    lessons: 5,
    duration: '22 min',
    description:
      'Build communication, time management, and presentation habits tailored to hybrid teams.',
    image: '/src/assets/images/template_development_1798614844910.jpg',
    alt: 'Instructional designer working thoughtfully at a sunlit minimalist desk',
  },
];

export interface PublishingCapability {
  id: string;
  title: string;
  availability: string;
  description: string;
}

export const PUBLISHING_CAPABILITIES: PublishingCapability[] = [
  {
    id: 'html5',
    title: 'HTML5 Courses',
    availability: 'Core export spec',
    description:
      'Clean, browser-ready lesson packages designed to open smoothly on modern desktop and mobile browsers without plugins.',
  },
  {
    id: 'responsive',
    title: 'Responsive Learning',
    availability: 'Built-in layout',
    description:
      'Every course automatically adapts typography, navigation, and media blocks across desktop, tablet, and phone screens.',
  },
  {
    id: 'sharing',
    title: 'Course Sharing',
    availability: 'Link preview',
    description:
      'Share review links with subject-matter experts and stakeholders before finalizing a published course release.',
  },
  {
    id: 'scorm',
    title: 'SCORM Publishing',
    availability: 'LMS package target',
    description:
      'Structured around SCORM 1.2 and 2004 packaging specifications for completion and assessment tracking in compatible LMS tools.',
  },
  {
    id: 'xapi',
    title: 'xAPI Support',
    availability: 'Roadmap specification',
    description:
      'Designed to emit standardized learning statement structures for organizations adopting Experience API reporting.',
  },
  {
    id: 'lms',
    title: 'LMS Compatibility',
    availability: 'Standards-based',
    description:
      'Portable packaging keeps your authored courses decoupled from any single learning management platform.',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: string;
  monthlyUnit: string;
  annualPrice: string;
  annualUnit: string;
  billingNote: string;
  ctaLabel: string;
  ctaAction: 'signup' | 'contact';
  highlighted?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    audience: 'For individual creators exploring course design',
    monthlyPrice: '$0',
    monthlyUnit: '/ month',
    annualPrice: '$0',
    annualUnit: '/ year',
    billingNote: 'Sample pricing · No card required',
    ctaLabel: 'Start Creating Free',
    ctaAction: 'signup',
    features: [
      'Basic block-based course creation',
      'Access to starter course templates',
      'Rich text, image, and divider editing',
      'Desktop, tablet, and mobile preview',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    audience: 'For instructional designers and solo educators',
    monthlyPrice: '$59',
    monthlyUnit: '/ month',
    annualPrice: '$599',
    annualUnit: '/ year',
    billingNote: 'Starting sample price · Billed per creator',
    ctaLabel: 'Request Early Access',
    ctaAction: 'signup',
    highlighted: true,
    features: [
      'Full modular authoring suite',
      'AI-assisted outlines, drafts, and quizzes',
      'Interactive blocks and scored assessments',
      'Publishing export controls and versioning',
      'Expanded ready-made template library',
    ],
  },
  {
    id: 'team',
    name: 'Team / Business',
    audience: 'For corporate L&D teams and training providers',
    monthlyPrice: '$119',
    monthlyUnit: '/ month',
    annualPrice: '$1,199',
    annualUnit: '/ year',
    billingNote: 'Starting sample price · Tailored seat counts',
    ctaLabel: 'Contact Sales',
    ctaAction: 'contact',
    features: [
      'Shared team workspaces and course folders',
      'Role-based editing and review permissions',
      'Structured review notes and approval states',
      'Course version history and rollback safety',
      'Dedicated onboarding and business support',
    ],
  },
];

export interface ComparisonRow {
  capability: string;
  free: string;
  professional: string;
  team: string;
}

export const PLAN_COMPARISON: ComparisonRow[] = [
  {
    capability: 'Course builder & block editor',
    free: 'Basic blocks',
    professional: 'Full block library',
    team: 'Full + shared blocks',
  },
  {
    capability: 'Ready-made course templates',
    free: 'Limited starter set',
    professional: 'Full library',
    team: 'Full + team templates',
  },
  {
    capability: 'AI-assisted authoring',
    free: 'Not included',
    professional: 'Included',
    team: 'Included across team',
  },
  {
    capability: 'Interactive quizzes & checks',
    free: 'Basic checks',
    professional: 'Scored assessments',
    team: 'Scored + question banks',
  },
  {
    capability: 'Responsive device preview',
    free: 'Desktop & mobile',
    professional: 'Desktop, tablet & mobile',
    team: 'Desktop, tablet & mobile',
  },
  {
    capability: 'Publishing & export formats',
    free: 'Web preview',
    professional: 'HTML5 & LMS packages',
    team: 'HTML5, LMS & versioned releases',
  },
  {
    capability: 'Team collaboration & roles',
    free: 'Single author',
    professional: 'Review link sharing',
    team: 'Workspaces & permissions',
  },
  {
    capability: 'Version history & backward safety',
    free: 'Latest draft',
    professional: 'Saved checkpoints',
    team: 'Full version timeline',
  },
  {
    capability: 'Support channel',
    free: 'Help Centre & docs',
    professional: 'Standard email support',
    team: 'Priority business support',
  },
];

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-cocraf',
    category: 'General',
    question: 'What is CoCraf?',
    answer:
      'CoCraf is a web-based eLearning course authoring platform built for educators, instructional designers, trainers, and businesses. It helps teams structure, edit, preview, and publish responsive online courses directly in the browser.',
  },
  {
    id: 'coding-required',
    category: 'Authoring',
    question: 'Do I need coding knowledge to create courses?',
    answer:
      'No coding is required. CoCraf uses a block-based visual editor where you arrange text, images, video, callouts, and quizzes like building a clean document, while responsive formatting is handled automatically.',
  },
  {
    id: 'interactive-courses',
    category: 'Authoring',
    question: 'Can I create interactive courses?',
    answer:
      'Yes. You can include multiple-choice questions, true/false checks, expandable accordions, tabbed explanations, and guided knowledge checks with custom feedback for learners.',
  },
  {
    id: 'corporate-training',
    category: 'Solutions',
    question: 'Can I use CoCraf for corporate training?',
    answer:
      'Yes. CoCraf is designed for common organizational workflows including employee onboarding, workplace safety, compliance updates, leadership development, and product enablement.',
  },
  {
    id: 'scorm-support',
    category: 'Publishing',
    question: 'Does CoCraf support SCORM?',
    answer:
      'CoCraf is structured around SCORM 1.2 and 2004 export specifications so finished courses can be packaged for compatible learning management systems, alongside HTML5 web delivery. Final export format availability depends on the connected backend release.',
  },
  {
    id: 'mobile-preview',
    category: 'Authoring',
    question: 'Can I preview courses on mobile devices?',
    answer:
      'Yes. Inside the editor, you can switch between desktop, tablet, and mobile viewports at any time to confirm readability, media framing, and quiz usability before sharing.',
  },
  {
    id: 'collaboration',
    category: 'Teams',
    question: 'Can multiple people collaborate?',
    answer:
      'On the Team / Business tier, workspaces are designed for multiple contributors to organize shared projects, manage editing permissions, collect structured review feedback, and coordinate approvals.',
  },
  {
    id: 'edit-previous',
    category: 'Teams',
    question: 'Can I edit previously created courses?',
    answer:
      'Yes. Courses remain editable after creation, with clear version checkpoints so teams can update policies or training content without breaking earlier releases or losing backward compatibility.',
  },
  {
    id: 'free-plan',
    category: 'Pricing',
    question: 'Is there a free plan?',
    answer:
      'Yes. The Free tier is designed for exploring core block-based authoring, starter templates, and responsive previews. Official commercial pricing for paid tiers will be published using the configurable plan structure on our Pricing page.',
  },
  {
    id: 'how-to-publish',
    category: 'Publishing',
    question: 'How can I publish my courses?',
    answer:
      'Once your lessons are reviewed and previewed across screen sizes, you can prepare courses for responsive HTML5 web sharing or standards-based LMS packaging through the publishing workflow.',
  },
];

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  alt: string;
  content: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'modular-course-design',
    slug: 'structuring-modular-courses',
    title: 'How to structure modular courses learners actually finish',
    category: 'Instructional Design',
    date: 'December 2026',
    readTime: '5 min read',
    excerpt:
      'Break dense training manuals into focused 5-minute lessons using consistent pacing, visual anchors, and timely knowledge checks.',
    image: '/src/assets/images/template_development_1798614844910.jpg',
    alt: 'Instructional designer planning modular course content at a sunlit desk',
    content: [
      'Most online courses lose learners not because the subject matter is uninteresting, but because lessons try to deliver too much context on a single scrolling page. Modular design solves this by pairing one clear learning objective with one compact sequence of blocks.',
      'Start by outlining 4 to 7 lessons that each take under ten minutes to read and interact with. Open each lesson with a concrete scenario or question, follow with concise explanation blocks, and reinforce key ideas immediately with a low-stakes knowledge check.',
      'Consistency also reduces cognitive load. When every lesson uses the same visual rhythm—clear headings, short paragraphs, generous spacing, and predictable navigation—learners spend their attention on understanding the material rather than deciphering the interface.',
    ],
  },
  {
    id: 'onboarding-checklist',
    slug: 'effective-employee-onboarding-modules',
    title: 'Designing employee onboarding that works beyond week one',
    category: 'Corporate Training',
    date: 'November 2026',
    readTime: '6 min read',
    excerpt:
      'Replace static welcome decks with living courses that separate essential day-one orientation from role-specific workflows.',
    image: '/src/assets/images/template_onboarding_1798614842972.jpg',
    alt: 'Two colleagues reviewing onboarding materials in a bright office',
    content: [
      'Traditional onboarding packets bundle every policy, tool setup, and cultural note into a single 80-slide presentation. New hires skim it once and spend the next month searching chat channels for answers.',
      'A stronger approach splits onboarding into progressive stages: Day One Essentials, First Week Systems, and Role Foundations. Keeping each course maintained inside an authoring workspace lets people operations update a single policy paragraph without rebuilding an entire deck.',
      'Pair every administrative topic with a quick confirmation prompt or practical checklist so managers can focus 1-on-1 conversations on coaching rather than repeating routine setup instructions.',
    ],
  },
  {
    id: 'writing-better-quizzes',
    slug: 'writing-scenario-based-knowledge-checks',
    title: 'Writing scenario-based quizzes that reinforce judgment',
    category: 'Assessments',
    date: 'October 2026',
    readTime: '4 min read',
    excerpt:
      'Shift from trivia-style recall questions toward short workplace decisions paired with constructive feedback.',
    image: '/src/assets/images/template_product_1798614844571.jpg',
    alt: 'Wireframe sketches and tablet showing structured assessment layout',
    content: [
      'Effective assessments teach as much as they measure. When a question only tests whether a learner memorized a definition, it rarely predicts how they will respond during an actual customer call or safety check.',
      'Frame each prompt around a realistic decision: state the situation in two sentences, present three or four plausible options, and explain clearly why the chosen answer works—or what subtle risk another option introduces.',
      'Feedback written immediately beneath each option transforms a wrong selection into a constructive learning moment without penalizing curiosity.',
    ],
  },
  {
    id: 'versioning-compliance-courses',
    slug: 'maintaining-compliance-course-versions',
    title: 'Why course version history matters for compliance teams',
    category: 'Operations',
    date: 'September 2026',
    readTime: '5 min read',
    excerpt:
      'Keep updated regulations accurate while preserving clear records of earlier published learning materials.',
    image: '/src/assets/images/template_compliance_1798614844646.jpg',
    alt: 'Modern architectural corporate library representing structured governance',
    content: [
      'Compliance and safety courses are never truly finished. Standards shift, software interfaces evolve, and internal reporting channels change every quarter.',
      'Without clear version control, teams end up with duplicated files named Final_v3_updated. Keeping edit drafts, reviewer approvals, and archived historical versions inside one timeline ensures everyone references the exact same source of truth.',
      'Backward compatibility also protects learners mid-course: documenting each revision lets training administrators decide when to roll out minor wording edits versus mandatory retraining.',
    ],
  },
];

export const AUDIENCE_SEGMENTS = [
  {
    id: 'corporate',
    title: 'Corporate Teams',
    description:
      'Develop consistent employee training, policy updates, and professional development courses across departments.',
    outcomes: ['Faster internal updates', 'Standardized course design', 'Shared review workflows'],
  },
  {
    id: 'educators',
    title: 'Educators',
    description:
      'Create clear, mobile-friendly digital lessons and self-paced modules that keep students actively engaged.',
    outcomes: ['Accessible reading rhythm', 'Built-in knowledge checks', 'No technical setup needed'],
  },
  {
    id: 'designers',
    title: 'Instructional Designers',
    description:
      'Build structured, interactive learning content with modular blocks, templates, and clean typography.',
    outcomes: ['Consistent visual hierarchy', 'Reusable lesson patterns', 'Rapid prototyping'],
  },
  {
    id: 'providers',
    title: 'Training Providers',
    description:
      'Package and maintain professional client training programmes efficiently with version history and templates.',
    outcomes: ['Repeatable template systems', 'Clean client reviews', 'Standards-ready exports'],
  },
];
