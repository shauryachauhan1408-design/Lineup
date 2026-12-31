import { sealGuests } from "@/lib/realtime/guests";

const noStore = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  const { equeueId, page } = await request.json();
  return Response.json(await sealGuests(equeueId, page), { headers: noStore });
}
