export type IconName =
  | 'alert'
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'atom'
  | 'briefcase'
  | 'check'
  | 'close'
  | 'code'
  | 'devices'
  | 'download'
  | 'github'
  | 'info'
  | 'layers'
  | 'linkedin'
  | 'lock'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'phone'
  | 'plug'
  | 'send'
  | 'sparkles';

export type SkillIconName =
  | 'angular'
  | 'api'
  | 'bootstrap'
  | 'css3'
  | 'git'
  | 'github'
  | 'html5'
  | 'javascript'
  | 'react'
  | 'rxjs'
  | 'typescript';

export type ProjectPreview = 'assets' | 'bot' | 'coin' | 'staking' | 'wallet';
export type ProjectAccent = 'azure' | 'ember' | 'violet';

export interface NavItem {
  readonly id: string;
  readonly label: string;
}

export interface Profile {
  readonly name: string;
  readonly initials: string;
  readonly role: string;
  readonly experience: string;
  readonly phone: string;
  readonly location: string;
  readonly availability: string;
  readonly resumeUrl: string;
  readonly resumeFileName: string;
  readonly email: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
}

export interface SocialLink {
  readonly label: string;
  readonly url: string;
  readonly icon: IconName;
}

export interface AboutContent {
  readonly lead: string;
  readonly paragraphs: readonly string[];
  readonly pillars: readonly AboutPillar[];
}

export interface AboutPillar {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

export interface Skill {
  readonly name: string;
  readonly icon: SkillIconName;
  readonly category: string;
  readonly description: string;
  readonly accent: string;
}

export interface SkillGroup {
  readonly title: string;
  readonly icon: IconName;
  readonly accent: string;
  readonly items: readonly string[];
}

export interface Project {
  readonly number: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly technologies: readonly string[];
  readonly githubUrl: string;
  readonly demoUrl: string;
  readonly preview: ProjectPreview;
  readonly accent: ProjectAccent;
}

export interface ExperienceEntry {
  readonly role: string;
  readonly company: string;
  readonly period: string;
  /** Optional — leave empty to hide the employment-type label. */
  readonly type: string;
  /** Optional — leave empty to hide the location row. */
  readonly location: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly current: boolean;
}

export interface ContactMethod {
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly icon: IconName;
  readonly external: boolean;
}

export interface PortfolioData {
  readonly profile: Profile;
  readonly nav: readonly NavItem[];
  readonly socials: readonly SocialLink[];
  readonly about: AboutContent;
  readonly skills: readonly Skill[];
  readonly skillGroups: readonly SkillGroup[];
  readonly projects: readonly Project[];
  readonly experience: readonly ExperienceEntry[];
  readonly contactMethods: readonly ContactMethod[];
}
