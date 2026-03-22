"use client";

import { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type JoinSessionModalProps = {
  open: boolean;
  joinName: string;
  onJoinNameChange: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
};

export function JoinSessionModal({
  open,
  joinName,
  onJoinNameChange,
  onSubmit,
}: JoinSessionModalProps) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
      <form
        onSubmit={onSubmit}
        className="w-80 space-y-4 rounded-xl bg-white p-6"
      >
        <h2 className="text-lg font-semibold">Join session</h2>
        <Input
          value={joinName}
          onChange={(e) => onJoinNameChange(e.target.value)}
          placeholder="Your name"
        />
        <Button type="submit" className="w-full">
          Join
        </Button>
      </form>
    </div>
  );
}
