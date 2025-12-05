import { Yokai, Status, ThreatLevel } from '@/shared/types/yokai';
import { generateRandomYokaiList, findYokaiById, updateYokaiStatus, updateYokaiThreatLevel } from '@/shared/lib/yokai-utils';

// Initialize yokai store with mock data
let yokaiStore: Yokai[] = generateRandomYokaiList(10);

/**
 * Get all yokai
 */
export const getAllYokai = (): Yokai[] => {
  return yokaiStore;
};

/**
 * Get a specific yokai by ID
 */
export const getYokaiById = (id: string): Yokai | undefined => {
  return findYokaiById(id, yokaiStore);
};

/**
 * Update yokai status
 */
export const updateYokaiStatusInStore = (id: string, status: Status): Yokai | undefined => {
  yokaiStore = updateYokaiStatus(id, status, yokaiStore);
  return findYokaiById(id, yokaiStore);
};

/**
 * Update yokai threat level
 */
export const updateYokaiThreatLevelInStore = (id: string, threatLevel: ThreatLevel): Yokai | undefined => {
  yokaiStore = updateYokaiThreatLevel(id, threatLevel, yokaiStore);
  return findYokaiById(id, yokaiStore);
};

/**
 * Randomly change a yokai's threat level for real-time updates
 */
export const randomlyUpdateThreatLevel = (): Yokai | undefined => {
  if (yokaiStore.length === 0) return undefined;
  
  // Select a random yokai
  const randomIndex = Math.floor(Math.random() * yokaiStore.length);
  const yokai = yokaiStore[randomIndex];
  
  // Define possible threat levels excluding the current one
  const threatLevels: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical'];
  const otherThreatLevels = threatLevels.filter(level => level !== yokai.threatLevel);
  
  // Select a random different threat level
  if (otherThreatLevels.length > 0) {
    const newThreatLevel = otherThreatLevels[Math.floor(Math.random() * otherThreatLevels.length)];
    
    // Update the yokai threat level in store
    return updateYokaiThreatLevelInStore(yokai.id, newThreatLevel);
  }
  
  return undefined;
};