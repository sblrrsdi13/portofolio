export interface Experience {
  role: string;
  company: string;
  period: string;
  employmentType?: string;
  location?: string;
  description?: string;
  highlights: string[];
  id?: Partial<
    Pick<
      Experience,
      'period' | 'employmentType' | 'location' | 'description' | 'highlights'
    >
  >;
}
