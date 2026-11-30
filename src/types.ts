export interface Skill {
  name: string;
  category: string;
  level: number; // 1-100
  iconName: string;
  description: string;
}

export interface SkillItem {
  name: string;
  iconName: string;
  description: string;
  level?: number;
  highlight?: boolean;
}

export interface SkillSubGroup {
  label: string;
  skills: SkillItem[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  iconName: string;
  subGroups: SkillSubGroup[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  role?: string;
  organization?: string;
  techStack: string[];
  category: 'Web Development' | 'Full Stack' | 'UI/UX' | 'Data Analytics' | 'Scientific Paper';
  image: string;
  posterImage?: string;
  proofPhotos?: { url: string; caption?: string }[];
  status: string;
  githubUrl?: string;
  liveUrl?: string;
  features?: string[];
  essayUrl?: string;
  isScientificPaper?: boolean;
  paperAuthors?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  rank: string;
  competition: string;
  year: string;
  organizer: string;
  projectName: string;
  description: string;
  contributions: string[];
  tags: string[];
  essayUrl?: string;
  image?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  categoryBadge?: string;
  iconName?: string;
  description?: string;
  responsibilities?: string[];
  skillsUsed: string[];
  image?: string;
  images?: string[];
  imageCaption?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  topics: string[];
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  courses?: string[];
  recipient?: string;
  description?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: 'Native' | 'Fluent' | 'Intermediate' | 'Basic';
  percentage: number;
  details: string;
  flagCode: string;
}

export interface EducationItem {
  institution: string;
  major: string;
  period: string;
  location?: string;
  status?: string;
  highlight?: string;
}

export interface HobbyItem {
  title: string;
  description: string;
  iconName?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
