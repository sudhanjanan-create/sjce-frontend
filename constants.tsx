
import React from 'react';
import { RegionData, RiskLevel, DisasterType } from './types';

export const COLORS = {
  primary: '#1E3A8A',
  accent: '#0EA5A4',
  low: '#10B981',
  medium: '#F59E0B',
  high: '#EF4444',
  bgLight: '#F9FAFB',
  bgDark: '#111827'
};

export const MOCK_REGIONS: RegionData[] = [
  {
    id: 'north-quadrant',
    name: 'North Quadrant',
    riskLevel: RiskLevel.HIGH,
    disasterType: DisasterType.FLOOD,
    riskScore: 88,
    population: 12500,
    elderlyCount: 2400,
    childrenCount: 3100,
    medicalKitsNeeded: 450,
    shelterCapacity: 1000,
    shelterOccupied: 850,
    advisory: 'Immediate evacuation for low-lying areas. Heavy rainfall expected over next 48h.'
  },
  {
    id: 'central-hub',
    name: 'Central Hub',
    riskLevel: RiskLevel.MEDIUM,
    disasterType: DisasterType.PANDEMIC,
    riskScore: 52,
    population: 45000,
    elderlyCount: 5200,
    childrenCount: 9800,
    medicalKitsNeeded: 1200,
    shelterCapacity: 5000,
    shelterOccupied: 1200,
    advisory: 'Rising cases of local infection. Maintain social distancing and monitor symptoms.'
  },
  {
    id: 'south-coast',
    name: 'South Coast',
    riskLevel: RiskLevel.LOW,
    disasterType: DisasterType.STORM,
    riskScore: 24,
    population: 8200,
    elderlyCount: 1100,
    childrenCount: 1500,
    medicalKitsNeeded: 150,
    shelterCapacity: 800,
    shelterOccupied: 100,
    advisory: 'Standard tropical weather pattern. No immediate threats.'
  }
];

export const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'How It Works', href: '/#how-it-works' },
  { name: 'Features', href: '/#features' },
  { name: 'Authorities', href: '/login' },
  { name: 'Contact', href: '/#contact' }
];
