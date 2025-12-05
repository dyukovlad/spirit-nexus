import { NextRequest } from 'next/server';
import { getYokaiById, updateYokaiStatusInStore } from '@/shared/store/yokai-store';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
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
    
    // Simulate 30% chance of API error for capture functionality
    if (Math.random() < 0.3) {
      return Response.json(
        { error: 'Capture failed - the yokai escaped!' },
        { status: 500 }
      );
    }
    
    // Update yokai status to "Captured"
    const updatedYokai = updateYokaiStatusInStore(id, 'Captured');
    
    if (!updatedYokai) {
      return Response.json(
        { error: 'Failed to update yokai status' },
        { status: 500 }
      );
    }
    
    return Response.json(updatedYokai);
  } catch (error) {
    console.error('Error capturing yokai:', error);
    return Response.json(
      { error: 'Failed to capture yokai' }, 
      { status: 500 }
    );
  }
}