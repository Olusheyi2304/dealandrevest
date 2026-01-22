import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
  cookies().delete('dvarahx_token');
  return NextResponse.json({ success: true });
}
