import { NextRequest } from 'next/server';
import { getAllYokai } from '@/shared/store/yokai-store';

export async function GET(request: NextRequest) {
  try {
    // Return the current list of yokai
    const yokaiList = getAllYokai();
    return Response.json(yokaiList);
  } catch (error) {
    console.error('Error fetching yokai:', error);
    return Response.json(
      { error: 'Failed to fetch yokai' },
      { status: 500 }
    );
  }
}