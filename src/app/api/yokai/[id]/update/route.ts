import { NextRequest } from 'next/server';
import { ThreatLevel, Status } from '@/shared/types/yokai';
import { getYokaiById, updateYokaiStatusInStore, updateYokaiThreatLevelInStore } from '@/shared/store/yokai-store';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { threatLevel, status } = await request.json();

    // Validate the ID parameter
    if (!id) {
      return Response.json(
        { error: 'Yokai ID is required' },
        { status: 400 }
      );
    }

    // Check if yokai exists
    const yokai = getYokaiById(id);
    if (!yokai) {
      return Response.json(
        { error: 'Yokai not found' },
        { status: 404 }
      );
    }

    let updatedYokai;

    // Update threat level if provided
    if (threatLevel) {
      updatedYokai = updateYokaiThreatLevelInStore(id, threatLevel as ThreatLevel);
    }

    // Update status if provided
    if (status) {
      updatedYokai = updateYokaiStatusInStore(id, status as Status);
    }

    if (!updatedYokai) {
      return Response.json(
        { error: 'Failed to update yokai' },
        { status: 500 }
      );
    }

    return Response.json(updatedYokai);
  } catch (error) {
    console.error('Error updating yokai:', error);
    return Response.json(
      { error: 'Failed to update yokai' },
      { status: 500 }
    );
  }
}