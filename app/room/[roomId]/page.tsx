import { PokerRoom } from "@/components/poker-room";

export default async function RoomPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = await params;

  return <PokerRoom roomId={roomId as string} />;
}
