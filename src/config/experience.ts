import type { Experience } from '@/types/experience';

const items: Experience[] = [
  {
    role: 'Admin Pod',
    company: 'DB LOGISTICS',
    employmentType: 'Full-time',
    period: 'Dec 2026 – Present',
    location: 'Cibinong, West Java, Indonesia · Hybrid',
    highlights: ['Data Entry', 'Microsoft Excel'],
    id: {
      period: 'Des 2026 – Sekarang',
      employmentType: 'Penuh waktu',
      location: 'Cibinong, Jawa Barat, Indonesia · Hibrida',
      highlights: ['Entri data', 'Microsoft Excel'],
    },
  },
  {
    role: 'Founder & Lead Roblox Developer Experience',
    company: 'Grand Genesis Studio (comunity)',
    period: '2025 - 2026',
    id: {
      period: '2025 – 2026',
      description:
        'Saya mengembangkan dan memelihara pengalaman klub malam Roblox dengan interaksi pemain, efek visual, dan optimasi performa multipemain.',
      highlights: [
        'Skrip Luau',
        'Arsitektur modular',
        'Pengembangan mandiri di Roblox Studio',
        'Sistem permainan',
        'UI dan UX',
        'Pencahayaan dan efek visual',
        'Optimasi performa',
      ],
    },
    description:
      'Developing and maintaining a Roblox nightclub experience featuring immersive environments, interactive gameplay systems, visual effects, and optimized multiplayer performance.',
    highlights: [
      'Luau scripting',
      'modular script architecture',
      'Roblox Studio Solo development',
      'Nightclub gameplay systems',
      'Interactive UI & UX',
      'Lighting & visual effects',
      'Performance optimization',
    ],
  },
  {
    role: 'Telesales',
    company: 'Home Credit Indonesia',
    employmentType: 'Contract',
    period: 'Jul 2023 – Aug 2023',
    location: 'South Jakarta, Jakarta, Indonesia · On-site',
    description:
      'I made outbound calls to offer financing products and managed customer data in the CRM system.',
    highlights: ['Customer Relationship Management (CRM)', 'Microsoft 365'],
    id: {
      period: 'Jul 2023 – Agu 2023',
      employmentType: 'Kontrak',
      location: 'Jakarta Selatan, Jakarta, Indonesia · Di lokasi',
      description:
        'Saya melakukan panggilan telepon keluar untuk menawarkan produk pembiayaan dan mengelola data pelanggan dalam sistem CRM.',
    },
  },
];

export const experienceConfig = {
  sectionLabel: 'Experience',
  title: 'My work history',
  description:
    'My experience spans logistics administration, Roblox development, and telesales.',
  items,
};
