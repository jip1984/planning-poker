"use client";

import { scoreStyles } from "@/lib/constants";

type AverageScoreDisplayProps = {
  roundedAverage: 1 | 3 | 5 | 8 | 13 | null;
  allVoted: boolean;
};

export function AverageScoreDisplay({
  roundedAverage,
  allVoted,
}: AverageScoreDisplayProps) {
  return (
    <div className="mt-12 flex flex-col items-center">
      <p className="text-xl font-semibold text-slate-800">Average Score</p>

      {roundedAverage ? (
        <div
          className={`mt-4 flex h-32 w-24 items-center justify-center rounded-2xl text-4xl font-bold text-white ${scoreStyles[roundedAverage]}`}
        >
          {roundedAverage}
        </div>
      ) : allVoted ? (
        <p className="mt-4 text-sm text-slate-400">No numeric votes submitted</p>
      ) : (
        <p className="mt-4 text-sm text-slate-400">Waiting for everyone to vote</p>
      )}
    </div>
  );
}