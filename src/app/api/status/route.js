import { NextResponse } from 'next/server';
import { isConnected } from '@/lib/mongodb';

export async function GET() {
  return NextResponse.json({
    connected: isConnected(),
  });
}
