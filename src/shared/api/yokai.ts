import { z } from 'zod';
import { Yokai, UpdateYokai, YokaiSchema } from '@/shared/types/yokai';

// Base API URL - can be configured via environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';

/**
 * Fetch all yokai from the API
 */
export const fetchYokai = async (): Promise<Yokai[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/yokai`);
    if (!response.ok) {
      throw new Error(`Failed to fetch yokai: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Validate response using Zod
    const validatedData = z.array(YokaiSchema).parse(data);
    return validatedData;
  } catch (error) {
    console.error('Error fetching yokai:', error);
    throw error;
  }
};

/**
 * Capture a yokai by ID
 */
export const captureYokai = async (id: string): Promise<Yokai> => {
  try {
    const response = await fetch(`${API_BASE_URL}/yokai/${id}/capture`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id, status: 'Captured' }),
    });

    if (!response.ok) {
      throw new Error(`Failed to capture yokai: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // Validate response using Zod
    const validatedData = YokaiSchema.parse(data);
    return validatedData;
  } catch (error) {
    console.error('Error capturing yokai:', error);
    throw error;
  }
};

/**
 * Update yokai threat level
 */
export const updateYokaiThreatLevel = async (yokai: UpdateYokai): Promise<Yokai> => {
  try {
    const response = await fetch(`${API_BASE_URL}/yokai/${yokai.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(yokai),
    });
    
    if (!response.ok) {
      throw new Error(`Failed to update yokai: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Validate response using Zod
    const validatedData = YokaiSchema.parse(data);
    return validatedData;
  } catch (error) {
    console.error('Error updating yokai:', error);
    throw error;
  }
};