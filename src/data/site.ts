export interface ContactLinks {
  linkedin?: string;
  email?: string;
}

export const site = {
  name: 'Triet/Phil notes',
  /** Wordmark parts: primary in --ink, suffix in --muted. */
  wordmark: { primary: 'Triet/Phil', suffix: 'notes' },
  description: 'Data, code, and everything in between.',
  githubUrl: 'https://github.com/trietle243',
  contact: {
    linkedin: 'https://www.linkedin.com/in/trietle243/',
    email: 'trietle243work@outlook.com',
  } as ContactLinks,
};
