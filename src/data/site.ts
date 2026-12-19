export interface ContactLinks {
  linkedin?: string;
  email?: string;
}

export const site = {
  name: 'Triet/Phil notes',
  /** Wordmark parts: primary in --ink, suffix in --muted. */
  wordmark: { primary: 'Triet/Phil', suffix: 'notes' },
  /** Meta description for search and social previews (unchanged by the typing tagline). */
  description: 'Data, code, and everything in between.',
  /** Hero tagline phrases, typed one after another (TypingTagline). */
  taglinePhrases: ['Data Analyst', 'Wanna Engineer', 'Music Lover', 'Art Enjoyer', 'Father of 2 cats'],
  githubUrl: 'https://github.com/trietle243',
  contact: {
    linkedin: 'https://www.linkedin.com/in/trietle243/',
    email: 'trietle243work@outlook.com',
  } as ContactLinks,
};
