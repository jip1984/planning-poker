"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

function generateRoomCode() {
  return Math.random().toString(36).slice(2, 8);
}

function generateUserId() {
  return `u${Date.now()}`;
}

export default function HomeScreen() {
  const router = useRouter();

  const handleCreateRoom = () => {
    const roomId = generateRoomCode();
    const userId = generateUserId();

    localStorage.setItem(
      "poker-user",
      JSON.stringify({
        roomId,
        userId,
        userName: "Host",
      }),
    );

    router.push(`/room/${roomId}?host=true`);
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 w-full overflow-hidden rounded-3xl shadow-md">
            <Image
              src="/planning.png"
              alt="Poker planning hero"
              width={800}
              height={450}
              className="w-full object-cover"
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

        <div className="mt-10 rounded-3xl">
          <button
            type="button"
            onClick={handleCreateRoom}
            className="flex w-full cursor-pointer items-center justify-center rounded-2xl bg-slate-900 px-6 py-6 text-white transition hover:bg-slate-800"
          >
            <span className="text-2xl font-semibold">Create a Room</span>
          </button>
        </div>
      </div>
    </main>
  );
}
