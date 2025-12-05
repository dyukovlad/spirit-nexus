import { Yokai, ThreatLevel, Status } from '@/shared/types/yokai';
import { v4 as uuidv4 } from 'uuid';

// Common yokai names for our mock data
const YOKAI_NAMES = [
  'Kitsune', 'Oni', 'Tengu', 'Kappa', 'Raiju', 'Bakeneko', 'Zashiki-warashi', 
  'Umibozu', 'Nue', 'Kijimuna', 'Yamamba', 'Funayurei', 'Shutoku', 'Noppera-bo',
  'Tenbo', 'Ushi-oni', 'Kuda-gitsune', 'Mujina', 'Tsuchigumo', 'Nurarihyon'
];

const LOCATIONS = [
  'Shinjuku', 'Ginza', 'Asakusa', 'Harajuku', 'Shibuya', 'Roppongi', 
  'Akihabara', 'Ikebukuro', 'Shiodome', 'Tamachi', 'Hamamatsucho', 'Tokyo Station'
];

/**
 * Generate a random yokai object
 */
export const generateRandomYokai = (): Yokai => {
  const name = YOKAI_NAMES[Math.floor(Math.random() * YOKAI_NAMES.length)];
  const location = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
  
  // Random threat level with weighted probability (more likely to be lower threat)
  const threatLevels: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical'];
  const threatProbabilities = [0.4, 0.3, 0.2, 0.1]; // Higher threat levels are less common
  
  let threatLevel: ThreatLevel = 'Low';
  const rand = Math.random();
  let cumulativeProbability = 0;
  
  for (let i = 0; i < threatLevels.length; i++) {
    cumulativeProbability += threatProbabilities[i];
    if (rand <= cumulativeProbability) {
      threatLevel = threatLevels[i];
      break;
    }
  }
  
  // Random status
  const statuses: Status[] = ['Active', 'Captured', 'Escaped'];
  const status = statuses[Math.floor(Math.random() * statuses.length)] as Status;
  
  const now = new Date().toISOString();
  
  return {
    id: uuidv4(),
    name,
    threatLevel,
    location,
    status,
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * Generate multiple random yokai
 */
export const generateRandomYokaiList = (count: number): Yokai[] => {
  return Array.from({ length: count }, generateRandomYokai);
};

/**
 * Find a yokai by ID in a list
 */
export const findYokaiById = (id: string, yokaiList: Yokai[]): Yokai | undefined => {
  return yokaiList.find(yokai => yokai.id === id);
};

/**
 * Update a yokai's status in a list
 */
export const updateYokaiStatus = (id: string, status: Status, yokaiList: Yokai[]): Yokai[] => {
  return yokaiList.map(yokai => 
    yokai.id === id 
      ? { ...yokai, status, updatedAt: new Date().toISOString() } 
      : yokai
  );
};

/**
 * Update a yokai's threat level in a list
 */
export const updateYokaiThreatLevel = (id: string, threatLevel: ThreatLevel, yokaiList: Yokai[]): Yokai[] => {
  return yokaiList.map(yokai => 
    yokai.id === id 
      ? { ...yokai, threatLevel, updatedAt: new Date().toISOString() } 
      : yokai
  );
};