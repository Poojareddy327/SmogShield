export interface RoomSimulationInput {
  roomLengthFeet: number;
  roomWidthFeet: number;
  ceilingHeightFeet: number;
  outdoorAQI: number;
  outdoorPM25: number;
  purifierType: 'none' | 'single-merv13' | 'corsi-rosenthal' | 'commercial-hepa-small' | 'commercial-hepa-large' | 'dual-corsi';
  windowDraftLevel: 'tightly-sealed' | 'minor-leaks' | 'window-cracked';
}

export interface RoomSimulationResult {
  roomVolumeCuFt: number;
  roomAreaSqFt: number;
  cadrCfm: number;
  airChangesPerHour: number;
  achRating: 'Poor (< 2 ACH)' | 'Fair (2 - 4 ACH)' | 'Good (4 - 6 ACH)' | 'Medical / Cleanroom Grade (6+ ACH)';
  minutesToSafeLevel: number; // Minutes to drop PM2.5 below 25 µg/m³
  steadyStateIndoorPM25: number;
  percentReduction: number;
  isSafeForSleeping: boolean;
  clearanceCurve: { minute: number; pm25: number }[];
}

export class AirSimulatorService {
  public static simulateRoom(input: RoomSimulationInput): RoomSimulationResult {
    const roomAreaSqFt = input.roomLengthFeet * input.roomWidthFeet;
    const roomVolumeCuFt = roomAreaSqFt * input.ceilingHeightFeet;

    // Purifier Clean Air Delivery Rate (CADR in CFM)
    let cadrCfm = 0;
    switch (input.purifierType) {
      case 'none':
        cadrCfm = 0;
        break;
      case 'single-merv13':
        cadrCfm = 180; // Single filter taped to box fan
        break;
      case 'commercial-hepa-small':
        cadrCfm = 140; // Small desktop HEPA
        break;
      case 'commercial-hepa-large':
        cadrCfm = 280; // $300 commercial HEPA tower
        break;
      case 'corsi-rosenthal':
        cadrCfm = 520; // 4-filter Corsi-Rosenthal box on medium speed
        break;
      case 'dual-corsi':
        cadrCfm = 1040; // Two Corsi-Rosenthal units
        break;
    }

    // Infiltration rate per hour (natural air leakage)
    let naturalAirChanges = 0.35;
    if (input.windowDraftLevel === 'tightly-sealed') naturalAirChanges = 0.15;
    if (input.windowDraftLevel === 'window-cracked') naturalAirChanges = 1.8;

    // Mechanical Air Changes Per Hour (ACH) = (CADR * 60) / Room Volume
    const mechanicalACH = roomVolumeCuFt > 0 ? (cadrCfm * 60) / roomVolumeCuFt : 0;
    const totalEffectiveACH = mechanicalACH + naturalAirChanges;

    let achRating: RoomSimulationResult['achRating'] = 'Poor (< 2 ACH)';
    if (totalEffectiveACH >= 6) achRating = 'Medical / Cleanroom Grade (6+ ACH)';
    else if (totalEffectiveACH >= 4) achRating = 'Good (4 - 6 ACH)';
    else if (totalEffectiveACH >= 2) achRating = 'Fair (2 - 4 ACH)';

    // Steady state indoor PM2.5 calculation
    // Indoor = Outdoor * (Infiltration / (Infiltration + CADR_rate + settling))
    const infiltrationRatio = naturalAirChanges / (totalEffectiveACH + 0.1);
    const steadyStateIndoorPM25 = Math.max(5, Math.round(input.outdoorPM25 * infiltrationRatio));
    const percentReduction = Math.max(0, Math.round(((input.outdoorPM25 - steadyStateIndoorPM25) / (input.outdoorPM25 || 1)) * 100));

    // Clearance curve over 60 minutes
    const clearanceCurve: { minute: number; pm25: number }[] = [];
    const decayRatePerMin = totalEffectiveACH / 60;
    let minutesToSafe = 999;

    for (let m = 0; m <= 60; m += 5) {
      // Exponential decay: C(t) = C_steady + (C_0 - C_steady) * e^(-k*t)
      const currentLevel = Math.round(
        steadyStateIndoorPM25 + (input.outdoorPM25 - steadyStateIndoorPM25) * Math.exp(-decayRatePerMin * m)
      );
      clearanceCurve.push({ minute: m, pm25: currentLevel });

      if (currentLevel <= 25 && minutesToSafe === 999) {
        minutesToSafe = m;
      }
    }

    if (minutesToSafe === 999 && steadyStateIndoorPM25 <= 25) {
      minutesToSafe = Math.round(Math.log((input.outdoorPM25 - steadyStateIndoorPM25) / (25 - steadyStateIndoorPM25 + 0.1)) / decayRatePerMin);
    }

    return {
      roomVolumeCuFt,
      roomAreaSqFt,
      cadrCfm,
      airChangesPerHour: Number(totalEffectiveACH.toFixed(1)),
      achRating,
      minutesToSafeLevel: minutesToSafe === 999 ? 0 : minutesToSafe,
      steadyStateIndoorPM25,
      percentReduction,
      isSafeForSleeping: steadyStateIndoorPM25 <= 25,
      clearanceCurve,
    };
  }
}
