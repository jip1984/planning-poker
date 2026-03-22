"use client";

import { FormEvent, useEffect, useState } from "react";
import { Participant, Score, VoteMap } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { scoreStyles } from "@/lib/constants";

const scores: Score[] = [1, 3, 5, 8, 13, "pass"];
const numericScoreOptions = [1, 3, 5, 8, 13] as const;

type PokerRoomProps = {
  roomId: string;
};

type StoredPokerUser = {
  roomId: string;
  userId: string;
  userName: string;
};

function extractTicketKey(input: string): string {
  if (!input) return "";

  const match = input.match(/[A-Z]+-\d+/);
  return match ? match[0] : input.trim();
}

export function PokerRoom({ roomId }: PokerRoomProps) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [votes, setVotes] = useState<VoteMap>({});
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [story, setStory] = useState("");
  const [joinName, setJoinName] = useState("");
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const stored = localStorage.getItem("poker-user");

    if (!stored) {
      setShowJoinModal(true);
      setReady(true);
      return;
    }

    try {
      const parsed: StoredPokerUser = JSON.parse(stored);

      if (parsed.roomId === roomId) {
        setCurrentUser(parsed.userId);
        setShowJoinModal(false);
      } else {
        setShowJoinModal(true);
      }
    } catch {
      setShowJoinModal(true);
    }

    setReady(true);
  }, [roomId]);

  const handleJoinSession = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed = joinName.trim();
    if (!trimmed) return;

    const newUserId = `u${Date.now()}`;

    const newParticipant: Participant = {
      id: newUserId,
      name: trimmed,
    };

    setParticipants((prev) => [...prev, newParticipant]);

    setVotes((prev) => ({
      ...prev,
      [newUserId]: null,
    }));

    setCurrentUser(newUserId);

    localStorage.setItem(
      "poker-user",
      JSON.stringify({
        roomId,
        userId: newUserId,
        userName: trimmed,
      }),
    );

    setShowJoinModal(false);
  };

  const handleVote = (score: Score) => {
    if (!currentUser) return;

    setVotes((prev) => ({
      ...prev,
      [currentUser]: score,
    }));
  };

  const allVoted =
    participants.length > 0 && participants.every((p) => votes[p.id] !== null);

  const numericVotes = participants
    .map((p) => votes[p.id])
    .filter(
      (vote): vote is Exclude<Score, "pass"> =>
        vote !== null && vote !== "pass",
    );

  const averageRaw =
    allVoted && numericVotes.length > 0
      ? numericVotes.reduce((sum, v) => sum + v, 0) / numericVotes.length
      : null;

  const roundedAverage =
    averageRaw !== null
      ? numericScoreOptions.reduce((closest, score) =>
          Math.abs(score - averageRaw) < Math.abs(closest - averageRaw)
            ? score
            : closest,
        )
      : null;

  const ticketKey = extractTicketKey(story);

  const newRound = () => {
    const reset: VoteMap = {};

    participants.forEach((p) => {
      reset[p.id] = null;
    });

    setVotes(reset);
    setStory("");
  };

  const handleCopyInviteLink = async () => {
    const link = `${window.location.origin}/room/${roomId}`;
    await navigator.clipboard.writeText(link);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  if (!ready) return null;

  return (
    <div className="relative flex h-screen justify-center overflow-hidden bg-gray-100">
      <div className="grid h-full w-full max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_320px]">
        <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className="inline-flex h-11 items-center rounded-full border border-slate-200 bg-slate-50 px-5 text-sm font-medium text-slate-700 transition hover:cursor-pointer hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
            >
              {copied ? "Copied!" : "Copy invite link"}
            </button>

            <Button className="h-11 cursor-pointer px-5" onClick={newRound}>
              New Round
            </Button>
          </div>

          <div className="mt-10">
            <Input
              placeholder="e.g. https://your-domain.atlassian.net/browse/AAB-5534"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              className="h-14 text-xl"
            />
          </div>

          <div className="flex flex-1 flex-col items-center justify-center">
            <div className="mb-8 text-center">
              <h2 className="max-w-3xl break-words text-2xl font-semibold text-slate-900">
                Estimate: {ticketKey || ""}
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-5">
              {scores.map((score) => {
                const isSelected = currentUser
                  ? votes[currentUser] === score
                  : false;
                const isQuestionMark = score === "pass";

                return (
                  <button
                    key={score}
                    type="button"
                    onClick={() => handleVote(score)}
                    disabled={!currentUser}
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

            <div className="mt-12 flex flex-col items-center">
              <p className="text-xl font-semibold text-slate-800">
                Average Score
              </p>

              {roundedAverage ? (
                <div
                  className={`mt-4 flex h-32 w-24 items-center justify-center rounded-2xl text-4xl font-bold text-white ${scoreStyles[roundedAverage]}`}
                >
                  {roundedAverage}
                </div>
              ) : allVoted ? (
                <p className="mt-4 text-sm text-slate-400">
                  No numeric votes submitted
                </p>
              ) : (
                <p className="mt-4 text-sm text-slate-400">
                  Waiting for everyone to vote
                </p>
              )}
            </div>
          </div>
        </div>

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
                        {participant.name}{" "}
                        {participant.id === currentUser && "(you)"}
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
      </div>

      {showJoinModal && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <form
            onSubmit={handleJoinSession}
            className="w-80 space-y-4 rounded-xl bg-white p-6"
          >
            <h2 className="text-lg font-semibold">Join session</h2>
            <Input
              value={joinName}
              onChange={(e) => setJoinName(e.target.value)}
              placeholder="Your name"
            />
            <Button type="submit" className="w-full">
              Join
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
