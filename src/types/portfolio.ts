export interface SocialLink {
  id: 'linkedin' | 'orcid' | 'google-scholar' | 'researchgate' | 'email';
  label: string;
  href: string;
  handle: string;
}

export interface ProfileHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university?: string;
  location: string;
  period: string;
  status?: string;
  focus: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  department?: string;
  location: string;
  period: string;
  type?: string;
  summary?: string;
  responsibilities: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface ResearchProject {
  id: string;
  title: string;
  category: 'Pharm.D Research' | 'Clinical Research' | 'Pharmacovigilance' | 'Clinical Pharmacy';
  period: string;
  role?: string;
  studyDesign?: string;
  setting?: string;
  summary?: string;
  highlights?: string[];
  objectives?: string;
  methodology?: string;
  outcomes?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  publicationType: 'Original Research' | 'Review Article' | 'Case Series' | 'Case Report';
  journal: string;
  year: string;
  dateLabel: string;
  focusLabel?: string;
  authors?: string;
  status: string;
  doiOrReference?: string;
  abstract: string;
  externalUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  scope?: string;
  verificationUrl?: string;
}

export interface PortfolioData {
  profile: {
    brandWordmark: string;
    fullName: string;
    credentials: string;
    designation: string;
    location: string;
    availabilityNote: string;
    introduction: string;
    portraitUrl: string;
    portraitAlt: string;
    cvPath: string;
    cvFileName: string;
    email: string;
    phone?: string;
  };
  highlights: ProfileHighlight[];
  about: {
    heading: string;
    paragraphs: string[];
    clinicalInterests: string[];
    practicePhilosophy: string;
  };
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  researchProjects: ResearchProject[];
  publications: PublicationItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  socialLinks: SocialLink[];
}
