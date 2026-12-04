import aboutYaml from '../../../content/about.yaml?raw';
import { parse } from 'yaml';

export type AboutLocale = 'en' | 'es';

interface LocalizedProfile {
  eyebrow: string;
  role: string;
  /** One-line evidence shown under the role (current company, strongest result). */
  proof?: string;
  bio: string;
  location: string;
}

interface AboutContent {
  profile: {
    name: string;
    content: Record<AboutLocale, LocalizedProfile>;
  };
}

const aboutContent = parse(aboutYaml) as AboutContent;

export function getAbout(locale: AboutLocale) {
  return {
    name: aboutContent.profile.name,
    ...aboutContent.profile.content[locale],
  };
}
