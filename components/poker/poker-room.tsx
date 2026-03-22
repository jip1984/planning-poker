"use client";

import { FormEvent, useEffect, useState } from "react";
import { Participant, Score, VoteMap } from "@/lib/types";
import { PokerRoomHeader } from "@/components/poker/PokerRoomHeader";
import { EstimateDisplay } from "@/components/poker/EstimateDisplay";
import { ScoreVotingGrid } from "@/components/poker/ScoreVotingGrid";
import { AverageScoreDisplay } from "@/components/poker/AverageScoreDisplay";
import { ParticipantsPanel } from "@/components/poker/ParticipantsPanel";
import { JoinSessionModal } from "@/components/poker/JoinSessionModal";
import {
  getRoundedAverage,
  scores,
  type StoredPokerUser,
} from "@/components/poker/pokerRoom.utils";
import { TicketDetailsForm } from "./TicketDetailsForm";

type PokerRoomProps = {
  roomId: string;
};

export function PokerRoom({ roomId }: PokerRoomProps) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [votes, setVotes] = useState<VoteMap>({});
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [ticketUrl, setTicketUrl] = useState("");
  const [ticketTitle, setTicketTitle] = useState("");
  const [joinName, setJoinName] = useState("");
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isHost, setIsHost] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const hostFromQuery = params.get("host") === "true";
    const stored = localStorage.getItem("poker-user");
    const storedHostFlag =
      localStorage.getItem(`poker-host-${roomId}`) === "true";

    if (hostFromQuery) {
      localStorage.setItem(`poker-host-${roomId}`, "true");
      setIsHost(true);

      const cleanUrl = `${window.location.origin}/room/${roomId}`;
      window.history.replaceState({}, "", cleanUrl);
    } else {
      setIsHost(storedHostFlag);
    }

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

  const handleCopyInviteLink = async () => {
    const link = `${window.location.origin}/room/${roomId}`;
    await navigator.clipboard.writeText(link);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  const handleNewRound = () => {
    if (!isHost) return;

    const reset: VoteMap = {};

    participants.forEach((participant) => {
      reset[participant.id] = null;
    });

    setVotes(reset);
    setTicketUrl("");
    setTicketTitle("");
  };

  const allVoted =
    participants.length > 0 && participants.every((p) => votes[p.id] !== null);

  const numericVotes = participants
    .map((participant) => votes[participant.id])
    .filter(
      (vote): vote is Exclude<Score, "pass"> =>
        vote !== null && vote !== "pass",
    );

  const roundedAverage = getRoundedAverage(numericVotes, allVoted);

  if (!ready) return null;

  return (
    <div className="relative flex h-screen justify-center overflow-hidden bg-gray-100">
      <div className="grid h-full w-full max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_320px]">
        <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-sm">
          <PokerRoomHeader
            copied={copied}
            isHost={isHost}
            onCopyInviteLink={handleCopyInviteLink}
            onNewRound={handleNewRound}
          />

          {isHost && (
            <TicketDetailsForm
              ticketUrl={ticketUrl}
              ticketTitle={ticketTitle}
              onTicketUrlChange={setTicketUrl}
              onTicketTitleChange={setTicketTitle}
            />
          )}

          <div
            className={`flex flex-1 flex-col items-center justify-center ${
              isHost ? "" : "pt-10"
            }`}
          >
            <EstimateDisplay ticketTitle={ticketTitle} ticketUrl={ticketUrl} />

            {!isHost && (
              <ScoreVotingGrid
                scores={scores}
                currentUser={currentUser}
                votes={votes}
                onVote={handleVote}
                disabled={!ticketTitle.trim()}
              />
            )}

            <AverageScoreDisplay
              roundedAverage={roundedAverage}
              allVoted={allVoted}
            />
          </div>
        </div>

        <ParticipantsPanel
          participants={participants}
          votes={votes}
          currentUser={currentUser}
          isHost={isHost}
          allVoted={allVoted}
        />
      </div>

      <JoinSessionModal
        open={showJoinModal}
        joinName={joinName}
        onJoinNameChange={setJoinName}
        onSubmit={handleJoinSession}
      />
    </div>
  );
}
