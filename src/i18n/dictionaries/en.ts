/**
 * English dictionary: the reference for every other language.
 * Its shape defines the `Dictionary` type, so a key missing in another language is a build error.
 * Content rule: no invented customers, testimonials, certifications or statistics.
 */
export const en = {
  meta: {
    siteName: 'MotionIA',
    tagline: 'Quality Engineering, powered by AI.',
    pages: {
      home: {
        title: 'MotionIA | Quality Engineering, powered by AI',
        description:
          'MotionIA transforms software quality assurance through intelligent application analysis, AI-driven test generation and reliable end-to-end automation with Playwright.',
      },
      solutions: {
        title: 'Solutions | AI-powered quality engineering services',
        description:
          'Scope & complexity assessment, specification intelligence, source code intelligence, AI test design, Playwright automation and CI/CD quality reporting.',
      },
      howItWorks: {
        title: 'How It Works | From discovery to continuous quality',
        description:
          'Discover, analyze, compare, design, automate, execute and improve: the seven-step MotionIA quality engineering method.',
      },
      technology: {
        title: 'Technology | Playwright, TypeScript, Gherkin and AI analysis',
        description:
          'The open, standard technology ecosystem behind MotionIA: Playwright, TypeScript, Gherkin, Allure, REST APIs and the CI/CD platforms you already use.',
      },
      about: {
        title: 'About | Engineering quality into every release',
        description:
          'MotionIA combines software engineering expertise, intelligent analysis and advanced automation to help organizations deliver with confidence.',
      },
      contact: {
        title: 'Contact | Talk to a quality engineer',
        description: 'Contact MotionIA about software quality engineering, test automation or a scope assessment.',
      },
      assessment: {
        title: 'Request an Assessment | Scope & complexity before estimation',
        description:
          'Tell us about your application. We assess its functional, technical and operational complexity before estimating any automation project.',
      },
      privacy: {
        title: 'Privacy notice',
        description: 'How MotionIA handles the personal information submitted through this website.',
      },
      notFound: {
        title: 'Page not found',
        description: 'The page you are looking for does not exist.',
      },
    },
  },

  nav: {
    skipToContent: 'Skip to content',
    mainLabel: 'Main navigation',
    home: 'Home',
    solutions: 'Solutions',
    howItWorks: 'How It Works',
    technology: 'Technology',
    about: 'About',
    contact: 'Contact',
    assessment: 'Request an Assessment',
    privacy: 'Privacy',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    switchTo: 'Switch to',
  },

  footer: {
    navLabel: 'Footer navigation',
    summary:
      'AI-powered quality engineering for software teams in Belgium, Luxembourg, France and across Europe.',
    explore: 'Explore',
    company: 'Company',
    getStarted: 'Get started',
    rights: 'All rights reserved.',
  },

  common: {
    learnMore: 'Learn more',
    requestAssessment: 'Request an Assessment',
    requestYourAssessment: 'Request Your Assessment',
    exploreSolutions: 'Explore Our Solutions',
    seeHowItWorks: 'See how it works',
    contactUs: 'Contact us',
    step: 'Step',
  },

  home: {
    hero: {
      eyebrow: 'AI-Powered Quality Engineering',
      title: 'Quality Engineering, powered by AI.',
      text: 'MotionIA transforms software quality assurance through intelligent application analysis, AI-driven test generation and reliable end-to-end automation.',
      support: 'From application intelligence to automated quality assurance.',
    },
    workflow: {
      label: 'The MotionIA quality engineering workflow',
      title: 'Quality pipeline',
      status: 'Continuous',
      steps: [
        { title: 'Application analysis', detail: 'Screens, journeys, roles' },
        { title: 'Specification intelligence', detail: 'Requirements, rules, IDs' },
        { title: 'Source code intelligence', detail: 'APIs, models, validations' },
        { title: 'AI-powered test generation', detail: 'Traceable Gherkin scenarios' },
        { title: 'Playwright automation', detail: 'TypeScript, Page Objects' },
        { title: 'Continuous quality monitoring', detail: 'CI/CD, reports, trends' },
      ],
    },
    trust: {
      eyebrow: 'Our approach',
      title: 'Beyond traditional test automation.',
      text: 'Modern applications are complex. Their quality depends on understanding business requirements, technical architecture, dependencies, environments and real-world execution.',
      items: [
        {
          title: 'Business understanding',
          text: 'We start from your requirements and business rules, so every test proves something that matters.',
        },
        {
          title: 'Technical intelligence',
          text: 'Architecture, APIs, data models and dependencies are analyzed to target real risks.',
        },
        {
          title: 'Automated validation',
          text: 'Readable scenarios become reliable Playwright tests that run on every change.',
        },
        {
          title: 'Continuous improvement',
          text: 'Results, failures and trends feed back into the suite so quality keeps improving.',
        },
      ],
    },
    solutions: {
      eyebrow: 'Solutions',
      title: 'A complete quality engineering approach',
      text: 'Six complementary services, from the first assessment of your application to quality reporting in your pipelines.',
    },
    process: {
      eyebrow: 'How it works',
      title: 'Seven steps from discovery to continuous quality',
      text: 'A structured method in which every scenario remains traceable to a requirement, and every change is reviewed before it is applied.',
    },
    technology: {
      eyebrow: 'Technology',
      title: 'Built on open, proven standards',
      text: 'Your tests are delivered as standard code in your own repositories. No proprietary runtime, no lock-in.',
    },
    finalCta: {
      title: 'Start with an assessment, not with a guess.',
      text: 'Tell us about your application. We will come back with an initial view of its scope, risks and automation feasibility.',
    },
  },

  solutions: {
    hero: {
      eyebrow: 'Solutions',
      title: 'Quality engineering services, from scope to pipeline',
      text: 'MotionIA does not simply sell automated test scripts. We understand your application, analyze its specifications and source code, identify risks and discrepancies, then automate and integrate quality into your delivery pipeline.',
    },
    capabilitiesLabel: 'Key capabilities',
    items: [
      {
        id: 'assessment',
        title: 'AI Scope & Complexity Assessment',
        summary:
          'Evaluate functional, technical and operational complexity before estimating an automation project.',
        points: [
          'Functional scope',
          'Architecture',
          'Dependencies and APIs',
          'Hardware and connected devices',
          'Test environments',
          'Automation feasibility',
          'Security and test data',
          'CI/CD maturity',
        ],
      },
      {
        id: 'specification-intelligence',
        title: 'Specification Intelligence',
        summary: 'Transform business documentation into structured and traceable test requirements.',
        points: [
          'PDF and DOCX',
          'XLSX and CSV',
          'Gherkin',
          'User stories',
          'Acceptance criteria',
          'API specifications',
        ],
      },
      {
        id: 'source-code-intelligence',
        title: 'Source Code Intelligence',
        summary: 'Analyze how the application really works, beyond what the documentation says.',
        points: [
          'Application architecture',
          'Business logic',
          'API endpoints',
          'Controllers and services',
          'Data models',
          'Validation rules',
          'Permissions',
          'Dependencies and error handling',
        ],
      },
      {
        id: 'ai-test-design',
        title: 'AI Test Design',
        summary: 'Generate structured, traceable Gherkin scenarios that cover what your requirements actually say.',
        points: [
          'Functional testing',
          'Positive and negative cases',
          'Boundary values',
          'Regression',
          'API testing',
          'Role-based testing',
          'Scenario Outlines and Examples',
        ],
      },
      {
        id: 'test-automation',
        title: 'Intelligent Test Automation',
        summary: 'Generate and execute reliable Playwright tests that are built to be maintained.',
        points: [
          'Browser exploration',
          'Reusable step definitions',
          'TypeScript automation',
          'Page Object Model',
          'Screenshots and traces',
          'Failure analysis',
          'Flaky test detection',
        ],
      },
      {
        id: 'ci-cd-reporting',
        title: 'CI/CD & Quality Reporting',
        summary: 'Integrate automated quality into your development pipelines and make it visible.',
        points: [
          'Azure DevOps',
          'GitHub Actions',
          'GitLab CI',
          'Jenkins',
          'Allure reporting',
          'Execution history',
          'Quality trends',
        ],
      },
    ],
  },

  process: {
    hero: {
      eyebrow: 'How it works',
      title: 'A method, not a script generator',
      text: 'Every application is different. Our seven-step approach makes sure tests are grounded in your requirements and your real implementation, and that you stay in control of every change.',
    },
    steps: [
      {
        title: 'Discover',
        text: 'Understand the application and its scope.',
        detail: 'Business domain, users and roles, key journeys, environments and constraints.',
      },
      {
        title: 'Analyze',
        text: 'Inspect specifications, architecture and source code.',
        detail: 'Requirements are structured and identified; APIs, models and rules are mapped.',
      },
      {
        title: 'Compare',
        text: 'Identify discrepancies between requirements and implementation.',
        detail: 'Gaps, ambiguities and probable defects are reported before a single test is written.',
      },
      {
        title: 'Design',
        text: 'Generate traceable Gherkin test scenarios.',
        detail: 'Each scenario is tagged with the requirement it verifies and reviewed with your team.',
      },
      {
        title: 'Automate',
        text: 'Create Playwright automation.',
        detail: 'TypeScript, Page Objects, reusable steps and accessible selectors that survive UI changes.',
      },
      {
        title: 'Execute',
        text: 'Run tests in controlled environments.',
        detail: 'Locally, in dedicated environments or in your CI/CD pipeline, with traces and screenshots.',
      },
      {
        title: 'Improve',
        text: 'Analyze results and continuously improve quality.',
        detail: 'Failures are classified (outdated test, instability or probable defect) and the suite evolves with your product.',
      },
    ],
    principles: {
      title: 'Principles we never compromise on',
      items: [
        {
          title: 'Tests reflect the specification',
          text: 'If the application contradicts a requirement, the test is not changed to pass: the discrepancy is reported as a probable defect.',
        },
        {
          title: 'Human validation first',
          text: 'Every change to your test suite is presented as a plan and applied only after your approval.',
        },
        {
          title: 'End-to-end traceability',
          text: 'From requirement to scenario, execution and change log, you always know what is covered and why.',
        },
      ],
    },
  },

  assessment: {
    eyebrow: 'Scope & Complexity Assessment',
    title: 'Every application is different. Assess before you estimate.',
    text: 'The cost and duration of an automation project depend on factors that are invisible from the outside. Our assessment examines eight dimensions before any estimate is made.',
    dimensionsTitle: 'Eight assessment dimensions',
    dimensions: [
      { title: 'Functional complexity', text: 'Business rules, journeys, roles and variants.' },
      { title: 'Technical architecture', text: 'Front-end, back-end, services and integration points.' },
      { title: 'External dependencies', text: 'Third-party services, APIs and partner systems.' },
      { title: 'Hardware and connected devices', text: 'Terminals, sensors, peripherals and embedded systems.' },
      { title: 'UI/API automation complexity', text: 'Dynamic interfaces, asynchronous flows and API coverage.' },
      { title: 'Test environments', text: 'Availability, stability, isolation and reset capabilities.' },
      { title: 'Security and test data', text: 'Authentication, sensitive data and data provisioning.' },
      { title: 'CI/CD infrastructure', text: 'Pipelines, runners, deployment flow and reporting.' },
    ],
    outputsTitle: 'What the assessment produces',
    outputs: [
      'Complexity classification',
      'Risk analysis',
      'Automation feasibility',
      'Identified unknowns',
      'Project prerequisites',
      'Estimated effort range',
      'Recommended delivery approach',
    ],
    disclaimer:
      'We never commit to an exact estimate without sufficient technical information. The assessment gives an effort range and makes the unknowns explicit.',
    hardwareNote:
      'Hardware testing may require physical devices, dedicated environments or authorized simulations.',
  },

  delivery: {
    eyebrow: 'Delivery models',
    title: 'Your tests, delivered your way',
    text: 'Whatever the model, the code is yours: standard TypeScript and Gherkin, documented and ready to run.',
    options: [
      {
        label: 'Option A',
        title: 'Export & Deliver',
        text: 'You receive a complete, structured package that your team integrates on its own terms.',
        items: [
          'Gherkin specifications',
          'Playwright tests',
          'TypeScript code and Page Objects',
          'Test configuration',
          'CI/CD configuration',
          'Reports',
          'Structured ZIP package export',
        ],
      },
      {
        label: 'Option B',
        title: 'Direct Integration',
        text: 'We work in your existing repositories and infrastructure, following your workflow.',
        items: [
          'Analyze the existing project structure',
          'Create a dedicated branch',
          'Generate or update automation',
          'Integrate CI/CD configuration',
          'Open a pull request or merge request',
          'Obtain your approval before merging',
        ],
      },
    ],
    guarantee: 'We never push directly to your main branch without explicit authorization.',
  },

  technology: {
    hero: {
      eyebrow: 'Technology',
      title: 'An open ecosystem, chosen for reliability',
      text: 'MotionIA builds on widely adopted, open technologies. Your test assets remain portable, readable and maintainable by any engineering team.',
    },
    groups: [
      {
        title: 'Automation & languages',
        items: [
          { name: 'Playwright', text: 'Reliable cross-browser end-to-end automation with traces and auto-waiting.' },
          { name: 'TypeScript', text: 'Typed, maintainable test code with Page Objects and reusable steps.' },
          { name: 'Gherkin', text: 'Readable scenarios shared by business, QA and engineering.' },
          { name: 'REST APIs', text: 'API-level testing to validate business logic beneath the interface.' },
        ],
      },
      {
        title: 'Pipelines & reporting',
        items: [
          { name: 'Azure DevOps', text: 'Pipelines and test reporting in Azure DevOps.' },
          { name: 'GitHub', text: 'GitHub Actions workflows and pull request integration.' },
          { name: 'GitLab', text: 'GitLab CI pipelines and merge request integration.' },
          { name: 'Jenkins', text: 'Integration with existing Jenkins jobs and agents.' },
          { name: 'Allure', text: 'Rich execution reports, history and quality trends.' },
        ],
      },
      {
        title: 'Intelligence',
        items: [
          {
            name: 'AI-powered analysis',
            text: 'Analysis of specifications, source code and running applications to design relevant, traceable tests.',
          },
        ],
      },
    ],
    principlesTitle: 'Engineering choices that keep tests maintainable',
    principles: [
      {
        title: 'Accessible selectors',
        text: 'Tests target what users see (labels, roles, visible text) rather than fragile CSS paths.',
      },
      {
        title: 'Layered architecture',
        text: 'Scenarios, steps, Page Objects and constants are separated, so a UI change is fixed in one place.',
      },
      {
        title: 'Offline-ready',
        text: 'Dependencies and browsers can be embedded for restricted environments without internet access.',
      },
    ],
    note: 'Technology names are trademarks of their respective owners and are mentioned for descriptive purposes only. Their mention does not imply any partnership or certification.',
  },

  about: {
    hero: {
      eyebrow: 'About MotionIA',
      title: 'Engineering quality into every release.',
    },
    body: [
      'MotionIA combines software engineering expertise, intelligent analysis and advanced automation to help organizations improve software quality, reduce regression effort and deliver with confidence.',
      'Our approach goes beyond generating test scripts. We aim to understand the application, its business rules, its technical architecture and its operational constraints.',
    ],
    valuesTitle: 'What guides our work',
    values: [
      { title: 'Understanding first', text: 'We learn how your application and your business work before automating anything.' },
      { title: 'Transparency', text: 'Assumptions, unknowns and risks are made explicit, in assessments as in test results.' },
      { title: 'Your code, your control', text: 'Deliverables are standard, documented and owned by you. Changes are approved by you.' },
      { title: 'European focus', text: 'We work with teams in Belgium, Luxembourg, France and across Europe, in English and French.' },
    ],
    marketsTitle: 'Who we work with',
    markets: ['CTOs and CIOs', 'QA and Engineering Managers', 'Product Owners', 'Software companies', 'Fintech', 'Insurance', 'SaaS', 'iGaming'],
  },

  forms: {
    required: 'required',
    optional: 'optional',
    select: 'Select…',
    sending: 'Sending…',
    errors: {
      required: 'This field is required.',
      email: 'Enter a valid professional email address.',
      phone: 'Enter a valid phone number.',
      tooLong: 'This text is too long.',
      consent: 'Your consent is required to process this request.',
      summary: 'Please correct the highlighted fields.',
    },
    consent: 'I agree that MotionIA processes the information I submit in order to answer my request, as described in the',
    privacyLink: 'privacy notice',
    notConnected: {
      title: 'Your information is valid, but it could not be sent.',
      text: 'Online submission is temporarily unavailable. Please try again later or contact us by email.',
    },
    sent: {
      title: 'Thank you, your request has been sent.',
      text: 'A MotionIA quality engineer will get back to you shortly at the email address you provided.',
    },
    failed: {
      title: 'Your request could not be sent.',
      text: 'Something went wrong on our side. Please try again in a few minutes.',
    },
  },

  contact: {
    hero: {
      eyebrow: 'Contact',
      title: 'Talk to a quality engineer',
      text: 'A question about our services, an automation project or a partnership? Tell us about it and we will get back to you.',
    },
    fields: {
      name: 'Name',
      company: 'Company',
      email: 'Professional email',
      phone: 'Phone',
      subject: 'Subject',
      message: 'Message',
    },
    subjects: ['General enquiry', 'Scope & complexity assessment', 'Test automation project', 'CI/CD integration', 'Partnership', 'Other'],
    submit: 'Send message',
    aside: {
      title: 'Planning an automation project?',
      text: 'The assessment form collects the information we need to evaluate your application’s scope and complexity.',
      cta: 'Request an Assessment',
      areaTitle: 'Where we work',
      area: 'Belgium, Luxembourg, France and across Europe. In English and French.',
      whatsappTitle: 'Prefer WhatsApp?',
      whatsappText: 'Send us a message directly, we usually reply within the day.',
      whatsappCta: 'Chat on WhatsApp',
      whatsappLabel: 'Chat with MotionIA on WhatsApp (opens in a new tab)',
    },
  },

  assessmentForm: {
    hero: {
      eyebrow: 'Request an Assessment',
      title: 'Tell us about your application',
      text: 'This first qualification helps us understand your context. It does not produce an automatic score or a binding quotation: a quality engineer reviews every request.',
    },
    sectionsNav: 'Form sections',
    sections: {
      contact: { title: 'Your contact details', text: 'Who should we get back to?' },
      application: { title: 'The application', text: 'What would you like us to assess?' },
      architecture: { title: 'Architecture & dependencies', text: 'What the application relies on.' },
      quality: { title: 'Quality & delivery', text: 'Your current testing and delivery setup.' },
      challenges: { title: 'Your challenges', text: 'What matters most to you.' },
    },
    fields: {
      companyName: 'Company name',
      contactName: 'Contact name',
      email: 'Professional email',
      applicationName: 'Application name',
      applicationType: 'Application type',
      technologyStack: 'Technology stack',
      technologyStackHint: 'For example: React, .NET, Java Spring, PostgreSQL',
      applicationSize: 'Application size',
      numberOfUsers: 'Number of users',
      numberOfModules: 'Number of modules',
      apiAvailability: 'API availability',
      externalDependencies: 'External dependencies',
      externalDependenciesHint: 'Payment providers, identity providers, partner systems…',
      hardware: 'Hardware or connected devices',
      hardwareDetails: 'Which devices?',
      existingTests: 'Existing automated tests',
      ciCdPlatform: 'Current CI/CD platform',
      sourceCodeAccess: 'Source code access availability',
      testEnvironment: 'Test environment availability',
      mainChallenges: 'Main quality challenges',
      mainChallengesHint: 'Regressions, release delays, flaky tests, missing coverage…',
      additionalInformation: 'Additional information',
    },
    options: {
      applicationType: ['Web application', 'Mobile application', 'Desktop application', 'API / back-end services', 'Embedded or connected system', 'Other'],
      applicationSize: ['Small', 'Medium', 'Large', 'Very large'],
      numberOfUsers: ['Fewer than 100', '100 to 1,000', '1,000 to 10,000', 'More than 10,000', 'Not sure'],
      numberOfModules: ['1 to 5', '6 to 15', '16 to 40', 'More than 40', 'Not sure'],
      apiAvailability: ['Yes, documented', 'Yes, not documented', 'No', 'Not sure'],
      hardware: ['No', 'Yes'],
      existingTests: ['None', 'Manual testing only', 'Some automated tests', 'Extensive automated suite'],
      ciCdPlatform: ['None', 'Azure DevOps', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Other'],
      sourceCodeAccess: ['Yes', 'Possible under NDA', 'No', 'To be discussed'],
      testEnvironment: ['Dedicated environment', 'Shared environment', 'No test environment', 'Not sure'],
    },
    privacyNote: 'Please do not include source code, credentials or confidential documents in this form.',
    submit: 'Submit request',
  },

  privacy: {
    title: 'Privacy notice',
    sections: [
      {
        title: 'Data controller',
        text: 'This website is operated by Aut&motion (company number BE 0736.486.752), represented by Gauthier Horlait, Rue de Sty 10, 4219 Meeffe, Belgium. Email: contact@motionia.be. Phone: +32 479 91 65 04.',
      },
      {
        title: 'Data collected',
        text: 'The contact and assessment forms collect professional contact details and information about your application. We only ask for what is needed to answer your request.',
      },
      {
        title: 'How your request is handled',
        text: 'When you submit a form, its content is sent by email to the MotionIA team through Resend, our email delivery provider, using its European region. The website itself does not store your data in a database.',
      },
      {
        title: 'Purpose and retention',
        text: 'Your data is used solely to answer your request and qualify a potential project. It is not sold, nor used for unrelated marketing. Data from requests that do not lead to a collaboration is kept for no longer than 3 years after our last exchange. If a request leads to a collaboration, data is kept for the duration of the business relationship and then for as long as our legal obligations require.',
      },
      {
        title: 'Your rights',
        text: 'Under the GDPR you have the right to access, rectify and erase your data, to restrict or object to its processing, and to data portability. To exercise these rights, write to contact@motionia.be. You may also lodge a complaint with the Belgian Data Protection Authority (www.dataprotectionauthority.be).',
      },
    ],
  },

  /** Automatic acknowledgement emailed to visitors after a form submission (fixed text, no visitor input). */
  acknowledgement: {
    subject: 'We have received your request – MotionIA',
    greeting: 'Hello,',
    received: {
      contact: 'Thank you for contacting MotionIA. We have received your message and a quality engineer will get back to you shortly.',
      assessment: 'Thank you for your assessment request. We have received the information about your application and a quality engineer will get back to you shortly to discuss its scope and complexity.',
    },
    followUp: 'If you have anything to add, simply reply to this email or message us on WhatsApp at +32 479 91 65 04.',
    signOff: 'Kind regards,',
    signature: 'The MotionIA team',
    notice: 'This email was sent automatically following a request made on motionia.be. If you did not make this request, you can ignore this message.',
  },

  notFound: {
    title: 'This page does not exist.',
    text: 'The link may be broken or the page may have moved.',
    back: 'Back to home',
  },
};

export type Dictionary = typeof en;
