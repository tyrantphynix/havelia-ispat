export type CalcTab = 'tmt' | 'stirrup' | 'plate' | 'pipe' | 'tube' | 'flat' | 'angle' | 'channel';

export type StirrupShape = 'rect' | 'circular';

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

/** Indicative IS 808 nominal weights (kg/m) for MS Beams / Joists (ISMB) */
export const BEAM_SECTIONS: SectionWeight[] = [
  { id: 'ISMB 100', label: 'ISMB 100 × 75 mm', kgPerMeter: 11.5 },
  { id: 'ISMB 125', label: 'ISMB 125 × 75 mm', kgPerMeter: 13.3 },
  { id: 'ISMB 150', label: 'ISMB 150 × 80 mm', kgPerMeter: 14.9 },
  { id: 'ISMB 175', label: 'ISMB 175 × 90 mm', kgPerMeter: 19.3 },
  { id: 'ISMB 200', label: 'ISMB 200 × 100 mm', kgPerMeter: 25.4 },
  { id: 'ISMB 225', label: 'ISMB 225 × 110 mm', kgPerMeter: 31.2 },
  { id: 'ISMB 250', label: 'ISMB 250 × 125 mm', kgPerMeter: 37.3 },
  { id: 'ISMB 300', label: 'ISMB 300 × 140 mm', kgPerMeter: 44.2 },
  { id: 'ISMB 350', label: 'ISMB 350 × 140 mm', kgPerMeter: 52.4 },
  { id: 'ISMB 400', label: 'ISMB 400 × 140 mm', kgPerMeter: 61.6 },
];

export interface HollowChartRow {
  size: string;
  widthMm: number;
  heightMm: number;
  thicknessMm: number;
  kgPerMeter: number;
}

/** Indicative IS 4923 Square & Rectangular Hollow Section (SHS / RHS) weights */
export const HOLLOW_SHS_RHS_CHART: HollowChartRow[] = [
  { size: '25 × 25 × 2.0 mm', widthMm: 25, heightMm: 25, thicknessMm: 2.0, kgPerMeter: 1.36 },
  { size: '40 × 40 × 2.0 mm', widthMm: 40, heightMm: 40, thicknessMm: 2.0, kgPerMeter: 2.31 },
  { size: '40 × 40 × 2.6 mm', widthMm: 40, heightMm: 40, thicknessMm: 2.6, kgPerMeter: 2.90 },
  { size: '50 × 50 × 2.5 mm', widthMm: 50, heightMm: 50, thicknessMm: 2.5, kgPerMeter: 3.60 },
  { size: '50 × 50 × 3.2 mm', widthMm: 50, heightMm: 50, thicknessMm: 3.2, kgPerMeter: 4.50 },
  { size: '60 × 40 × 2.6 mm', widthMm: 60, heightMm: 40, thicknessMm: 2.6, kgPerMeter: 3.72 },
  { size: '60 × 40 × 3.2 mm', widthMm: 60, heightMm: 40, thicknessMm: 3.2, kgPerMeter: 4.46 },
  { size: '72 × 72 × 3.2 mm', widthMm: 72, heightMm: 72, thicknessMm: 3.2, kgPerMeter: 6.71 },
  { size: '80 × 40 × 3.2 mm', widthMm: 80, heightMm: 40, thicknessMm: 3.2, kgPerMeter: 5.47 },
  { size: '96 × 48 × 3.2 mm', widthMm: 96, heightMm: 48, thicknessMm: 3.2, kgPerMeter: 6.71 },
  { size: '100 × 50 × 3.2 mm', widthMm: 100, heightMm: 50, thicknessMm: 3.2, kgPerMeter: 7.01 },
  { size: '100 × 100 × 4.0 mm', widthMm: 100, heightMm: 100, thicknessMm: 4.0, kgPerMeter: 11.73 },
  { size: '122 × 61 × 4.0 mm', widthMm: 122, heightMm: 61, thicknessMm: 4.0, kgPerMeter: 10.75 },
  { size: '150 × 150 × 5.0 mm', widthMm: 150, heightMm: 150, thicknessMm: 5.0, kgPerMeter: 22.10 },
];

export interface PipeChartRow {
  nb: string;
  odMm: number;
  thicknessMm: number;
  pipeClass: string;
  kgPerMeter: number;
}

/** Indicative IS 1239 Round Hollow Pipes (CHS / MS ERW) nominal weights */
export const ROUND_PIPE_CHART: PipeChartRow[] = [
  { nb: '20 NB (3/4")', odMm: 26.9, thicknessMm: 2.6, pipeClass: 'Medium', kgPerMeter: 1.58 },
  { nb: '25 NB (1")', odMm: 33.7, thicknessMm: 3.2, pipeClass: 'Medium', kgPerMeter: 2.44 },
  { nb: '32 NB (1 1/4")', odMm: 42.4, thicknessMm: 3.2, pipeClass: 'Medium', kgPerMeter: 3.14 },
  { nb: '40 NB (1 1/2")', odMm: 48.3, thicknessMm: 3.2, pipeClass: 'Medium', kgPerMeter: 3.61 },
  { nb: '50 NB (2")', odMm: 60.3, thicknessMm: 3.6, pipeClass: 'Medium', kgPerMeter: 5.10 },
  { nb: '65 NB (2 1/2")', odMm: 76.1, thicknessMm: 3.6, pipeClass: 'Medium', kgPerMeter: 6.51 },
  { nb: '80 NB (3")', odMm: 88.9, thicknessMm: 4.0, pipeClass: 'Medium', kgPerMeter: 8.47 },
  { nb: '100 NB (4")', odMm: 114.3, thicknessMm: 4.5, pipeClass: 'Medium', kgPerMeter: 12.10 },
  { nb: '125 NB (5")', odMm: 139.7, thicknessMm: 4.8, pipeClass: 'Medium', kgPerMeter: 16.20 },
  { nb: '150 NB (6")', odMm: 165.1, thicknessMm: 4.8, pipeClass: 'Medium', kgPerMeter: 19.20 },
];

export function toMeters(length: number, unit: 'm' | 'ft'): number {
  return unit === 'ft' ? length * 0.3048 : length;
}

/** Nominal TMT / round bar kg per meter: D² / 162 */
export function calcTmtKgPerMeter(diameterMm: number): number {
  if (diameterMm <= 0) return 0;
  return (diameterMm * diameterMm) / 162;
}

/**
 * Approximate Cut & Bend Stirrup / Ring cutting length (mm) per IS / site BBS practice.
 * - Rectangular / Square: 2 × (A + B) + 2 × hook (10d for 135° seismic, min 75 mm) - bend deduction (3×2d for 90° bends)
 * - Circular: π × D + 2 × hook
 */
export function calcStirrupCutLengthMm(
  aMm: number,
  bMm: number,
  diaMm: number,
  shape: StirrupShape = 'rect',
  hookType: '135' | '90' = '135'
): number {
  if (diaMm <= 0 || aMm <= 0) return 0;
  const hookFactor = hookType === '135' ? 10 : 9;
  const singleHookMm = Math.max(75, hookFactor * diaMm);
  if (shape === 'circular') {
    return Math.PI * aMm + 2 * singleHookMm;
  }
  if (bMm <= 0) return 0;
  const bendDeduction = 3 * (2 * diaMm);
  return Math.max(0, 2 * (aMm + bMm) + 2 * singleHookMm - bendDeduction);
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

