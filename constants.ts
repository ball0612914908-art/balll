
import { Stock } from './types';

export const initialPortfolioData: Stock[] = [
  { ticker: 'AMZN', name: 'Amazon', percentage: 20, notes: 'กลุ่ม ฐานและเสถียรภาพ' },
  { ticker: 'GOOGL', name: 'Alphabet', percentage: 20, notes: 'กลุ่ม ฐานและเสถียรภาพ' },
  { ticker: 'NFLX', name: 'Netflix', percentage: 10, notes: 'กลุ่ม ฐานและเสถียรภาพ' },
  { ticker: 'NVDA', name: 'NVIDIA', percentage: 25, notes: 'กลุ่ม การเติบโตสูง' },
  { ticker: 'RKLB', name: 'Rocket Lab', percentage: 8, notes: 'กลุ่ม เสี่ยงสูง/เก็งกำไร' },
  { ticker: 'NVTS', name: 'Navitas Semiconductor', percentage: 5, notes: 'กลุ่ม เสี่ยงสูง/เก็งกำไร' },
  { ticker: 'ONDS', name: 'Ondas Holdings', percentage: 5, notes: 'กลุ่ม เสี่ยงสูง/เก็งกำไร' },
  { ticker: 'BURU', name: 'Nuburu', percentage: 7, notes: 'กลุ่ม เสี่ยงสูง/เก็งกำไร' }
];

export const CHART_COLORS = [
  '#4285F4', '#34A853', '#FBBC05', '#EA4335',
  '#a855f7', '#ec4899', '#6366f1', '#10b981'
];
