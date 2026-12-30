export type ShowcaseKind =
  | 'editor'
  | 'quiz'
  | 'ai'
  | 'responsive'
  | 'collab'
  | 'templates'
  | 'photo';

export interface DedicatedPageSpec {
  path: string;
  sectionLabel: string;
  sectionBackTo: string;
  tone: 'green' | 'blue' | 'violet' | 'amber' | 'teal';
  seoTitle: string;
  seoDescription: string;
  headline: string;
  subtitle: string;
  showcase: ShowcaseKind;
  image?: string;
  imageAlt?: string;
  highlights: { title: string; detail: string }[];
  steps: { num: string; title: string; detail: string }[];
  relatedLinks: { label: string; to: string }[];
}

export const DEDICATED_PAGES: DedicatedPageSpec[] = [
  /* PLATFORM */
  {
    path: '/platform/authoring',
    sectionLabel: 'Platform',
    sectionBackTo: '/platform',
    tone: 'green',
    seoTitle: 'Course Authoring – Modular Block Editor | CoCraf',
    seoDescription:
      'Build clean, responsive online courses with CoCraf block-based authoring—no coding or slide alignment required.',
    headline: 'Author structured lessons at the speed of writing',
    subtitle:
      'Compose rich lessons using predictable typography, image grids, checklists, and interactive prompts that automatically stay aligned across every viewport.',
    showcase: 'editor',
    highlights: [
      { title: 'Zero layout friction', detail: 'Snap headings, prose, media, and dividers into place with one click.' },
      { title: 'Reusable rhythm', detail: 'Every lesson inherits consistent spacing, colors, and reading width.' },
      { title: 'Quick block reordering', detail: 'Move sections up or down instantaneously as feedback arrives.' },
    ],
    steps: [
      { num: '01', title: 'Add modules', detail: 'Structure your course into focused 5–10 minute lessons.' },
      { num: '02', title: 'Layer media & text', detail: 'Combine prose, diagrams, video frames, and callouts.' },
      { num: '03', title: 'Preview instantly', detail: 'Confirm mobile spacing without leaving the editor.' },
    ],
    relatedLinks: [
      { label: 'AI-Powered Creation', to: '/platform/ai-creation' },
      { label: 'Course Builder', to: '/products/course-builder' },
      { label: 'Ready-Made Templates', to: '/products/templates' },
    ],
  },
  {
    path: '/platform/ai-creation',
    sectionLabel: 'Platform',
    sectionBackTo: '/platform',
    tone: 'violet',
    seoTitle: 'AI-Powered Course Creation | CoCraf',
    seoDescription:
      'Draft lesson outlines, clarify dense text, and generate quiz ideas with CoCraf AI assistance while keeping full editorial control.',
    headline: 'Turn rough source notes into clear lesson drafts',
    subtitle:
      'CoCraf’s guided AI workflow accelerates outlines, copy polish, and scenario-based assessment drafts so instructional designers spend more time verifying accuracy.',
    showcase: 'ai',
    highlights: [
      { title: 'Lesson outlines', detail: 'Convert learning objectives into a balanced multi-lesson structure.' },
      { title: 'Clarity rewrites', detail: 'Tighten lengthy policy paragraphs for comfortable mobile reading.' },
      { title: 'Quiz brainstorming', detail: 'Suggest multiple-choice and true/false checks tied to key takeaways.' },
    ],
    steps: [
      { num: '01', title: 'Provide topic notes', detail: 'Paste objectives, policy summaries, or workshop outlines.' },
      { num: '02', title: 'Review draft blocks', detail: 'Edit tone, examples, and accuracy inside your normal workspace.' },
      { num: '03', title: 'Pair with checks', detail: 'Approve quiz questions and write tailored learner feedback.' },
    ],
    relatedLinks: [
      { label: 'AI Assistant', to: '/products/ai-assistant' },
      { label: 'Quiz Builder', to: '/products/quiz-builder' },
      { label: 'Course Authoring', to: '/platform/authoring' },
    ],
  },
  {
    path: '/platform/collaboration',
    sectionLabel: 'Platform',
    sectionBackTo: '/platform',
    tone: 'teal',
    seoTitle: 'Team Collaboration & Version History | CoCraf',
    seoDescription:
      'Manage shared course workspaces, role permissions, review feedback, and backward-compatible version history inside CoCraf.',
    headline: 'Keep authors, reviewers, and versions in sync',
    subtitle:
      'Coordinate multi-person course updates inside shared folders with explicit permissions, review comments, and preserved historical versions.',
    showcase: 'collab',
    highlights: [
      { title: 'Clear role access', detail: 'Separate course owners, editors, and read-and-comment reviewers.' },
      { title: 'Contextual feedback', detail: 'Keep review notes right next to the lesson being checked.' },
      { title: 'Backward compatibility', detail: 'Retain earlier course versions for compliance records and rollback.' },
    ],
    steps: [
      { num: '01', title: 'Invite reviewers', detail: 'Assign editing or commenting access by project.' },
      { num: '02', title: 'Resolve notes', detail: 'Revise wording inside the working draft without disrupting live releases.' },
      { num: '03', title: 'Save checkpoints', detail: 'Archive older versions cleanly before publishing updates.' },
    ],
    relatedLinks: [
      { label: 'Compliance Training', to: '/solutions/compliance-training' },
      { label: 'Corporate Training', to: '/solutions/corporate-training' },
      { label: 'Publishing', to: '/platform/publishing' },
    ],
  },
  {
    path: '/platform/publishing',
    sectionLabel: 'Platform',
    sectionBackTo: '/platform',
    tone: 'amber',
    seoTitle: 'Publishing & Export Standards | CoCraf',
    seoDescription:
      'Prepare responsive HTML5 lessons, preview links, and SCORM/xAPI target specifications for modern browsers and LMS platforms.',
    headline: 'Preview everywhere. Publish cleanly.',
    subtitle:
      'Verify every screen size before preparing browser-ready HTML5 shares or standards-aligned LMS packages designed for portability.',
    showcase: 'responsive',
    highlights: [
      { title: 'Responsive HTML5 core', detail: 'Smooth playback across modern desktop, tablet, and phone browsers.' },
      { title: 'Review share links', detail: 'Collect stakeholder sign-off before releasing a final package.' },
      { title: 'SCORM & xAPI aligned', detail: 'Structured around common LMS tracking specifications.' },
    ],
    steps: [
      { num: '01', title: 'Check viewports', detail: 'Inspect desktop, tablet, and mobile layouts inside preview.' },
      { num: '02', title: 'Confirm metadata', detail: 'Review title, cover thumbnail, and version label.' },
      { num: '03', title: 'Prepare package', detail: 'Choose your target web or LMS export specification.' },
    ],
    relatedLinks: [
      { label: 'Documentation', to: '/resources/documentation' },
      { label: 'Collaboration', to: '/platform/collaboration' },
      { label: 'Compare Plans', to: '/pricing/compare' },
    ],
  },

  /* PRODUCTS */
  {
    path: '/products/course-builder',
    sectionLabel: 'Products',
    sectionBackTo: '/products',
    tone: 'green',
    seoTitle: 'Course Builder – Drag & Drop Studio | CoCraf',
    seoDescription:
      'Create modular, mobile-ready online courses with CoCraf Course Builder.',
    headline: 'The flexible Course Builder for everyday teams',
    subtitle:
      'Organize modules, reorder content blocks, format rich text, and maintain clean visual consistency without hiring a front-end developer.',
    showcase: 'editor',
    highlights: [
      { title: 'Structured outline panel', detail: 'Jump directly between covers, lessons, and assessments.' },
      { title: 'Clean visual defaults', detail: 'Balanced white space and legible contrast built in.' },
      { title: 'Instant device check', detail: 'Switch seamlessly between edit mode and learner preview.' },
    ],
    steps: [
      { num: '01', title: 'Pick a layout', detail: 'Start blank or open a ready-made workplace template.' },
      { num: '02', title: 'Add blocks', detail: 'Drop text, media, checklists, and callout cards.' },
      { num: '03', title: 'Refine flow', detail: 'Reorder blocks until pacing feels effortless.' },
    ],
    relatedLinks: [
      { label: 'Quiz Builder', to: '/products/quiz-builder' },
      { label: 'Interactive Content', to: '/products/interactive-content' },
      { label: 'Templates', to: '/products/templates' },
    ],
  },
  {
    path: '/products/quiz-builder',
    sectionLabel: 'Products',
    sectionBackTo: '/products',
    tone: 'blue',
    seoTitle: 'Quiz Builder – Interactive Assessments | CoCraf',
    seoDescription:
      'Build multiple-choice checks, true/false questions, and scenario-based quizzes with instant feedback in CoCraf.',
    headline: 'Turn quick checks into memorable learning moments',
    subtitle:
      'Assess understanding right inside each module using crisp question layouts paired with clear, constructive feedback explanations.',
    showcase: 'quiz',
    highlights: [
      { title: 'Multiple choice & T/F', detail: 'Flexible question types suited to policy and skill reviews.' },
      { title: 'Instant feedback', detail: 'Explain why an option works right beneath each choice.' },
      { title: 'Ungraded or scored', detail: 'Place casual checks inline or end modules with assessments.' },
    ],
    steps: [
      { num: '01', title: 'Write a scenario', detail: 'Frame questions around real decisions learners face.' },
      { num: '02', title: 'Add plausible options', detail: 'Include clear choices with helpful rationale.' },
      { num: '03', title: 'Test interactively', detail: 'Click through each branch inside preview mode.' },
    ],
    relatedLinks: [
      { label: 'Interactive Content', to: '/products/interactive-content' },
      { label: 'AI Assistant', to: '/products/ai-assistant' },
      { label: 'Course Builder', to: '/products/course-builder' },
    ],
  },
  {
    path: '/products/interactive-content',
    sectionLabel: 'Products',
    sectionBackTo: '/products',
    tone: 'teal',
    seoTitle: 'Interactive Content Blocks | CoCraf',
    seoDescription:
      'Keep learners engaged with accordions, tabs, checklists, media frames, and knowledge checks inside CoCraf.',
    headline: 'Engagement blocks without visual clutter',
    subtitle:
      'Encourage active reading with thoughtful interactive patterns that reveal detail smoothly on desktop and mobile screens.',
    showcase: 'quiz',
    highlights: [
      { title: 'Expandable accordions', detail: 'Keep optional policy references tucked neatly away.' },
      { title: 'Tabbed comparisons', detail: 'Present workflows or product options cleanly side by side.' },
      { title: 'Action checklists', detail: 'Guide learners through repeatable operational steps.' },
    ],
    steps: [
      { num: '01', title: 'Spot dense text', detail: 'Replace long paragraphs with tabbed or expandable sections.' },
      { num: '02', title: 'Add active prompts', detail: 'Break reading flow every few minutes with a quick check.' },
      { num: '03', title: 'Check accessibility', detail: 'Verify keyboard navigation and contrast across blocks.' },
    ],
    relatedLinks: [
      { label: 'Quiz Builder', to: '/products/quiz-builder' },
      { label: 'Course Builder', to: '/products/course-builder' },
      { label: 'Publishing', to: '/platform/publishing' },
    ],
  },
  {
    path: '/products/ai-assistant',
    sectionLabel: 'Products',
    sectionBackTo: '/products',
    tone: 'violet',
    seoTitle: 'AI Assistant for eLearning Authors | CoCraf',
    seoDescription:
      'Speed up outlines, rewrite dense explanations, and draft scenario quizzes with CoCraf AI Assistant.',
    headline: 'A practical writing partner inside your editor',
    subtitle:
      'Draft smarter first versions while preserving your organization’s voice, accuracy, and instructional judgment.',
    showcase: 'ai',
    highlights: [
      { title: 'Outline starter', detail: 'Build structured lesson agendas from brief prompts.' },
      { title: 'Tone & clarity pass', detail: 'Make complex terms approachable for every learner.' },
      { title: 'Question drafting', detail: 'Create assessment prompts directly from lesson notes.' },
    ],
    steps: [
      { num: '01', title: 'Describe your learner', detail: 'Set role, familiarity, and goal in one sentence.' },
      { num: '02', title: 'Generate options', detail: 'Review suggested outlines, edits, or quiz drafts.' },
      { num: '03', title: 'Polish & publish', detail: 'Verify details with subject-matter experts before release.' },
    ],
    relatedLinks: [
      { label: 'AI-Powered Creation', to: '/platform/ai-creation' },
      { label: 'Course Builder', to: '/products/course-builder' },
      { label: 'Templates', to: '/products/templates' },
    ],
  },

  /* SOLUTIONS */
  {
    path: '/solutions/corporate-training',
    sectionLabel: 'Solutions',
    sectionBackTo: '/solutions',
    tone: 'blue',
    seoTitle: 'Corporate Training Software | CoCraf',
    seoDescription:
      'Standardize employee development, leadership training, and department guides with CoCraf.',
    headline: 'Consistent corporate learning across every department',
    subtitle:
      'Move internal training out of fragmented slide decks and into a unified authoring studio built for clarity, updates, and team collaboration.',
    showcase: 'photo',
    image: '/src/assets/images/template_leadership_1798614844728.jpg',
    imageAlt: 'Corporate team running a strategy and training workshop',
    highlights: [
      { title: 'Shared workspaces', detail: 'Keep HR, ops, and enablement courses organized cleanly.' },
      { title: 'Repeatable branding', detail: 'Deliver consistent typography and accents across teams.' },
      { title: 'Living updates', detail: 'Revise one policy block without rebuilding entire slide decks.' },
    ],
    steps: [
      { num: '01', title: 'Audit existing decks', detail: 'Identify high-traffic training ready for modular design.' },
      { num: '02', title: 'Build core templates', detail: 'Standardize welcome, lesson, and quiz patterns.' },
      { num: '03', title: 'Scale reviews', detail: 'Invite managers to comment before each rollout.' },
    ],
    relatedLinks: [
      { label: 'Employee Onboarding', to: '/solutions/employee-onboarding' },
      { label: 'Compliance Training', to: '/solutions/compliance-training' },
      { label: 'Pricing Plans', to: '/pricing' },
    ],
  },
  {
    path: '/solutions/education',
    sectionLabel: 'Solutions',
    sectionBackTo: '/solutions',
    tone: 'violet',
    seoTitle: 'CoCraf for Education & Educators',
    seoDescription:
      'Create accessible, mobile-friendly digital lessons and self-paced checks for students and adult learners.',
    headline: 'Clear digital lessons students enjoy reading',
    subtitle:
      'Give educators an intuitive canvas for blending readings, visuals, and low-stakes knowledge checks that adapt cleanly to laptops and phones.',
    showcase: 'photo',
    image: '/src/assets/images/template_development_1798614844910.jpg',
    imageAlt: 'Educator crafting digital lessons at a sunlit desk',
    highlights: [
      { title: 'Distraction-free layout', detail: 'Calm contrast and generous line spacing aid comprehension.' },
      { title: 'Inline self-checks', detail: 'Help learners verify understanding as they read.' },
      { title: 'No coding needed', detail: 'Focus completely on curriculum rather than web setup.' },
    ],
    steps: [
      { num: '01', title: 'Structure modules', detail: 'Map syllabus weeks into compact digital lessons.' },
      { num: '02', title: 'Embed checkpoints', detail: 'Add quick review questions at the end of key ideas.' },
      { num: '03', title: 'Share across devices', detail: 'Confirm phone readability before publishing.' },
    ],
    relatedLinks: [
      { label: 'Quiz Builder', to: '/products/quiz-builder' },
      { label: 'Course Authoring', to: '/platform/authoring' },
      { label: 'Blog & Guides', to: '/blog' },
    ],
  },
  {
    path: '/solutions/employee-onboarding',
    sectionLabel: 'Solutions',
    sectionBackTo: '/solutions',
    tone: 'green',
    seoTitle: 'Employee Onboarding Course Builder | CoCraf',
    seoDescription:
      'Design welcoming, self-paced first-30-day employee onboarding courses with checklists and quizzes.',
    headline: 'Give every new hire a calm, confident first month',
    subtitle:
      'Separate day-one essentials from role-specific workflows so new colleagues ramp quickly while managers spend live time coaching.',
    showcase: 'photo',
    image: '/src/assets/images/template_onboarding_1798614842972.jpg',
    imageAlt: 'Colleagues reviewing an employee onboarding guide together',
    highlights: [
      { title: 'Progressive pacing', detail: 'Organize content into Day 1, Week 1, and Role Foundations.' },
      { title: 'Actionable checklists', detail: 'Make tool setup and team introductions easy to track.' },
      { title: 'Simple maintenance', detail: 'Update team photos or links cleanly whenever tools change.' },
    ],
    steps: [
      { num: '01', title: 'Start with template', detail: 'Open the Employee Onboarding starter structure.' },
      { num: '02', title: 'Personalize milestones', detail: 'Add buddy tips, tool checklists, and welcome notes.' },
      { num: '03', title: 'Review quarterly', detail: 'Keep every new cohort aligned with current processes.' },
    ],
    relatedLinks: [
      { label: 'Templates', to: '/products/templates' },
      { label: 'Corporate Training', to: '/solutions/corporate-training' },
      { label: 'Team Collaboration', to: '/platform/collaboration' },
    ],
  },
  {
    path: '/solutions/compliance-training',
    sectionLabel: 'Solutions',
    sectionBackTo: '/solutions',
    tone: 'amber',
    seoTitle: 'Compliance Training Authoring | CoCraf',
    seoDescription:
      'Keep policy, workplace safety, and security training clear, readable, and backed by version history.',
    headline: 'Make essential policies clear—and easy to maintain',
    subtitle:
      'Transform lengthy handbooks into concise, scenario-based modules backed by structured reviews and archived historical versions.',
    showcase: 'photo',
    image: '/src/assets/images/template_compliance_1798614844646.jpg',
    imageAlt: 'Modern architectural corporate library atrium',
    highlights: [
      { title: 'Scenario checks', detail: 'Verify practical judgment instead of rote memorization.' },
      { title: 'Version timeline', detail: 'Preserve previous policy releases for clear records.' },
      { title: 'Reviewer sign-off', detail: 'Collect legal and HR comments cleanly in one place.' },
    ],
    steps: [
      { num: '01', title: 'Distill core rules', detail: 'Summarize what employees must do in plain language.' },
      { num: '02', title: 'Add realistic checks', detail: 'Write brief workplace scenarios with clear feedback.' },
      { num: '03', title: 'Archive updates', detail: 'Save a version checkpoint before rolling out revisions.' },
    ],
    relatedLinks: [
      { label: 'Collaboration & Versions', to: '/platform/collaboration' },
      { label: 'Publishing', to: '/platform/publishing' },
      { label: 'Safety Template', to: '/products/templates' },
    ],
  },
  {
    path: '/solutions/customer-education',
    sectionLabel: 'Solutions',
    sectionBackTo: '/solutions',
    tone: 'teal',
    seoTitle: 'Customer Education & Product Guides | CoCraf',
    seoDescription:
      'Create self-paced customer onboarding guides, feature walkthroughs, and help modules with CoCraf.',
    headline: 'Help customers succeed faster with clear product guides',
    subtitle:
      'Build concise, visual walkthrough modules that shorten onboarding time and let your support team focus on higher-value conversations.',
    showcase: 'photo',
    image: '/src/assets/images/template_product_1798614844571.jpg',
    imageAlt: 'Desk with tablet, wireframe notebook, and green bookmark',
    highlights: [
      { title: 'Feature-ready layouts', detail: 'Pair screenshots with concise step checklists.' },
      { title: 'Mobile friendly', detail: 'Customers can learn right from tablets or phones.' },
      { title: 'Rapid screenshot swaps', detail: 'Refresh guides smoothly alongside product releases.' },
    ],
    steps: [
      { num: '01', title: 'Map key workflows', detail: 'Start with the 3 tasks every new customer runs first.' },
      { num: '02', title: 'Keep steps concise', detail: 'Add short visuals and quick confirmation prompts.' },
      { num: '03', title: 'Update with releases', detail: 'Refresh single blocks whenever interfaces evolve.' },
    ],
    relatedLinks: [
      { label: 'Course Builder', to: '/products/course-builder' },
      { label: 'Responsive Preview', to: '/platform/publishing' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },

  /* COMMUNITY & RESOURCES SUB-PAGES */
  {
    path: '/community/stories',
    sectionLabel: 'Community',
    sectionBackTo: '/community',
    tone: 'blue',
    seoTitle: 'User Stories & Example Workflows | CoCraf',
    seoDescription:
      'Explore illustrative workflows showing how learning teams organize onboarding, safety, and product courses with CoCraf.',
    headline: 'How learning teams structure better courses',
    subtitle:
      'Explore practical workflow examples across People Operations, Workplace Safety, and Product Enablement.',
    showcase: 'photo',
    image: '/src/assets/images/template_onboarding_1798614842972.jpg',
    imageAlt: 'Colleagues discussing onboarding workflow improvements',
    highlights: [
      { title: 'People Operations', detail: 'Replacing 60-slide welcome decks with modular Day 1–30 lessons.' },
      { title: 'Safety Teams', detail: 'Pairing equipment checklists with mobile-friendly visual guides.' },
      { title: 'Product Enablement', detail: 'Maintaining repeatable launch templates for sales and support.' },
    ],
    steps: [
      { num: '01', title: 'Simplify structure', detail: 'Focus each course on one clear outcome.' },
      { num: '02', title: 'Standardize templates', detail: 'Cut production time on recurring launches.' },
      { num: '03', title: 'Iterate with reviews', detail: 'Refine wording directly alongside stakeholders.' },
    ],
    relatedLinks: [
      { label: 'Community Overview', to: '/community' },
      { label: 'Learning Community', to: '/community/discussions' },
      { label: 'Templates', to: '/products/templates' },
    ],
  },
  {
    path: '/community/discussions',
    sectionLabel: 'Community',
    sectionBackTo: '/community',
    tone: 'violet',
    seoTitle: 'Learning Community – Peer Feedback & Notes | CoCraf',
    seoDescription:
      'Join instructional designers and educators exchanging lesson templates, pacing tips, and authoring feedback.',
    headline: 'Swap patterns, templates, and authoring craft',
    subtitle:
      'Connect around practical eLearning design—from concise assessment writing to maintaining multi-year compliance libraries.',
    showcase: 'collab',
    highlights: [
      { title: 'Template critiques', detail: 'Compare clean layouts that keep reading fatigue low.' },
      { title: 'Editorial guides', detail: 'Read practical essays published regularly on the CoCraf blog.' },
      { title: 'Feature feedback', detail: 'Share your workflow needs directly with our product team.' },
    ],
    steps: [
      { num: '01', title: 'Explore examples', detail: 'Review our starter templates and workflow notes.' },
      { num: '02', title: 'Share feedback', detail: 'Tell us which blocks help your team most.' },
      { num: '03', title: 'Stay updated', detail: 'Check the Blog and Resources hub for new guides.' },
    ],
    relatedLinks: [
      { label: 'Blog', to: '/blog' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Resources', to: '/resources' },
    ],
  },
  {
    path: '/resources/help-centre',
    sectionLabel: 'Resources',
    sectionBackTo: '/resources',
    tone: 'blue',
    seoTitle: 'Help Centre – CoCraf Support Guides',
    seoDescription:
      'Quick answers covering course creation, preview modes, collaboration roles, and publishing formats in CoCraf.',
    headline: 'Quick answers for everyday authoring tasks',
    subtitle:
      'Find clear, concise guidance covering workspace setup, lesson blocks, device previews, and team review workflows.',
    showcase: 'editor',
    highlights: [
      { title: 'Getting started', detail: 'Setting up your first course outline and cover thumbnail.' },
      { title: 'Preview & testing', detail: 'Checking desktop, tablet, and phone reflow before sharing.' },
      { title: 'Collaboration basics', detail: 'Understanding owner, editor, and reviewer permissions.' },
    ],
    steps: [
      { num: '01', title: 'Search FAQs', detail: 'Find quick answers to the most common product questions.' },
      { num: '02', title: 'Follow tutorials', detail: 'Walk through common authoring tasks step by step.' },
      { num: '03', title: 'Reach our team', detail: 'Use the Contact page for workspace-specific questions.' },
    ],
    relatedLinks: [
      { label: 'FAQs', to: '/faq' },
      { label: 'Tutorials', to: '/resources/tutorials' },
      { label: 'Documentation', to: '/resources/documentation' },
    ],
  },
  {
    path: '/resources/tutorials',
    sectionLabel: 'Resources',
    sectionBackTo: '/resources',
    tone: 'amber',
    seoTitle: 'Tutorials – Learn CoCraf Step by Step',
    seoDescription:
      'Follow hands-on walkthroughs for building modular lessons, writing interactive quizzes, and previewing responsive layouts.',
    headline: 'Step-by-step walkthroughs for new creators',
    subtitle:
      'Short, focused guides showing how to go from a blank outline to a polished, mobile-ready course in minutes.',
    showcase: 'responsive',
    highlights: [
      { title: 'Onboarding template guide', detail: 'Customize sections, imagery, and first-week checklists.' },
      { title: 'Better quiz writing', detail: 'Turn factual rules into practical workplace scenarios.' },
      { title: 'Responsive review pass', detail: 'Spot long headings or dense blocks on mobile early.' },
    ],
    steps: [
      { num: '01', title: 'Pick a starter course', detail: 'Open any workplace template as your practice base.' },
      { num: '02', title: 'Add one interactive check', detail: 'Include clear explanation feedback below each option.' },
      { num: '03', title: 'Preview across 3 widths', detail: 'Confirm balance on desktop, tablet, and phone.' },
    ],
    relatedLinks: [
      { label: 'Course Builder', to: '/products/course-builder' },
      { label: 'Documentation', to: '/resources/documentation' },
      { label: 'Templates', to: '/products/templates' },
    ],
  },
  {
    path: '/resources/documentation',
    sectionLabel: 'Resources',
    sectionBackTo: '/resources',
    tone: 'teal',
    seoTitle: 'Documentation – Export Specs & Standards | CoCraf',
    seoDescription:
      'Technical reference covering HTML5 delivery structure, SCORM 1.2/2004 target packaging, xAPI design notes, and versioning policy.',
    headline: 'Clear specifications for portable eLearning',
    subtitle:
      'Technical documentation explaining how CoCraf approaches responsive HTML5 rendering, LMS export targets, and backward-compatible course records.',
    showcase: 'collab',
    highlights: [
      { title: 'HTML5 responsive spec', detail: 'Modern browser compatibility without legacy plugin requirements.' },
      { title: 'SCORM & xAPI design', detail: 'Planned packaging targets for standards-compatible LMS platforms.' },
      { title: 'Version policy', detail: 'Keeping earlier published course releases traceable over time.' },
    ],
    steps: [
      { num: '01', title: 'Verify LMS target', detail: 'Check whether your system expects SCORM 1.2, 2004, or HTML5.' },
      { num: '02', title: 'Audit accessibility', detail: 'Confirm alt text, contrast, and keyboard navigation.' },
      { num: '03', title: 'Track release notes', detail: 'Document each change inside version history.' },
    ],
    relatedLinks: [
      { label: 'Publishing Overview', to: '/platform/publishing' },
      { label: 'Help Centre', to: '/resources/help-centre' },
      { label: 'Compare Plans', to: '/pricing/compare' },
    ],
  },
];
