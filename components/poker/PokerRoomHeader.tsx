"use client";

import { Button } from "@/components/ui/button";

type PokerRoomHeaderProps = {
  copied: boolean;
  isHost: boolean;
  onCopyInviteLink: () => void;
  onNewRound: () => void;
};

export function PokerRoomHeader({
  copied,
  isHost,
  onCopyInviteLink,
  onNewRound,
}: PokerRoomHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={onCopyInviteLink}
        className="inline-flex h-11 items-center rounded-full border border-slate-200 bg-slate-50 px-5 text-sm font-medium text-slate-700 transition hover:cursor-pointer hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
      >
        {copied ? "Copied!" : "Copy invite link"}
      </button>

      {isHost ? (
        <Button className="h-11 cursor-pointer px-5" onClick={onNewRound}>
          New Round
        </Button>
      ) : (
        <div className="h-11 w-[118px]" />
      )}
    </div>
  );
}
