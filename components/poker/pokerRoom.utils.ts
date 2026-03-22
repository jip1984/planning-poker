import { Score } from "@/lib/types";

export const scores: Score[] = [1, 3, 5, 8, 13, "pass"];
const numericScoreOptions = [1, 3, 5, 8, 13] as const;

export type StoredPokerUser = {
  roomId: string;
  userId: string;
  userName: string;
};

export function getRoundedAverage(
  numericVotes: Array<Exclude<Score, "pass">>,
  allVoted: boolean,
): 1 | 3 | 5 | 8 | 13 | null {
  if (!allVoted || numericVotes.length === 0) return null;

  const averageRaw =
    numericVotes.reduce((sum, vote) => sum + vote, 0) / numericVotes.length;

  return numericScoreOptions.reduce((closest, score) =>
    Math.abs(score - averageRaw) < Math.abs(closest - averageRaw)
      ? score
      : closest,
  );
}
