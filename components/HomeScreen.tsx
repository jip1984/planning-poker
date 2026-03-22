"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, ArrowRight } from "lucide-react";

function generateRoomCode() {
  return Math.random().toString(36).slice(2, 8);
}

export default function HomeScreen() {
  const router = useRouter();

  const handleCreateRoom = () => {
    const roomId = generateRoomCode();
    router.push(`/room/${roomId}`);
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        {/* HEADER */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-slate-900 shadow-sm">
            <Image
              src="/pokerchip.png"
              alt="Poker chip"
              width={64}
              height={64}
              className="object-contain"
              priority
            />
          </div>

          <h1 className="text-5xl font-semibold tracking-tight text-slate-900">
            Poker Planning
          </h1>

          <p className="mt-3 text-lg text-slate-500">
            Estimate tickets as a team
          </p>
        </div>

        {/* CARD */}
        <div className="mt-10 rounded-3xl">
          <button
            onClick={handleCreateRoom}
            className="flex w-full items-center justify-between rounded-2xl bg-slate-900 px-6 py-6 text-left text-white transition hover:bg-slate-800"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Plus className="h-5 w-5" />
              </div>

              <span className="text-2xl font-semibold">Create a Room</span>
            </div>

            <ArrowRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </main>
  );
}
