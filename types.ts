
export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum DisasterType {
  FLOOD = 'Flood',
  WILDFIRE = 'Wildfire',
  EARTHQUAKE = 'Earthquake',
  PANDEMIC = 'Health Outbreak',
  STORM = 'Storm'
}

export interface RegionData {
  id: string;
  name: string;
  riskLevel: RiskLevel;
  disasterType: DisasterType;
  riskScore: number;
  population: number;
  elderlyCount: number;
  childrenCount: number;
  medicalKitsNeeded: number;
  shelterCapacity: number;
  shelterOccupied: number;
  advisory: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  userType: 'PUBLIC' | 'AUTHORITY';
  role?: string;
}

export interface AIRecommendation {
  medicalKits: {
    general: number;
    pediatric: number;
    mobility: number;
  };
  reliefSupplies: {
    foodUnits: number;
    waterLiters: number;
    temporaryShelters: number;
  };
  evacuationPlan: {
    priority: string[];
    routingPath: string;
  };
}
