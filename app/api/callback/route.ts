// app/api/callback/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  console.log('[callback]', body);
  // TODO: wire to email/CRM
  return NextResponse.json({ ok: true });
}