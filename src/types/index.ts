export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  scope: 'all' | 'cacao'; // 'all' (Laura Méndez, Andrés Pineda) -> Antesala; 'cacao' (María Rojas) -> Cacao
  description: string;
}

export type Screen = 'login' | 'antesala' | 'cacao' | 'reportes';

export type WeightUnit = 't' | 'qq';

export interface BackgroundReport {
  id: string;
  filename: string;
  format: 'PDF' | 'XLS';
  size: string;
  date: string;
  chains: string[];
  period: string;
  unit: WeightUnit;
  zones: string;
  status: 'completed' | 'generating' | 'error';
  progress?: number;
  progressStep?: string;
  eta?: string;
  errorMessage?: string;
  verified?: boolean;
}

export interface ReportPreloadParams {
  chain: string;
  period: string;
  unit?: WeightUnit;
}

export interface AlertItem {
  id: string;
  category: 'Calidad' | 'Reporte' | 'Consistencia' | 'Certificación';
  title: string;
  description: string;
  zone: string;
  coop?: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
  resolved?: boolean;
}
