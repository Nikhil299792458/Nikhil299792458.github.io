export const flameSpeedData = [
  { h2: 0, speed: 1.0 },
  { h2: 10, speed: 1.18 },
  { h2: 20, speed: 1.42 },
  { h2: 30, speed: 1.73 },
  { h2: 40, speed: 2.08 },
  { h2: 50, speed: 2.52 },
];

export const stabilityMapData = [
  { J: 0.5, H0: 0.65, H10: 0.6, H20: 0.55, H50: 0.5 },
  { J: 1.0, H0: 0.7, H10: 0.65, H20: 0.6, H50: 0.5 },
  { J: 5.0, H0: 0.9, H10: 0.8, H20: 0.7, H50: 0.5 },
  { J: 10.0, H0: 1.1, H10: 0.95, H20: 0.9, H50: 0.6 },
];

export const damkohlerData = [
  { h2: 0, da: 0.82, tauChem: 1.0 },
  { h2: 10, da: 0.95, tauChem: 0.86 },
  { h2: 20, da: 1.18, tauChem: 0.72 },
  { h2: 30, da: 1.46, tauChem: 0.61 },
  { h2: 40, da: 1.82, tauChem: 0.52 },
  { h2: 50, da: 2.3, tauChem: 0.45 },
];

export const pressureSpectrumData = [
  { frequency: 20, psd: 0.15 },
  { frequency: 60, psd: 0.22 },
  { frequency: 120, psd: 0.72 },
  { frequency: 180, psd: 0.34 },
  { frequency: 240, psd: 0.48 },
  { frequency: 320, psd: 0.28 },
  { frequency: 420, psd: 0.18 },
  { frequency: 540, psd: 0.12 },
  { frequency: 700, psd: 0.08 },
];
