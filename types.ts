import React from 'react';

export interface FinancialDataPoint {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface RoadmapPhase {
  id: number;
  phase: string;
  duration: string;
  items: string[];
  status: 'completed' | 'current' | 'future';
}

export enum RadarStage {
  RETRIEVE = 'Retrieve',
  ANALYZE = 'Analyze',
  DOCUMENT = 'Document',
  ADVISE = 'Advise',
  REPORT = 'Report',
}

export interface RadarAnalysisResult {
  topic: string;
  retrieve: string;
  analyze: string;
  document: string;
  advise: string;
  report: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}