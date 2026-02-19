
export interface ResumeBasics {
  name: string;
  email: string;
  phone: string;
  location: string;
  headline: string;
  skills: string[];
}

export interface ResumeAbout {
  paragraph: string;
  shortBio: string;
  targetOccupation: string;
  suggestions: string[];
}

export interface ResumeExperience {
  id: string;
  company: string;
  title: string;
  duration: string;
  responsibilities: [string, string, string];
}

export interface ResumeEducation {
  id: string;
  institution: string;
  degree: string;
  year: string;
}

export interface ResumeProject {
  id: string;
  title: string;
  description: string;
  evidenceType: 'url' | 'upload';
  evidenceValue: string;
}

export interface ResumeData {
  basics: ResumeBasics;
  about: ResumeAbout;
  experience: ResumeExperience[];
  education: ResumeEducation[];
  projects: ResumeProject[];
}
