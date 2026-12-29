'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Calculator,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  ANGLE_SECTIONS,
  BEAM_SECTIONS,
  CHANNEL_SECTIONS,
  HOLLOW_SHS_RHS_CHART,
  ROUND_PIPE_CHART,
  TMT_DIAMETERS,
  calcFlatKgPerMeter,
  calcPipeKgPerMeter,
  calcPlatePieceKg,
  calcStirrupCutLengthMm,
  calcTmtKgPerMeter,
  calcTubeKgPerMeter,
  formatKg,
  formatMt,
  toMeters,
  type CalcTab,
  type StirrupShape,
} from '@/lib/calculator';
import { useQuoteCart } from '@/context/QuoteCartContext';
import { InfoTooltip } from './InfoTooltip';
import { buildRfqMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

interface ScheduleRow {
  id: string;
  label: string;
  detail: string;
  totalKg: number;
}

export function CalculatorClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const searchParams = useSearchParams();
  const { addItems } = useQuoteCart();

  const [tab, setTab] = useState<CalcTab>('tmt');
  const [length, setLength] = useState<number>(12);
  const [lengthUnit, setLengthUnit] = useState<'m' | 'ft'>('m');
  // Split plate/sheet length boxes (m + mm, or ft + in)
  const [plateLenMajor, setPlateLenMajor] = useState<string>('2');
  const [plateLenMinor, setPlateLenMinor] = useState<string>('500');
  const [pieces, setPieces] = useState<number>(10);

  // Dimension states
  const [tmtDia, setTmtDia] = useState<number>(12);
  const [stirrupShape, setStirrupShape] = useState<StirrupShape>('rect');
  const [stirrupHook, setStirrupHook] = useState<'135' | '90'>('135');
  const [stirrupA, setStirrupA] = useState<number>(200);
  const [stirrupB, setStirrupB] = useState<number>(350);
  const [stirrupDia, setStirrupDia] = useState<number>(8);
  const [plateWidth, setPlateWidth] = useState<number>(1250);
  const [plateThick, setPlateThick] = useState<number>(6);
  const [pipeOd, setPipeOd] = useState<number>(60.3);
  const [pipeThick, setPipeThick] = useState<number>(3.2);
  const [tubeW, setTubeW] = useState<number>(50);
  const [tubeH, setTubeH] = useState<number>(50);
  const [tubeThick, setTubeThick] = useState<number>(2.5);
  const [flatW, setFlatW] = useState<number>(50);
  const [flatThick, setFlatThick] = useState<number>(6);
  const [angleId, setAngleId] = useState<string>(ANGLE_SECTIONS[4].id);
  const [channelId, setChannelId] = useState<string>(CHANNEL_SECTIONS[1].id);

  const [schedule, setSchedule] = useState<ScheduleRow[]>([]);
  const [highlightSchedule, setHighlightSchedule] = useState(false);
  const [chartTab, setChartTab] = useState<'angles' | 'channels' | 'beams' | 'shs' | 'chs' | 'tmt'>('angles');
  const scheduleRef = useRef<HTMLDivElement>(null);
  const calcTopRef = useRef<HTMLDivElement>(null);

  const loadIntoCalc = (fn: () => void) => {
    fn();
    setTimeout(() => {
      calcTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  useEffect(() => {
    const tParam = searchParams.get('tab') as CalcTab | null;
    if (
      tParam &&
      ['tmt', 'stirrup', 'plate', 'pipe', 'tube', 'flat', 'angle', 'channel'].includes(tParam)
    ) {
      setTab(tParam);
    }
  }, [searchParams]);

  const handleTabChange = (next: CalcTab) => {
    setTab(next);
    if (next === 'tmt') {
      setLength(12);
      setLengthUnit('m');
    } else if (next === 'stirrup') {
      setPieces(100);
    } else if (next === 'plate') {
      setPlateLenMajor('2');
      setPlateLenMinor('500');
      setLengthUnit('m');
    } else {
      setLength(6);
      setLengthUnit('m');
    }
  };

  const stepTmtDia = (dir: 1 | -1) => {
    const idx = TMT_DIAMETERS.indexOf(tmtDia);
    if (idx === -1) {
      setTmtDia(12);
      return;
    }
    const nextIdx = Math.max(0, Math.min(TMT_DIAMETERS.length - 1, idx + dir));
    setTmtDia(TMT_DIAMETERS[nextIdx]);
  };

  const handlePlateUnitChange = (nextUnit: 'm' | 'ft') => {
    if (nextUnit === lengthUnit) return;
    const maj = Math.max(0, parseFloat(plateLenMajor) || 0);
    const min = Math.max(0, parseFloat(plateLenMinor) || 0);
    const currentM = lengthUnit === 'm' ? maj + min / 1000 : (maj + min / 12) * 0.3048;
    setLengthUnit(nextUnit);
    if (nextUnit === 'ft') {
      const totalInches = Math.round(currentM / 0.0254);
      setPlateLenMajor(String(Math.floor(totalInches / 12)));
      setPlateLenMinor(String(totalInches % 12));
    } else {
      const totalMm = Math.round(currentM * 1000);
      setPlateLenMajor(String(Math.floor(totalMm / 1000)));
      setPlateLenMinor(String(totalMm % 1000));
    }
  };

  const result = useMemo(() => {
    const pMaj = Math.max(0, parseFloat(plateLenMajor) || 0);
    const pMin = Math.max(0, parseFloat(plateLenMinor) || 0);
    const plateLenM =
      lengthUnit === 'm' ? pMaj + pMin / 1000 : (pMaj + pMin / 12) * 0.3048;
    const plateLenLabel =
      lengthUnit === 'm'
        ? pMin > 0
          ? `${pMaj}m ${pMin}mm`
          : `${pMaj}m`
        : pMin > 0
          ? `${pMaj}ft ${pMin}in`
          : `${pMaj}ft`;

    const lenM =
      tab === 'plate' ? plateLenM : toMeters(Math.max(0, length || 0), lengthUnit);
    const qty = Math.max(0, pieces || 0);
    let kgPerM = 0;
    let pieceKg = 0;
    let label = '';
    let detail = '';

    switch (tab) {
      case 'tmt':
        kgPerM = calcTmtKgPerMeter(tmtDia);
        pieceKg = kgPerM * lenM;
        label = `TMT / Round Bar (${tmtDia} mm)`;
        detail = `${tmtDia} mm × ${length}${lengthUnit} × ${qty} pcs`;
        break;
      case 'stirrup': {
        const cutMm = calcStirrupCutLengthMm(
          stirrupA,
          stirrupB,
          stirrupDia,
          stirrupShape,
          stirrupHook
        );
        const cutM = cutMm / 1000;
        kgPerM = calcTmtKgPerMeter(stirrupDia);
        pieceKg = kgPerM * cutM;
        const sizeLabel =
          stirrupShape === 'circular'
            ? `Ø${stirrupA} mm ring`
            : `${stirrupA}×${stirrupB} mm`;
        label = `Stirrup / Ring (${stirrupDia} mm — ${sizeLabel})`;
        detail = `Cut len ${Math.round(cutMm)} mm (${cutM.toFixed(2)} m) · ${stirrupHook}° hooks × ${qty} rings`;
        break;
      }
      case 'plate':
        pieceKg = calcPlatePieceKg(lenM, plateWidth, plateThick);
        kgPerM = lenM > 0 ? pieceKg / lenM : 0;
        label = `MS Plate / Sheet (${plateThick} mm)`;
        detail = `${plateLenLabel} × ${plateWidth} mm × ${plateThick} mm × ${qty} pcs`;
        break;
      case 'pipe':
        kgPerM = calcPipeKgPerMeter(pipeOd, pipeThick);
        pieceKg = kgPerM * lenM;
        label = `Round Pipe CHS (${pipeOd}×${pipeThick} mm)`;
        detail = `OD ${pipeOd} mm × ${pipeThick} mm × ${length}${lengthUnit} × ${qty} pcs`;
        break;
      case 'tube':
        kgPerM = calcTubeKgPerMeter(tubeW, tubeH, tubeThick);
        pieceKg = kgPerM * lenM;
        label = `SHS/RHS Tube (${tubeW}×${tubeH}×${tubeThick} mm)`;
        detail = `${tubeW}×${tubeH}×${tubeThick} mm × ${length}${lengthUnit} × ${qty} pcs`;
        break;
      case 'flat':
        kgPerM = calcFlatKgPerMeter(flatW, flatThick);
        pieceKg = kgPerM * lenM;
        label = `MS Flat / Bar (${flatW}×${flatThick} mm)`;
        detail = `${flatW}×${flatThick} mm × ${length}${lengthUnit} × ${qty} pcs`;
        break;
      case 'angle': {
        const sec = ANGLE_SECTIONS.find((s) => s.id === angleId) || ANGLE_SECTIONS[0];
        kgPerM = sec.kgPerMeter;
        pieceKg = kgPerM * lenM;
        label = sec.label;
        detail = `${sec.id} × ${length}${lengthUnit} × ${qty} pcs`;
        break;
      }
      case 'channel': {
        const sec = CHANNEL_SECTIONS.find((s) => s.id === channelId) || CHANNEL_SECTIONS[0];
        kgPerM = sec.kgPerMeter;
        pieceKg = kgPerM * lenM;
        label = sec.label;
        detail = `${sec.id} × ${length}${lengthUnit} × ${qty} pcs`;
        break;
      }
    }

    return {
      kgPerM,
      pieceKg,
      totalKg: pieceKg * qty,
      label,
      detail,
    };
  }, [
    tab,
    length,
    lengthUnit,
    plateLenMajor,
    plateLenMinor,
    pieces,
    tmtDia,
    stirrupShape,
    stirrupHook,
    stirrupA,
    stirrupB,
    stirrupDia,
    plateWidth,
    plateThick,
    pipeOd,
    pipeThick,
    tubeW,
    tubeH,
    tubeThick,
    flatW,
    flatThick,
    angleId,
    channelId,
  ]);

  const scheduleTotalKg = schedule.reduce((sum, r) => sum + r.totalKg, 0);

  const addRow = () => {
    if (result.totalKg <= 0) return;
    setSchedule((prev) => [
      ...prev,
      {
        id: `${tab}-${Date.now()}`,
        label: result.label,
        detail: result.detail,
        totalKg: result.totalKg,
      },
    ]);
    setHighlightSchedule(true);
    setTimeout(() => {
      scheduleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    setTimeout(() => setHighlightSchedule(false), 1600);
  };

  const removeRow = (id: string) => {
    setSchedule((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddAllToCart = () => {
    if (schedule.length === 0) return;
    addItems(
      schedule.map((r) => ({
        id: `calc-${r.id}`,
        name: r.label,
        quantity: Number((r.totalKg / 1000).toFixed(3)) || 0.01,
        unit: 'MT',
        note: `${r.detail} (~${formatKg(r.totalKg)} kg)`,
      }))
    );
  };

  const waUrl = buildWhatsAppUrl(
    buildRfqMessage({
      lang,
      items: schedule.map((r) => ({
        name: r.label,
        quantity: Number((r.totalKg / 1000).toFixed(3)),
        unit: 'MT',
        note: `${r.detail} — ${formatKg(r.totalKg)} kg`,
      })),
      notes:
        lang === 'hi'
          ? `कुल अनुमानित वज़न: ${formatKg(scheduleTotalKg)} kg (${formatMt(scheduleTotalKg)} MT)`
          : `Estimated Total: ${formatKg(scheduleTotalKg)} kg (${formatMt(scheduleTotalKg)} MT)`,
    })
  );

  const tabs: { key: CalcTab; label: string }[] = [
    { key: 'tmt', label: dict.calculatorPage.tabTmt },
    {
      key: 'stirrup',
      label:
        (dict.calculatorPage as Record<string, string>).tabStirrup ||
        (lang === 'hi' ? 'स्टिरप्स / रिंग्स' : 'Stirrups / Rings (Cut & Bend)'),
    },
    { key: 'plate', label: dict.calculatorPage.tabPlate },
    { key: 'pipe', label: dict.calculatorPage.tabPipe },
    { key: 'tube', label: dict.calculatorPage.tabTube },
    { key: 'flat', label: dict.calculatorPage.tabFlat },
    { key: 'angle', label: dict.calculatorPage.tabAngle },
    { key: 'channel', label: dict.calculatorPage.tabChannel },
  ];

  const inputClass =
    'w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-semibold text-ink focus:border-accent focus:outline-none';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted';

  return (
    <div ref={calcTopRef} className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => handleTabChange(item.key)}
            className={`rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              tab === item.key
                ? 'bg-accent text-white shadow-sm'
                : 'border border-line bg-surface text-ink/80 hover:border-accent/60 hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
        <InfoTooltip
          align="right"
          className="ml-1"
          title={lang === 'hi' ? 'कैलकुलेटर कैसे उपयोग करें' : 'Quick Guide'}
          steps={
            lang === 'hi'
              ? [
                  'ऊपर से स्टील का प्रकार चुनें।',
                  'साइज़, लंबाई और पीस की संख्या भरें।',
                  'दाईं ओर तुरंत kg और MT वज़न देखें।',
                  '"अनुमान तालिका में जोड़ें" दबाएँ।',
                ]
              : [
                  'Pick a steel shape tab above.',
                  'Enter size, length & piece count.',
                  'See instant kg & MT on the right.',
                  'Tap "Add to Estimate Table" to save it.',
                ]
          }
          tip={
            lang === 'hi'
              ? 'कई आइटम जोड़कर कुल टन भार एक साथ भेजें!'
              : 'Combine multiple shapes into one tonnage quote!'
          }
        />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {tab === 'tmt' && (
              <div className="sm:col-span-2">
                <label className={labelClass}>{dict.calculatorPage.diameter}</label>
                <div className="mb-2.5 flex flex-wrap gap-2">
                  {TMT_DIAMETERS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setTmtDia(d)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                        tmtDia === d
                          ? 'bg-accent text-white'
                          : 'border border-line bg-canvas text-ink hover:border-accent'
                      }`}
                    >
                      {d} mm
                    </button>
                  ))}
                </div>
                <div
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      stepTmtDia(1);
                    } else if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      stepTmtDia(-1);
                    }
                  }}
                  aria-label={`${dict.calculatorPage.diameter}: ${tmtDia} mm`}
                  className="flex items-center justify-between rounded-xl border border-line bg-canvas px-3.5 py-2 focus:border-accent focus:outline-none"
                >
                  <span className="text-sm font-bold text-ink">{tmtDia} mm</span>
                  <div className="flex flex-col gap-0.5">
                    <button
                      type="button"
                      onClick={() => stepTmtDia(1)}
                      disabled={tmtDia === TMT_DIAMETERS[TMT_DIAMETERS.length - 1]}
                      aria-label="Next standard diameter"
                      className="flex h-4 w-6 items-center justify-center rounded bg-subtle text-ink transition hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepTmtDia(-1)}
                      disabled={tmtDia === TMT_DIAMETERS[0]}
                      aria-label="Previous standard diameter"
                      className="flex h-4 w-6 items-center justify-center rounded bg-subtle text-ink transition hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'stirrup' && (
              <>
                <div className="sm:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className={labelClass}>
                      {lang === 'hi' ? 'रिंग / स्टिरप का आकार' : 'Ring / Stirrup Shape'}
                    </label>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { k: 'rect', l: lang === 'hi' ? 'चौकोर / आयताकार' : 'Rect / Square' },
                          { k: 'circular', l: lang === 'hi' ? 'गोल (Circular)' : 'Circular' },
                        ] as const
                      ).map((sh) => (
                        <button
                          key={sh.k}
                          type="button"
                          onClick={() => setStirrupShape(sh.k)}
                          className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                            stirrupShape === sh.k
                              ? 'bg-accent text-white'
                              : 'border border-line bg-canvas text-ink hover:border-accent'
                          }`}
                        >
                          {sh.l}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Clean inline SVG ring dimension diagram */}
                  <div className="mt-3 flex items-center gap-4 rounded-xl border border-line bg-canvas p-3.5">
                    <svg
                      viewBox="0 0 120 76"
                      className="h-16 w-28 shrink-0 text-accent"
                      aria-hidden="true"
                    >
                      {stirrupShape === 'rect' ? (
                        <>
                          <rect
                            x="24"
                            y="14"
                            width="72"
                            height="46"
                            rx="5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.5"
                          />
                          <line x1="26" y1="16" x2="38" y2="27" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                          <line x1="26" y1="22" x2="37" y2="33" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                          <text x="60" y="72" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">
                            A = {stirrupA || 0} mm
                          </text>
                          <text
                            x="110"
                            y="38"
                            textAnchor="middle"
                            fill="currentColor"
                            fontSize="11"
                            fontWeight="700"
                            transform="rotate(-90 110 38)"
                          >
                            B = {stirrupB || 0}
                          </text>
                        </>
                      ) : (
                        <>
                          <circle
                            cx="60"
                            cy="34"
                            r="24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.5"
                          />
                          <line x1="42" y1="17" x2="53" y2="27" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                          <line x1="36" y1="34" x2="84" y2="34" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
                          <text x="60" y="72" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">
                            Ø = {stirrupA || 0} mm
                          </text>
                        </>
                      )}
                    </svg>
                    <div className="text-xs leading-relaxed text-muted">
                      <div className="font-bold text-ink">
                        {lang === 'hi' ? 'कटिंग लंबाई / रिंग:' : 'Cut Length per Ring:'}{' '}
                        <span className="text-accent">
                          {Math.round(
                            calcStirrupCutLengthMm(stirrupA, stirrupB, stirrupDia, stirrupShape, stirrupHook)
                          )}{' '}
                          mm (
                          {(
                            calcStirrupCutLengthMm(stirrupA, stirrupB, stirrupDia, stirrupShape, stirrupHook) /
                            1000
                          ).toFixed(2)}{' '}
                          m)
                        </span>
                      </div>
                      <p className="mt-1">
                        {lang === 'hi'
                          ? stirrupShape === 'rect'
                            ? 'फॉर्मूला: 2(A + B) + 2×हुक − 3×(2d) मोड़ छूट (IS अभ्यास अनुसार)।'
                            : 'फॉर्मूला: π × D + 2×हुक (IS अभ्यास अनुसार)।'
                          : stirrupShape === 'rect'
                            ? 'Formula: 2(A + B) + 2×hook − 3×(2d) bend deduction (indicative IS practice).'
                            : 'Formula: π × D + 2×hook (indicative IS practice).'}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    {stirrupShape === 'circular'
                      ? lang === 'hi'
                        ? 'रिंग व्यास D (mm)'
                        : 'Ring Diameter D (mm)'
                      : lang === 'hi'
                        ? 'चौड़ाई A (mm)'
                        : 'Side A (mm)'}
                  </label>
                  <input
                    type="number"
                    min={50}
                    step="1"
                    value={stirrupA}
                    onChange={(e) => setStirrupA(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>

                {stirrupShape === 'rect' ? (
                  <div>
                    <label className={labelClass}>
                      {lang === 'hi' ? 'ऊंचाई / गहराई B (mm)' : 'Side B (mm)'}
                    </label>
                    <input
                      type="number"
                      min={50}
                      step="1"
                      value={stirrupB}
                      onChange={(e) => setStirrupB(parseFloat(e.target.value) || 0)}
                      className={inputClass}
                    />
                  </div>
                ) : (
                  <div>
                    <label className={labelClass}>
                      {lang === 'hi' ? 'हुक प्रकार' : 'Hook Type'}
                    </label>
                    <select
                      value={stirrupHook}
                      onChange={(e) => setStirrupHook(e.target.value as '135' | '90')}
                      className={inputClass}
                    >
                      <option value="135">135° Seismic (10d × 2)</option>
                      <option value="90">90° Standard (9d × 2)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className={labelClass}>
                    {lang === 'hi' ? 'सरिया व्यास (mm)' : 'Bar Diameter (mm)'}
                  </label>
                  <select
                    value={stirrupDia}
                    onChange={(e) => setStirrupDia(parseInt(e.target.value, 10))}
                    className={inputClass}
                  >
                    {[6, 8, 10, 12, 16].map((d) => (
                      <option key={d} value={d}>
                        {d} mm ({calcTmtKgPerMeter(d).toFixed(3)} kg/m)
                      </option>
                    ))}
                  </select>
                </div>

                {stirrupShape === 'rect' && (
                  <div>
                    <label className={labelClass}>
                      {lang === 'hi' ? 'हुक प्रकार' : 'Hook Type'}
                    </label>
                    <select
                      value={stirrupHook}
                      onChange={(e) => setStirrupHook(e.target.value as '135' | '90')}
                      className={inputClass}
                    >
                      <option value="135">135° Seismic (10d × 2)</option>
                      <option value="90">90° Standard (9d × 2)</option>
                    </select>
                  </div>
                )}
              </>
            )}

            {tab === 'plate' && (
              <>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.width}</label>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    value={plateWidth}
                    onChange={(e) => setPlateWidth(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.thickness}</label>
                  <input
                    type="number"
                    min={0.1}
                    step="any"
                    value={plateThick}
                    onChange={(e) => setPlateThick(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {tab === 'pipe' && (
              <>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.outerDiameter}</label>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    value={pipeOd}
                    onChange={(e) => setPipeOd(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.thickness}</label>
                  <input
                    type="number"
                    min={0.1}
                    step="any"
                    value={pipeThick}
                    onChange={(e) => setPipeThick(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {tab === 'tube' && (
              <>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.width}</label>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    value={tubeW}
                    onChange={(e) => setTubeW(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.height}</label>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    value={tubeH}
                    onChange={(e) => setTubeH(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>{dict.calculatorPage.thickness}</label>
                  <input
                    type="number"
                    min={0.1}
                    step="any"
                    value={tubeThick}
                    onChange={(e) => setTubeThick(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {tab === 'flat' && (
              <>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.width}</label>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    value={flatW}
                    onChange={(e) => setFlatW(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.calculatorPage.thickness}</label>
                  <input
                    type="number"
                    min={0.1}
                    step="any"
                    value={flatThick}
                    onChange={(e) => setFlatThick(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {tab === 'angle' && (
              <div className="sm:col-span-2">
                <label className={labelClass}>{dict.calculatorPage.standardSection}</label>
                <select
                  value={angleId}
                  onChange={(e) => setAngleId(e.target.value)}
                  className={inputClass}
                >
                  {ANGLE_SECTIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label} — {s.kgPerMeter} kg/m
                    </option>
                  ))}
                </select>
              </div>
            )}

            {tab === 'channel' && (
              <div className="sm:col-span-2">
                <label className={labelClass}>{dict.calculatorPage.standardSection}</label>
                <select
                  value={channelId}
                  onChange={(e) => setChannelId(e.target.value)}
                  className={inputClass}
                >
                  {CHANNEL_SECTIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label} — {s.kgPerMeter} kg/m
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Common Length + Qty */}
            {tab === 'plate' ? (
              <div className="sm:col-span-2">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {dict.calculatorPage.length}
                  </label>
                  <select
                    aria-label="Length unit system"
                    value={lengthUnit}
                    onChange={(e) => handlePlateUnitChange(e.target.value as 'm' | 'ft')}
                    className="rounded-lg border border-line bg-canvas px-2.5 py-1 text-xs font-bold text-ink focus:border-accent focus:outline-none"
                  >
                    <option value="m">{lang === 'hi' ? 'मीटर + मिमी (m + mm)' : 'Meters + mm (m / mm)'}</option>
                    <option value="ft">{lang === 'hi' ? 'फीट + इंच (ft + in)' : 'Feet + Inches (ft / in)'}</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <input
                      type="number"
                      min={0}
                      step="1"
                      inputMode="numeric"
                      value={plateLenMajor}
                      onChange={(e) => setPlateLenMajor(e.target.value)}
                      placeholder="0"
                      className={`${inputClass} pr-11`}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold uppercase text-muted">
                      {lengthUnit === 'm' ? 'm' : 'ft'}
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      min={0}
                      max={lengthUnit === 'm' ? 999 : 11}
                      step="1"
                      inputMode="numeric"
                      value={plateLenMinor}
                      onChange={(e) => setPlateLenMinor(e.target.value)}
                      placeholder="0"
                      className={`${inputClass} pr-11`}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold uppercase text-muted">
                      {lengthUnit === 'm' ? 'mm' : 'in'}
                    </span>
                  </div>
                </div>
              </div>
            ) : tab === 'stirrup' ? null : (
              <div>
                <label className={labelClass}>{dict.calculatorPage.length}</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={0.1}
                    step="any"
                    value={length}
                    onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
                    className={inputClass}
                  />
                  <select
                    value={lengthUnit}
                    onChange={(e) => setLengthUnit(e.target.value as 'm' | 'ft')}
                    className="w-36 shrink-0 rounded-xl border border-line bg-canvas px-3 py-2.5 text-xs font-bold text-ink focus:border-accent focus:outline-none"
                  >
                    <option value="m">{dict.calculatorPage.unitM}</option>
                    <option value="ft">{dict.calculatorPage.unitFt}</option>
                  </select>
                </div>
              </div>
            )}
            <div className={tab === 'plate' || tab === 'stirrup' ? 'sm:col-span-2' : ''}>
              <label className={labelClass}>
                {tab === 'stirrup'
                  ? lang === 'hi'
                    ? 'रिंग्स की संख्या (Quantity)'
                    : 'Quantity (Number of Rings)'
                  : dict.calculatorPage.pieces}
              </label>
              <input
                type="number"
                min={1}
                step="1"
                value={pieces}
                onChange={(e) => setPieces(parseInt(e.target.value, 10) || 0)}
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={addRow}
            disabled={result.totalKg <= 0}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white transition hover:bg-accent-hover disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {dict.calculatorPage.addRow}
          </button>
        </div>

        {/* Right: Live Result Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-accent/40 bg-steel-deep p-6 text-white lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF9D66]">
              <Calculator className="h-4 w-4" />
              {dict.calculatorPage.totalWeight}
            </div>
            <div className="mt-4 font-display text-6xl font-bold leading-none text-white sm:text-7xl">
              {formatKg(result.totalKg)}
              <span className="ml-2 text-2xl font-semibold text-[#FF9D66]">kg</span>
            </div>
            <div className="mt-2 text-lg font-semibold text-white/80">
              ≈ {formatMt(result.totalKg)} MT
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
            <div className="rounded-xl bg-white/5 p-3.5">
              <div className="text-[11px] uppercase tracking-wider text-white/60">
                {dict.calculatorPage.unitWeight}
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#FF9D66]">
                {result.kgPerM.toFixed(3)} kg/m
              </div>
            </div>
            <div className="rounded-xl bg-white/5 p-3.5">
              <div className="text-[11px] uppercase tracking-wider text-white/60">
                {dict.calculatorPage.perPiece}
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-white">
                {formatKg(result.pieceKg)} kg
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-white/5 px-3.5 py-2.5 text-xs text-white/75">
            {result.label} — {result.detail}
          </div>
        </div>
      </div>

      {/* Multi-row Schedule */}
      <div
        ref={scheduleRef}
        className={`mt-10 scroll-mt-28 rounded-2xl border bg-surface p-6 transition-all duration-300 ${
          highlightSchedule
            ? 'border-accent ring-2 ring-accent/40'
            : 'border-line'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-2xl font-bold uppercase text-ink">
              {dict.calculatorPage.scheduleTitle}
            </h2>
            <InfoTooltip
              title={lang === 'hi' ? 'अनुमान तालिका टिप' : 'Estimate Schedule'}
              steps={
                lang === 'hi'
                  ? [
                      'आपके सभी जोड़े गए आइटम यहाँ जुड़ते हैं।',
                      'नीचे कुल kg और MT अपने-आप निकलता है।',
                      '"कोट लिस्ट में जोड़ें" या व्हाट्सऐप दबाएँ।',
                    ]
                  : [
                      'All saved shapes stack up here.',
                      'Combined kg & MT updates live.',
                      'Send everything to Quote List or WhatsApp.',
                    ]
              }
            />
          </div>
          {schedule.length > 0 && (
            <button
              type="button"
              onClick={() => setSchedule([])}
              className="text-xs font-semibold text-red-500 hover:underline"
            >
              {dict.calculatorPage.clearSchedule}
            </button>
          )}
        </div>

        {schedule.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-line bg-canvas px-4 py-8 text-center text-sm text-muted">
            {dict.calculatorPage.emptySchedule}
          </p>
        ) : (
          <>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-subtle/60 text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Item</th>
                    <th className="px-4 py-3">Spec</th>
                    <th className="px-4 py-3 text-right">kg</th>
                    <th className="px-4 py-3 text-right">MT</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {schedule.map((row, idx) => (
                    <tr key={row.id}>
                      <td className="px-4 py-3 text-muted">{idx + 1}</td>
                      <td className="px-4 py-3 font-semibold text-ink">{row.label}</td>
                      <td className="px-4 py-3 text-muted">{row.detail}</td>
                      <td className="px-4 py-3 text-right font-semibold text-ink">
                        {formatKg(row.totalKg)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-accent">
                        {formatMt(row.totalKg)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => removeRow(row.id)}
                          aria-label="Remove row"
                          className="rounded p-1 text-muted hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {dict.calculatorPage.totalKg}
                  </div>
                  <div className="font-display text-3xl font-bold text-ink">
                    {formatKg(scheduleTotalKg)} kg
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {dict.calculatorPage.totalMt}
                  </div>
                  <div className="font-display text-3xl font-bold text-accent">
                    {formatMt(scheduleTotalKg)} MT
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleAddAllToCart}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-accent-hover"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {dict.calculatorPage.addAllToCart}
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1F9D55] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#198246]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {dict.calculatorPage.sendEstimateWa}
                </a>
              </div>
            </div>
          </>
        )}
      </div>

      <p className="mt-6 rounded-xl border border-line bg-subtle/70 px-4 py-3 text-xs leading-relaxed text-muted">
        {dict.calculatorPage.disclaimer}
      </p>

      {/* Tabbed Structural Steel & Hollow Section Weight Charts */}
      <section id="weight-charts" className="mt-12 scroll-mt-24 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-0.5 w-6 bg-accent" />
              {lang === 'hi' ? 'मानक संदर्भ तालिका (IS कोड)' : 'Standard Reference Charts (IS)'}
            </span>
            <div className="flex items-center gap-2">
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-ink">
                {lang === 'hi'
                  ? 'स्ट्रक्चरल स्टील एवं हॉलो सेक्शन वज़न चार्ट'
                  : 'Structural Steel & Hollow Section Weight Charts'}
              </h2>
              <InfoTooltip
                className="mt-2"
                title={lang === 'hi' ? 'शॉर्टकट टिप' : 'One-Click Load'}
                text={
                  lang === 'hi'
                    ? 'किसी भी मानक साइज़ के सामने "कैलकुलेटर में लें" दबाएँ — साइज़ अपने-आप ऊपर भर जाएगा।'
                    : 'Tap "Use in Calc" on any row to auto-fill its exact size above. Just enter piece count!'
                }
                tip={
                  lang === 'hi'
                    ? 'सभी मानक वज़न IS कोड संदर्भ अनुसार हैं।'
                    : 'Based on standard nominal IS reference tables.'
                }
              />
            </div>
            <p className="mt-1 text-sm text-muted">
              {lang === 'hi'
                ? 'किसी भी सेक्शन को सीधे कैलकुलेटर में लोड करने के लिए "कैलकुलेटर में लें" पर क्लिक करें।'
                : 'Indicative nominal weights (kg/m) per piece. Click any row action to load it straight into the calculator above.'}
            </p>
          </div>
        </div>

        {/* Chart Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { key: 'angles', label: lang === 'hi' ? 'एंगल (ISA)' : 'Angles (ISA)' },
            { key: 'channels', label: lang === 'hi' ? 'चैनल (ISMC)' : 'Channels (ISMC)' },
            { key: 'beams', label: lang === 'hi' ? 'बीम (ISMB)' : 'Beams (ISMB)' },
            { key: 'shs', label: lang === 'hi' ? 'हॉलो ट्यूब (SHS/RHS)' : 'Hollow Tubes (SHS/RHS)' },
            { key: 'chs', label: lang === 'hi' ? 'राउंड पाइप (CHS)' : 'Round Pipes (CHS)' },
            { key: 'tmt', label: lang === 'hi' ? 'टीएमटी सरिया' : 'TMT Bars' },
          ].map((ct) => (
            <button
              key={ct.key}
              type="button"
              onClick={() => setChartTab(ct.key as typeof chartTab)}
              className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                chartTab === ct.key
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-canvas text-ink/80 hover:border-accent/60 hover:text-ink'
              }`}
            >
              {ct.label}
            </button>
          ))}
        </div>

        {/* Chart Table */}
        <div className="mt-5 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-line bg-subtle/70 text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-3">{lang === 'hi' ? 'सेक्शन / साइज़' : 'Section / Size'}</th>
                <th className="px-4 py-3">{lang === 'hi' ? 'मानक' : 'Standard'}</th>
                <th className="px-4 py-3 text-right">{lang === 'hi' ? 'वज़न (kg/m)' : 'Weight (kg/m)'}</th>
                <th className="px-4 py-3 text-right">
                  {chartTab === 'tmt'
                    ? lang === 'hi'
                      ? '12m पीस (kg)'
                      : '12m Piece (kg)'
                    : lang === 'hi'
                      ? '6m पीस (kg)'
                      : '6m Piece (kg)'}
                </th>
                <th className="px-4 py-3 text-right">
                  {lang === 'hi' ? 'एक्शन' : 'Quick Load'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-canvas">
              {chartTab === 'angles' &&
                ANGLE_SECTIONS.map((sec) => (
                  <tr key={sec.id} className="transition hover:bg-subtle/50">
                    <td className="px-4 py-3 font-semibold text-ink">{sec.label}</td>
                    <td className="px-4 py-3 text-xs text-muted">IS 808</td>
                    <td className="px-4 py-3 text-right font-semibold text-accent">{sec.kgPerMeter.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-ink">{(sec.kgPerMeter * 6).toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          loadIntoCalc(() => {
                            setTab('angle');
                            setAngleId(sec.id);
                            setLength(6);
                            setLengthUnit('m');
                          })
                        }
                        className="rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent transition hover:bg-accent hover:text-white"
                      >
                        {lang === 'hi' ? 'कैलकुलेटर में लें' : 'Use in Calc'}
                      </button>
                    </td>
                  </tr>
                ))}

              {chartTab === 'channels' &&
                CHANNEL_SECTIONS.map((sec) => (
                  <tr key={sec.id} className="transition hover:bg-subtle/50">
                    <td className="px-4 py-3 font-semibold text-ink">{sec.label}</td>
                    <td className="px-4 py-3 text-xs text-muted">IS 808</td>
                    <td className="px-4 py-3 text-right font-semibold text-accent">{sec.kgPerMeter.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-ink">{(sec.kgPerMeter * 6).toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          loadIntoCalc(() => {
                            setTab('channel');
                            setChannelId(sec.id);
                            setLength(6);
                            setLengthUnit('m');
                          })
                        }
                        className="rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent transition hover:bg-accent hover:text-white"
                      >
                        {lang === 'hi' ? 'कैलकुलेटर में लें' : 'Use in Calc'}
                      </button>
                    </td>
                  </tr>
                ))}

              {chartTab === 'beams' &&
                BEAM_SECTIONS.map((sec) => (
                  <tr key={sec.id} className="transition hover:bg-subtle/50">
                    <td className="px-4 py-3 font-semibold text-ink">{sec.label}</td>
                    <td className="px-4 py-3 text-xs text-muted">IS 808</td>
                    <td className="px-4 py-3 text-right font-semibold text-accent">{sec.kgPerMeter.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-ink">{(sec.kgPerMeter * 6).toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-xs text-muted">
                      {lang === 'hi' ? '12m: ' : '12m: '}
                      {(sec.kgPerMeter * 12).toFixed(1)} kg
                    </td>
                  </tr>
                ))}

              {chartTab === 'shs' &&
                HOLLOW_SHS_RHS_CHART.map((row) => (
                  <tr key={row.size} className="transition hover:bg-subtle/50">
                    <td className="px-4 py-3 font-semibold text-ink">{row.size}</td>
                    <td className="px-4 py-3 text-xs text-muted">IS 4923</td>
                    <td className="px-4 py-3 text-right font-semibold text-accent">{row.kgPerMeter.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-ink">{(row.kgPerMeter * 6).toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          loadIntoCalc(() => {
                            setTab('tube');
                            setTubeW(row.widthMm);
                            setTubeH(row.heightMm);
                            setTubeThick(row.thicknessMm);
                            setLength(6);
                            setLengthUnit('m');
                          })
                        }
                        className="rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent transition hover:bg-accent hover:text-white"
                      >
                        {lang === 'hi' ? 'कैलकुलेटर में लें' : 'Use in Calc'}
                      </button>
                    </td>
                  </tr>
                ))}

              {chartTab === 'chs' &&
                ROUND_PIPE_CHART.map((row) => (
                  <tr key={row.nb} className="transition hover:bg-subtle/50">
                    <td className="px-4 py-3 font-semibold text-ink">
                      {row.nb}{' '}
                      <span className="text-xs font-normal text-muted">
                        (OD {row.odMm} × {row.thicknessMm} mm)
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">IS 1239 ({row.pipeClass})</td>
                    <td className="px-4 py-3 text-right font-semibold text-accent">{row.kgPerMeter.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-ink">{(row.kgPerMeter * 6).toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          loadIntoCalc(() => {
                            setTab('pipe');
                            setPipeOd(row.odMm);
                            setPipeThick(row.thicknessMm);
                            setLength(6);
                            setLengthUnit('m');
                          })
                        }
                        className="rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent transition hover:bg-accent hover:text-white"
                      >
                        {lang === 'hi' ? 'कैलकुलेटर में लें' : 'Use in Calc'}
                      </button>
                    </td>
                  </tr>
                ))}

              {chartTab === 'tmt' &&
                TMT_DIAMETERS.map((d) => {
                  const kgm = calcTmtKgPerMeter(d);
                  return (
                    <tr key={d} className="transition hover:bg-subtle/50">
                      <td className="px-4 py-3 font-semibold text-ink">{d} mm TMT Bar</td>
                      <td className="px-4 py-3 text-xs text-muted">IS 1786 (D²/162)</td>
                      <td className="px-4 py-3 text-right font-semibold text-accent">{kgm.toFixed(3)}</td>
                      <td className="px-4 py-3 text-right text-ink">{(kgm * 12).toFixed(2)}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            loadIntoCalc(() => {
                              setTab('tmt');
                              setTmtDia(d);
                              setLength(12);
                              setLengthUnit('m');
                            })
                          }
                          className="rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent transition hover:bg-accent hover:text-white"
                        >
                          {lang === 'hi' ? 'कैलकुलेटर में लें' : 'Use in Calc'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">
          {lang === 'hi'
            ? 'नोट: सभी वज़न मानक IS तालिकाओं के अनुसार अनुमानित (nominal) हैं। वास्तविक मिल वज़न में मानक टॉलरेंस संभव है।'
            : 'Note: All values are indicative nominal IS reference weights. Actual rolling weights carry standard mill tolerances.'}
        </p>
      </section>
    </div>
  );
}

