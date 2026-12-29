import { sealGuests } from "@/lib/realtime/guests";

const noStore = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  const { equeueId } = await request.json();
  return Response.json(await sealGuests(equeueId), { headers: noStore });
}
