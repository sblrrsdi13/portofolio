import { projectsConfig } from './projects';
export const statsConfig = [
  { label: 'Experience', value: '1.5 Years', icon: 'briefcase' },
  {
    label: 'Projects',
    value: String(projectsConfig.projects.length),
    icon: 'folder',
  },
  { label: 'Clients', value: '4', icon: 'users' },
  { label: 'Availability', value: 'Available for Work', icon: 'check' },
] as const;
