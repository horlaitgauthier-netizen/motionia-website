import { rules, type Schema } from './validation';

const { required, email, phone, consent, max } = rules;
const SHORT = 160;
const LONG = 4000;

/**
 * Stable option keys for select fields. Dictionaries hold the labels in the same order,
 * so submitted values stay language-independent (ready for a future CRM or SaaS backend).
 */
export const assessmentOptions = {
  applicationType: ['web', 'mobile', 'desktop', 'api', 'embedded', 'other'],
  applicationSize: ['small', 'medium', 'large', 'very-large'],
  numberOfUsers: ['lt-100', '100-1k', '1k-10k', 'gt-10k', 'unknown'],
  numberOfModules: ['1-5', '6-15', '16-40', 'gt-40', 'unknown'],
  apiAvailability: ['documented', 'undocumented', 'none', 'unknown'],
  hardware: ['no', 'yes'],
  existingTests: ['none', 'manual', 'some', 'extensive'],
  ciCdPlatform: ['none', 'azure-devops', 'github-actions', 'gitlab-ci', 'jenkins', 'other'],
  sourceCodeAccess: ['yes', 'nda', 'no', 'to-discuss'],
  testEnvironment: ['dedicated', 'shared', 'none', 'unknown'],
} as const;

export type AssessmentSelect = keyof typeof assessmentOptions;

export const contactSubjects = ['general', 'assessment', 'automation', 'ci-cd', 'partnership', 'other'] as const;

export const contactSchema = {
  name: [required, max(SHORT)],
  company: [required, max(SHORT)],
  email: [required, email, max(254)],
  phone: [phone, max(30)],
  subject: [required],
  message: [required, max(LONG)],
  consent: [consent],
} satisfies Schema<string>;

export type ContactField = keyof typeof contactSchema;

export const assessmentSchema = {
  companyName: [required, max(SHORT)],
  contactName: [required, max(SHORT)],
  email: [required, email, max(254)],
  applicationName: [required, max(SHORT)],
  applicationType: [required],
  technologyStack: [max(LONG)],
  applicationSize: [required],
  numberOfUsers: [],
  numberOfModules: [],
  apiAvailability: [],
  externalDependencies: [max(LONG)],
  hardware: [],
  hardwareDetails: [max(LONG)],
  existingTests: [],
  ciCdPlatform: [],
  sourceCodeAccess: [],
  testEnvironment: [],
  mainChallenges: [required, max(LONG)],
  additionalInformation: [max(LONG)],
  consent: [consent],
} satisfies Schema<string>;

export type AssessmentField = keyof typeof assessmentSchema;
