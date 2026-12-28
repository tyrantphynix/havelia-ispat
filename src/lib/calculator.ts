export type CalcTab = 'tmt' | 'plate' | 'pipe' | 'tube' | 'flat' | 'angle' | 'channel';

export interface SectionWeight {
  id: string;
  label: string;
  kgPerMeter: number;
}

/** Mild steel nominal density in kg/m³ */
export const STEEL_DENSITY = 7850;

/** Indicative IS 808 nominal weights (kg/m) for equal MS Angles */
export const ANGLE_SECTIONS: SectionWeight[] = [
  { id: 'ISA 25x25x3', label: 'ISA 25 × 25 × 3 mm', kgPerMeter: 1.1 },
  { id: 'ISA 35x35x5', label: 'ISA 35 × 35 × 5 mm', kgPerMeter: 2.6 },
  { id: 'ISA 40x40x5', label: 'ISA 40 × 40 × 5 mm', kgPerMeter: 3.0 },
  { id: 'ISA 50x50x5', label: 'ISA 50 × 50 × 5 mm', kgPerMeter: 3.8 },
  { id: 'ISA 50x50x6', label: 'ISA 50 × 50 × 6 mm', kgPerMeter: 4.5 },
  { id: 'ISA 65x65x6', label: 'ISA 65 × 65 × 6 mm', kgPerMeter: 5.8 },
  { id: 'ISA 75x75x6', label: 'ISA 75 × 75 × 6 mm', kgPerMeter: 6.8 },
  { id: 'ISA 75x75x8', label: 'ISA 75 × 75 × 8 mm', kgPerMeter: 8.9 },
  { id: 'ISA 90x90x8', label: 'ISA 90 × 90 × 8 mm', kgPerMeter: 10.8 },
  { id: 'ISA 100x100x8', label: 'ISA 100 × 100 × 8 mm', kgPerMeter: 12.1 },
  { id: 'ISA 100x100x10', label: 'ISA 100 × 100 × 10 mm', kgPerMeter: 14.9 },
];

/** Indicative IS 808 nominal weights (kg/m) for MS Channels (ISMC) */
export const CHANNEL_SECTIONS: SectionWeight[] = [
  { id: 'ISMC 75', label: 'ISMC 75 × 40 mm', kgPerMeter: 7.14 },
  { id: 'ISMC 100', label: 'ISMC 100 × 50 mm', kgPerMeter: 9.56 },
  { id: 'ISMC 125', label: 'ISMC 125 × 65 mm', kgPerMeter: 13.1 },
  { id: 'ISMC 150', label: 'ISMC 150 × 75 mm', kgPerMeter: 16.8 },
  { id: 'ISMC 175', label: 'ISMC 175 × 75 mm', kgPerMeter: 19.6 },
  { id: 'ISMC 200', label: 'ISMC 200 × 75 mm', kgPerMeter: 22.3 },
  { id: 'ISMC 250', label: 'ISMC 250 × 80 mm', kgPerMeter: 30.6 },
  { id: 'ISMC 300', label: 'ISMC 300 × 90 mm', kgPerMeter: 36.3 },
];

export const TMT_DIAMETERS = [6, 8, 10, 12, 16, 20, 25, 28, 32, 40];

export function toMeters(length: number, unit: 'm' | 'ft'): number {
  return unit === 'ft' ? length * 0.3048 : length;
}

/** Nominal TMT / round bar kg per meter: D² / 162 */
export function calcTmtKgPerMeter(diameterMm: number): number {
  if (diameterMm <= 0) return 0;
  return (diameterMm * diameterMm) / 162;
}

/** Steel plate / sheet weight (kg) for a single piece */
export function calcPlatePieceKg(lengthM: number, widthMm: number, thicknessMm: number): number {
  if (lengthM <= 0 || widthMm <= 0 || thicknessMm <= 0) return 0;
  const widthM = widthMm / 1000;
  const thickM = thicknessMm / 1000;
  return lengthM * widthM * thickM * STEEL_DENSITY;
}

/** Round hollow pipe (CHS) kg/m: (OD - t) * t * 0.02466 */
export function calcPipeKgPerMeter(odMm: number, thicknessMm: number): number {
  if (odMm <= 0 || thicknessMm <= 0 || thicknessMm * 2 >= odMm) return 0;
  return (odMm - thicknessMm) * thicknessMm * 0.02466;
}

/** Square / Rectangular hollow tube (SHS/RHS) approximate kg/m */
export function calcTubeKgPerMeter(widthMm: number, heightMm: number, thicknessMm: number): number {
  if (widthMm <= 0 || heightMm <= 0 || thicknessMm <= 0) return 0;
  const innerW = widthMm - 2 * thicknessMm;
  const innerH = heightMm - 2 * thicknessMm;
  if (innerW <= 0 || innerH <= 0) return 0;
  const areaMm2 = widthMm * heightMm - innerW * innerH;
  return (areaMm2 / 1_000_000) * STEEL_DENSITY;
}

/** Flat / Square bar kg/m */
export function calcFlatKgPerMeter(widthMm: number, thicknessMm: number): number {
  if (widthMm <= 0 || thicknessMm <= 0) return 0;
  return (widthMm / 1000) * (thicknessMm / 1000) * STEEL_DENSITY;
}

export function formatKg(val: number): string {
  return val.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
}

export function formatMt(valKg: number): string {
  return (valKg / 1000).toLocaleString('en-IN', { maximumFractionDigits: 3, minimumFractionDigits: 3 });
}

