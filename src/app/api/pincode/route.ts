/** Fixed answers, one for each state the pincode field can show. */
const SAMPLE: Record<string, { city: string; state: string; serviceable: boolean | null }> = {
  '342001': { city: 'Jodhpur', state: 'Rajasthan', serviceable: true },
  '110001': { city: 'New Delhi', state: 'Delhi', serviceable: true },
  '400001': { city: 'Mumbai', state: 'Maharashtra', serviceable: true },
  '411001': { city: 'Pune', state: 'Maharashtra', serviceable: null },
  '194101': { city: 'Leh', state: 'Ladakh', serviceable: false },
};

export async function GET(request: Request) {
  const answer = SAMPLE[new URL(request.url).searchParams.get('code') ?? ''];
  if (!answer) {
    return Response.json({ ok: false, error: 'Sample data only: try 342001, 411001 or 194101.' }, { status: 404 });
  }
  return Response.json({ ok: true, ...answer });
}
