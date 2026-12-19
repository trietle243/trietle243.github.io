export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  /** Optional bullet points, one string per bullet, shown in this order. */
  desc?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: 'Data Analyst — Sales Planning and Analysis',
    org: 'Home Credit Vietnam — HCMC',
    period: 'Sep 2026 — Current',
    desc: [
      'Building and optimizing PowerBI reports, Oracle procedures and packages for products: Stand Alone Insurance, HomePaylater, Card Insurance.',
      'Initializing and developing internal tools and standardized data pipelines for the team.',
      'Developing ETL process from Hadoop clusters to BI tools with PySpark, Hive and Iceberg tables.',
      'AI sides: developing skills and harness for using AI Agents matched with company criterias.',
    ],
  },
  {
    role: 'Data Analyst — Customer Experience',
    org: 'Mobile World Group — HCMC',
    period: 'Jul 2025 — Sep 2025',
    desc: [
      'Develop data processing pipeline for weekly report of stores reivew (BXH network with more than 4000 stores).',
      'Initialize BI tools for team adding with Excel.',
    ],
  },
  {
    role: 'Planning and Strategy',
    org: 'Lotte Vina International — HCMC',
    period: 'Aug 2024 — Jan 2025',
    desc: [
      'Market Research (both field and online).',
      'Weekly Business Performance Tracking.',
      'Support PnL to Korea HQ.',
    ],
  },
];
