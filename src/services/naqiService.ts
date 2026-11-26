// Central Pollution Control Board (CPCB) India NAQI calculator
// Calculates sub-indices for PM2.5 and PM10 according to official Indian Ministry of Environment & Forests standards

export type AQIStandard = 'CPCB_INDIA' | 'US_EPA';

export interface NAQIBreakpoint {
  cLow: number;
  cHigh: number;
  iLow: number;
  iHigh: number;
}

export interface NAQICategory {
  category: 'Good' | 'Satisfactory' | 'Moderate' | 'Poor' | 'Very Poor' | 'Severe';
  min: number;
  max: number;
  colorClass: string;
  badgeBg: string;
  badgeText: string;
  healthStatement: string;
}

export const CPCB_CATEGORIES: NAQICategory[] = [
  {
    category: 'Good',
    min: 0,
    max: 50,
    colorClass: 'emerald',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    badgeText: 'Minimal health impact. Clean air sanctuary.',
    healthStatement: 'Air is clean. Perfect window for morning workouts and full cross-ventilation.',
  },
  {
    category: 'Satisfactory',
    min: 51,
    max: 100,
    colorClass: 'teal',
    badgeBg: 'bg-teal-500/10 border-teal-500/30 text-teal-400',
    badgeText: 'Minor breathing discomfort to sensitive people.',
    healthStatement: 'Acceptable air quality. Normal daily activities permitted.',
  },
  {
    category: 'Moderate',
    min: 101,
    max: 200,
    colorClass: 'amber',
    badgeBg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    badgeText: 'Breathing discomfort to asthmatics and elderly.',
    healthStatement: 'Unfavorable for prolonged outdoor cardio. Keep toddlers and seniors indoors.',
  },
  {
    category: 'Poor',
    min: 201,
    max: 300,
    colorClass: 'orange',
    badgeBg: 'bg-orange-500/10 border-orange-500/30 text-orange-400',
    badgeText: 'Breathing discomfort to most people on prolonged exposure.',
    healthStatement: 'Thermal inversion pool trapping particulates. Wear N95 outdoors, avoid morning ventilation.',
  },
  {
    category: 'Very Poor',
    min: 301,
    max: 400,
    colorClass: 'rose',
    badgeBg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    badgeText: 'Respiratory illness on prolonged exposure.',
    healthStatement: 'Emergency smog conditions. Seal all exterior doors, run purifiers continuously.',
  },
  {
    category: 'Severe',
    min: 401,
    max: 500,
    colorClass: 'purple',
    badgeBg: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
    badgeText: 'Affects healthy people and severely impacts vulnerable groups.',
    healthStatement: 'Hazardous air emergency. Strictly zero outdoor exertion. Active DIY Corsi-Rosenthal filtration essential.',
  },
];

// CPCB Sub-index Breakpoints for PM2.5 (24-hour average µg/m³)
const PM25_BREAKPOINTS: NAQIBreakpoint[] = [
  { cLow: 0, cHigh: 30, iLow: 0, iHigh: 50 },
  { cLow: 31, cHigh: 60, iLow: 51, iHigh: 100 },
  { cLow: 61, cHigh: 90, iLow: 101, iHigh: 200 },
  { cLow: 91, cHigh: 120, iLow: 201, iHigh: 300 },
  { cLow: 121, cHigh: 250, iLow: 301, iHigh: 400 },
  { cLow: 250.1, cHigh: 500, iLow: 401, iHigh: 500 },
];

export class IndianNAQIService {
  // Convert PM2.5 (µg/m³) directly to official CPCB Indian NAQI Index
  public static calculateIndianNAQI(pm25UgM3: number): { naqi: number; category: NAQICategory } {
    const conc = Math.max(0, pm25UgM3);
    let naqi = 500;

    for (const bp of PM25_BREAKPOINTS) {
      if (conc >= bp.cLow && conc <= bp.cHigh) {
        naqi = Math.round(
          ((bp.iHigh - bp.iLow) / (bp.cHigh - bp.cLow)) * (conc - bp.cLow) + bp.iLow
        );
        break;
      }
    }

    if (conc > 500) {
      naqi = 500;
    }

    const category =
      CPCB_CATEGORIES.find(c => naqi >= c.min && naqi <= c.max) ||
      CPCB_CATEGORIES[CPCB_CATEGORIES.length - 1];

    return { naqi, category };
  }
}
