"use client";

import { Participant, VoteMap } from "@/lib/types";
import { scoreStyles } from "@/lib/constants";

type ParticipantsPanelProps = {
  participants: Participant[];
  votes: VoteMap;
  currentUser: string | null;
  isHost: boolean;
  allVoted: boolean;
};

export function ParticipantsPanel({
  participants,
  votes,
  currentUser,
  isHost,
  allVoted,
}: ParticipantsPanelProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-sm">
      <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
        {participants.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-slate-400">No Players joined</p>
          </div>
        ) : (
          participants.map((participant) => {
            const initial = participant.name.charAt(0).toUpperCase();
            const participantVote = votes[participant.id];
            const isCurrentUser = participant.id === currentUser;

            return (
              <div
                key={participant.id}
                className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-700">
                    {initial}
                  </div>

                  <span className="font-medium text-slate-900">
                    {participant.name} {isCurrentUser && "(you)"}
                    {isHost && isCurrentUser && " • host"}
                  </span>
                </div>

                {allVoted && participantVote ? (
                  <div
                    className={`rounded-xl px-4 py-2 font-bold text-white ${
                      scoreStyles[participantVote]
                    }`}
                  >
                    {participantVote === "pass" ? "?" : participantVote}
                  </div>
                ) : (
                  <span className="text-sm text-slate-400">
                    {participantVote ? "Voted" : "Waiting"}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}