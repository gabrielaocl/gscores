import { NextResponse } from 'next/server';
import { getLiveGamesByDate, liveSportsDataSource } from '../../../lib/live-sports-api';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const date = url.searchParams.get('date') || new Date().toISOString().slice(0, 10);

  try {
    const games = await getLiveGamesByDate(date);
    return NextResponse.json({ games, dataSource: liveSportsDataSource });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message || 'Unable to load live games.' }, { status: 500 });
  }
}
