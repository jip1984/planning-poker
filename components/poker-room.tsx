"use client";

import { useMemo, useState } from "react";
import { Participant, Score, VoteMap } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { scoreStyles } from "@/lib/constants";

const scores: Score[] = [1, 3, 5, 8, 13];

type PokerRoomProps = {
  roomId: string;
};

export function PokerRoom({ roomId }: PokerRoomProps) {
  const [participants] = useState<Participant[]>([
    { id: "u1", name: "jon" },
    { id: "u2", name: "bob" },
    { id: "u3", name: "tom" },
    { id: "u4", name: "sarah" },
    { id: "u5", name: "mike" },
  ]);

  const [currentUser] = useState("u1");
  const [story, setStory] = useState("");

  const initialVotes = useMemo<VoteMap>(() => {
    const startingVotes: VoteMap = {};

    participants.forEach((participant) => {
      startingVotes[participant.id] = null;
    });

    return startingVotes;
  }, [participants]);

  const [votes, setVotes] = useState<VoteMap>(initialVotes);

  const handleVote = (score: Score) => {
    setVotes((prev) => ({
      ...prev,
      [currentUser]: score,
    }));
  };

  const allVoted = participants.every(
    (participant) => votes[participant.id] !== null,
  );

  const revealedVotes = allVoted
    ? participants.map((participant) => votes[participant.id]!)
    : [];

  const average =
    allVoted && revealedVotes.length > 0
      ? (
          revealedVotes.reduce((sum, value) => sum + value, 0) /
          revealedVotes.length
        ).toFixed(1)
      : null;

  const newRound = () => {
    const resetVotes: VoteMap = {};

    participants.forEach((participant) => {
      resetVotes[participant.id] = null;
    });

    setVotes(resetVotes);
    setStory("");
  };

  const handleCopyInviteLink = async () => {
    const inviteLink =
      typeof window !== "undefined"
        ? `${window.location.origin}/room/${roomId}`
        : `/room/${roomId}`;

    try {
      await navigator.clipboard.writeText(inviteLink);
    } catch {
      console.error("Failed to copy invite link");
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-gray-100 flex justify-center">
      <div className="w-full max-w-6xl h-full grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_320px]">
        <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col h-full overflow-hidden">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-semibold text-slate-900">
                Room {roomId}
              </h1>
              <button
                type="button"
                onClick={handleCopyInviteLink}
                className="mt-2 text-slate-500 hover:underline"
              >
                Copy invite link
              </button>
            </div>

            <Button onClick={newRound}>New Round</Button>
          </div>

          <div className="mt-8">
            <Input
              placeholder="e.g. JIRA-1234 — Add user profile page"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              className="h-14"
            />
          </div>

          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="flex flex-wrap justify-center gap-5">
              {scores.map((score) => {
                const isSelected = votes[currentUser] === score;

                return (
                  <button
                    key={score}
                    type="button"
                    onClick={() => handleVote(score)}
                    className={[
                      "h-32 w-24 rounded-2xl flex items-center justify-center text-4xl font-bold text-white",
                      "transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
                      scoreStyles[score],
                      isSelected ? "ring-4 ring-slate-900 ring-offset-4" : "",
                    ].join(" ")}
                  >
                    {score}
                  </button>
                );
              })}
            </div>

            <div className="mt-12 flex flex-col items-center">
              <p className="text-xl font-semibold text-slate-800">
                Average Score
              </p>

              {average ? (
                <div className="mt-4 rounded-2xl bg-orange-500 px-6 py-3 text-2xl font-bold text-white">
                  {average}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-400">
                  Waiting for everyone to vote
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm flex flex-col h-full overflow-hidden">
          <h2 className="text-xl font-semibold text-slate-700">
            PARTICIPANTS ({participants.length})
          </h2>

          <div className="mt-5 flex-1 overflow-y-auto space-y-3 pr-1">
            {participants.map((participant) => {
              const initial = participant.name.charAt(0).toUpperCase();

              return (
                <div
                  key={participant.id}
                  className="flex items-center justify-between bg-slate-50 rounded-2xl px-4 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-700">
                      {initial}
                    </div>

                    <span className="font-medium text-slate-900">
                      {participant.name}{" "}
                      {participant.id === currentUser && "(you)"}
                    </span>
                  </div>

                  {allVoted ? (
                    <div
                      className={`px-4 py-2 rounded-xl text-white font-bold ${
                        scoreStyles[votes[participant.id]!]
                      }`}
                    >
                      {votes[participant.id]}
                    </div>
                  ) : (
                    <span className="text-sm text-slate-400">
                      {votes[participant.id] ? "Voted" : "Waiting"}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
