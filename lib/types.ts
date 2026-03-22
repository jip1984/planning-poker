export type Score = 1 | 3 | 5 | 8 | 13 | 'pass';

export type Participant = {
  id: string;
  name: string;
};

export type VoteMap = Record<string, Score | null>;