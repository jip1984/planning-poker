"use client";

import { Score, VoteMap } from "@/lib/types";
import { scoreStyles } from "@/lib/constants";

type ScoreVotingGridProps = {
  scores: Score[];
  currentUser: string | null;
  votes: VoteMap;
  onVote: (score: Score) => void;
  disabled?: boolean;
};

export function ScoreVotingGrid({
  scores,
  currentUser,
  votes,
  onVote,
  disabled = false,
}: ScoreVotingGridProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className={`flex flex-wrap justify-center gap-5 ${disabled ? "pointer-events-none opacity-40" : ""}`}
      >
        {scores.map((score) => {
          const isSelected = currentUser ? votes[currentUser] === score : false;
          const isQuestionMark = score === "pass";

          return (
            <button
              key={score}
              type="button"
              onClick={() => onVote(score)}
              disabled={!currentUser || disabled}
              className={[
                "flex h-32 w-24 items-center justify-center rounded-2xl text-4xl font-bold text-white",
                "transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
                "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none",
                scoreStyles[score],
                isSelected ? "ring-4 ring-slate-900 ring-offset-4" : "",
              ].join(" ")}
            >
              {isQuestionMark ? "?" : score}
            </button>
          );
        })}
      </div>

      {disabled && (
        <p className="text-sm text-slate-400">
          Waiting for the host to set a ticket title…
        </p>
      )}
    </div>
  );
}
