import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Baby,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  Microscope,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import SEO from '../components/SEO';

type ToolTabId =
  | 'progesterone-workstation'
  | 'whelping-readiness-simulator'
  | 'fetal-heart-rate'
  | 'strip-vs-analyzer'
  | 'litter-cycle-navigator';

interface ToolTabMeta {
  id: ToolTabId;
  shortLabel: string;
  label: string;
  badge: string;
  description: string;
}

const TOOL_TABS: ToolTabMeta[] = [
  {
    id: 'progesterone-workstation',
    shortLabel: 'Progesterone P4',
    label: 'Progesterone & Ovulation Workstation',
    badge: 'ng/mL · nmol/L',
    description:
      'Convert serum progesterone readings, pinpoint LH surge & ovulation, time AI or natural breeding, and calculate estimated whelp dates.',
  },
  {
    id: 'whelping-readiness-simulator',
    shortLabel: 'Whelping Triage',
    label: 'Whelping Readiness & Labor Triage',
    badge: 'Stage 1 & 2 Rules',
    description:
      'Evaluate late-term reverse progesterone, dam temperature, green uteroverdin discharge timing, and active pushing intervals.',
  },
  {
    id: 'fetal-heart-rate',
    shortLabel: 'Fetal Doppler',
    label: 'Fetal Heart Rate vs. Rectal Temp',
    badge: 'BPM Monitor',
    description:
      'Inspect fetal BPM distress thresholds side-by-side with rectal temperature drops that miss active onset in ~65% of dams.',
  },
  {
    id: 'strip-vs-analyzer',
    shortLabel: 'Strips vs. FIA',
    label: 'Color Strips vs. Quantitative FIA',
    badge: 'Healvet Lab',
    description:
      'Compare semi-quantitative strip color plateaus against quantitative laser fluorescence progesterone velocity across the fertile window.',
  },
  {
    id: 'litter-cycle-navigator',
    shortLabel: 'Litter Stages',
    label: '4-Stage Litter Cycle Protocol',
    badge: 'Day -60 -> Wean',
    description:
      'Step through pre-heat conditioning, ovulation window, gestation development, and the 4-hour neonatal IgG golden window.',
  },
];

const LITTER_STAGES = [
  {
    id: 'pre-heat',
    stageNum: '01',
    timing: 'Day -60 to Day 0 (Pre-Heat)',
    title: 'Stud & Dam Gamete Conditioning',
    summary:
      'Canine spermatogenesis takes ~60 days while ovarian follicle maturation begins 4–6 weeks before estrus heat onset.',
    focus: [
      'Studs: L-Carnitine Tartrate, CoQ10, zinc, selenium & bovine plasma for sperm motility proteins (Ce10 / NPC2).',
      'Dams: 40:1 Myo-Inositol + D-Chiro-Inositol, methylated folate & antioxidant support for egg competence.',
      'Omega 3-6-9 lipid balance to keep reproductive cell membranes supple before heat onset.',
    ],
    rawAndPawStack: [
      {
        name: "The Gentleman's Litter™",
        note: 'Start 60 days prior for studs',
        url: 'https://rawandpawco.com/products/the-gentlemans-litter-stud-dog-fertility-supplement',
      },
      {
        name: "Let's Get Littered™",
        note: 'Start pre-heat for dams',
        url: 'https://rawandpawco.com/products/lets-get-littered-female-dog-fertility-supplement',
      },
    ],
  },
  {
    id: 'ovulation',
    stageNum: '02',
    timing: 'Day 0 to Day 7 (LH Surge -> Breeding)',
    title: 'Progesterone Curve & Fertile Window',
    summary:
      'Serial quantitative serum P4 tests map the exact 2.0 ng/mL LH surge, 5.0+ ng/mL ovulation, and 10.0–20.0 ng/mL peak oocyte maturation.',
    focus: [
      'Retest every 48 hrs starting around day 4–5 of proestrus until P4 clears 2.0 ng/mL (Day 0 LH surge).',
      'Ovulation occurs ~48 hrs post-LH surge (~5.0–8.0 ng/mL); eggs still need 48 hrs to mature into primary oocytes.',
      'Chilled or fresh TCI/surgical AI targets Days 4–6 post-LH surge when readings reach 10.0–20.0 ng/mL.',
    ],
    rawAndPawStack: [
      {
        name: 'Healvet HV-FIA-3000 Analyzer',
        note: 'Quantitative 0.2–100 ng/mL',
        url: 'https://rawandpawco.com/lab/clinical-diagnostics-healvet',
      },
      {
        name: 'Omega Mania™ 4-Oil Blend',
        note: 'Implantation & hormone synthesis',
        url: 'https://rawandpawco.com/products/raw-and-paw-naturals-omega-mania-dog-oil-blend',
      },
    ],
  },
  {
    id: 'gestation',
    stageNum: '03',
    timing: 'Days 1 to 63 Post-Ovulation',
    title: 'Gestation & Maternal Immune Priming',
    summary:
      'Caloric density stays moderate through Day 35, then steps up 25–40% in final 3 weeks as fetal skeletons and lungs rapidly develop.',
    focus: [
      'Avoid synthetic excess calcium supplementation prior to whelping (keep balanced raw bone ratios to prevent eclampsia risk).',
      'Deliver bioavailable IgG bovine plasma & DHA-rich wild salmon lipids for embryonic neural & retinal architecture.',
      'Begin baseline fetal ultrasound around Day 28 and Doppler fetal BPM tracking in week 8–9.',
    ],
    rawAndPawStack: [
      {
        name: 'Plasma™ Bovine Plasma',
        note: 'Dam gut barrier & passive IgG',
        url: 'https://rawandpawco.com/products/raw-and-paw-naturals-bovine-plasma-dog-supplement',
      },
      {
        name: 'Omega Mania™',
        note: 'EPA/DHA cognitive & coat support',
        url: 'https://rawandpawco.com/products/raw-and-paw-naturals-omega-mania-dog-oil-blend',
      },
    ],
  },
  {
    id: 'whelping',
    stageNum: '04',
    timing: 'Whelp Night -> Weaning (Weeks 0–8)',
    title: '4-Hour Golden Window & Litter Weaning',
    summary:
      'Neonatal intestinal IgG absorption drops 50% within 4 hours of birth and closes by 12–24 hrs—immediate oral colostrum & plasma are decisive.',
    focus: [
      'Track reverse P4 < 2.0 ng/mL + fetal heart rates every 2–4 hrs around ovulation Day 61–64 to schedule safe assistance.',
      'Within the first 4 hours post-birth, support newborn puppies and nursing dams with colostrum + plasma.',
      'Starting Day 18–21, transition puppies to warm Goat Brew™ slurry and clean whole-food raw mushes.',
    ],
    rawAndPawStack: [
      {
        name: 'Goat Brew™ Instant Goat Milk',
        note: '1,000mg Colostrum + 500M CFUs',
        url: 'https://rawandpawco.com/products/goat-brew-goat-milk-dog-supplement',
      },
      {
        name: 'Plasma™ Bovine Plasma',
        note: 'Neonatal & post-whelp recovery',
        url: 'https://rawandpawco.com/products/raw-and-paw-naturals-bovine-plasma-dog-supplement',
      },
    ],
  },
];

const REPRO_PRODUCTS = [
  {
    name: "The Gentleman's Litter™",
    brand: 'K9SS · Stud Fertility',
    price: '$39.99',
    tag: 'Pre-Heat Day -60',
    image:
      'https://cdn.shopify.com/s/files/1/0714/2726/0656/files/the-gentlemans-litter-stud-dog-fertility-supplement.png?v=1770076168',
    description:
      'L-Carnitine Tartrate, CoQ10 (Ubiquinol), chelated zinc, selenium, Maca root & bovine plasma formulated to support motility proteins (Ce10 & NPC2), volume, and stud endurance.',
    href: 'https://rawandpawco.com/products/the-gentlemans-litter-stud-dog-fertility-supplement',
  },
  {
    name: "Let's Get Littered™",
    brand: 'K9SS · Dam Ovulation',
    price: '$39.99',
    tag: '40:1 Inositol Complex',
    image:
      'https://cdn.shopify.com/s/files/1/0714/2726/0656/files/lets-get-littered-female-dog-fertility-supplement.png?v=1770076391',
    description:
      '40:1 Myo-Inositol & D-Chiro-Inositol, methylated folate, Vitex & bioactive plasma designed to promote regular cycles, oocyte maturation, and receptive uterine lining.',
    href: 'https://rawandpawco.com/products/lets-get-littered-female-dog-fertility-supplement',
  },
  {
    name: 'Plasma™ Bovine Plasma',
    brand: 'Raw & Paw Naturals',
    price: '$49.99',
    tag: 'IgG Immune Defense',
    image:
      'https://cdn.shopify.com/s/files/1/0714/2726/0656/files/raw-and-paw-naturals-bovine-plasma-dog-supplement_600x.png.webp?v=1770078019',
    description:
      'Spray-dried bovine serum plasma naturally concentrated with immunoglobulins (IgG) and growth factors to guard neonatal gut closure, calm stress inflammation, and speed dam recovery.',
    href: 'https://rawandpawco.com/products/raw-and-paw-naturals-bovine-plasma-dog-supplement',
  },
  {
    name: 'Goat Brew™ Milk + Colostrum',
    brand: 'Raw & Paw Naturals',
    price: '$49.99',
    tag: 'Lactation & Weaning',
    image:
      'https://cdn.shopify.com/s/files/1/0714/2726/0656/files/raw-paw-goat-brew-instant-powder-60-serving_600x.png.webp?v=1771290574',
    description:
      '60 servings of gentle whole-food dehydrated goat milk fortified with 1,000mg bovine colostrum, 500M CFU probiotics, and taurine for nursing dams and weaning puppies.',
    href: 'https://rawandpawco.com/products/goat-brew-goat-milk-dog-supplement',
  },
  {
    name: 'Omega Mania™ 4-Oil Blend',
    brand: 'K9SS · Skin & Fetal DHA',
    price: '$29.99',
    tag: 'Omega 3-6-9 + MCT',
    image:
      'https://cdn.shopify.com/s/files/1/0714/2726/0656/files/raw-and-paw-naturals-omega-mania-dog-oil-blend_600x.png.webp?v=1770083721',
    description:
      'Wild-caught salmon oil paired with MCT, flaxseed, and wheatgerm oil (Vitamin E) supporting fetal brain development, dam lactation lipids, and plush coat density.',
    href: 'https://rawandpawco.com/products/raw-and-paw-naturals-omega-mania-dog-oil-blend',
  },
  {
    name: 'Healvet HV-FIA-3000 & Doppler',
    brand: 'Quantitative Repro Lab',
    price: 'See In-Stock Gear',
    tag: '0.2–100 ng/mL Laser FIA',
    image: '',
    description:
      'In-house fluorescent immunoassay bench analyzer (r > 0.94 IDEXX correlation), progesterone test cartridges, and fetal Doppler monitoring gear sold through Raw & Paw Co.',
    href: 'https://rawandpawco.com/lab/clinical-diagnostics-healvet',
  },
];

function formatDateAddDays(isoDate: string, days: number): string {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return '—';
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function interpretProgesterone(ng: number) {
  if (ng < 1.0) {
    return {
      phase: 'Anestrus / Early Proestrus Baseline',
      action: 'Too early to breed. Retest quantitatively in 72 hours.',
      tone: 'bg-[#EFECE4] text-[#1C2621] border-[#D8D1C4]',
      offsetFromOvulation: -4,
      windowLabel: '4–6 days before ovulation',
    };
  }
  if (ng < 2.0) {
    return {
      phase: 'Late Baseline / Approaching LH Surge',
      action:
        'Approaching Day 0 (LH surge). Retest in 48 hrs. If late-term pregnant (Day 61–64), <2.0 ng/mL indicates impending parturition within 12–24 hrs.',
      tone: 'bg-[#E3EFE8] text-[#2E5A44] border-[#B7D4C3]',
      offsetFromOvulation: -3,
      windowLabel: '2–3 days before ovulation (or Pre-Whelp Drop if Pregnant)',
    };
  }
  if (ng < 4.5) {
    return {
      phase: 'LH Surge Zone (Estimated Day 0)',
      action:
        'Primary surge confirmed. Ovulation expected in ~48 hours. Schedule repeat serum check in 48 hrs & prepare semen transport.',
      tone: 'bg-[#FDF4DC] text-[#78530A] border-[#EED286]',
      offsetFromOvulation: -2,
      windowLabel: 'Breeding window opens in 3–4 days',
    };
  }
  if (ng < 9.5) {
    return {
      phase: 'Ovulation Confirmed (Day +2)',
      action:
        'Follicles are releasing immature oocytes. Wait 48 hours for egg maturation before surgical/TCI AI; natural / fresh chilled #1 in 24–48 hrs.',
      tone: 'bg-[#E3EFE8] text-[#2E5A44] border-[#2E5A44]',
      offsetFromOvulation: 0,
      windowLabel: 'Peak fertile window in 24–72 hours',
    };
  }
  if (ng <= 22.0) {
    return {
      phase: 'Peak Fertile Breeding Window (Days +4 to +6)',
      action:
        'Mature oocytes ready for fertilization. Execute TCI / Surgical AI / Fresh Chilled or natural tie now and confirm second insemination 24–48 hrs later.',
      tone: 'bg-[#2E5A44] text-white border-[#2E5A44]',
      offsetFromOvulation: 2,
      windowLabel: 'ACTIVE PEAK CONCEPTION WINDOW',
    };
  }
  return {
    phase: 'Closing Fertile Window / Diestrus Transition',
    action:
      'Cervix closing soon (>22 ng/mL). Same-day TCI or surgical AI only; focus shifts immediately to implantation & maternal support.',
    tone: 'bg-[#FBECE7] text-[#9E3C23] border-[#D46A4E]',
    offsetFromOvulation: 4,
    windowLabel: 'Immediate / Final 24h AI Check',
  };
}

const ReproductionLab: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialToolParam = searchParams.get('tool') as ToolTabId | null;
  const validTabIds = TOOL_TABS.map((t) => t.id);

  const [activeTool, setActiveTool] = useState<ToolTabId>(
    initialToolParam && validTabIds.includes(initialToolParam)
      ? initialToolParam
      : 'progesterone-workstation',
  );

  // Calculator 1: Progesterone Workstation
  const [unit, setUnit] = useState<'ng/mL' | 'nmol/L'>('ng/mL');
  const [p4Raw, setP4Raw] = useState<number>(12.4);
  const [testDate, setTestDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [gestationDays, setGestationDays] = useState<number>(63);

  // Calculator 2: Whelping Triage
  const [whelpP4, setWhelpP4] = useState<number>(1.4);
  const [damTemp, setDamTemp] = useState<number>(98.4);
  const [greenMin, setGreenMin] = useState<number>(0);
  const [pushMin, setPushMin] = useState<number>(0);

  // Calculator 3: Fetal Doppler vs Temp
  const [fetalBpm, setFetalBpm] = useState<number>(225);
  const [compareTemp, setCompareTemp] = useState<number>(99.8);

  // Calculator 4: Strip vs FIA
  const [benchP4, setBenchP4] = useState<number>(6.2);

  // Calculator 5 & Timeline active stage
  const [selectedStageId, setSelectedStageId] = useState<string>('pre-heat');

  useEffect(() => {
    const param = searchParams.get('tool') as ToolTabId | null;
    if (param && validTabIds.includes(param) && param !== activeTool) {
      setActiveTool(param);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleSelectTool = (id: ToolTabId) => {
    setActiveTool(id);
    const next = new URLSearchParams(searchParams);
    next.set('tool', id);
    setSearchParams(next, { replace: true });
  };

  const p4Ng = useMemo(() => (unit === 'ng/mL' ? p4Raw : +(p4Raw / 3.18).toFixed(2)), [unit, p4Raw]);
  const p4Nmol = useMemo(() => (unit === 'nmol/L' ? p4Raw : +(p4Raw * 3.18).toFixed(1)), [unit, p4Raw]);
  const p4Info = useMemo(() => interpretProgesterone(p4Ng), [p4Ng]);
  const estDueDate = useMemo(
    () => formatDateAddDays(testDate, gestationDays - p4Info.offsetFromOvulation),
    [testDate, gestationDays, p4Info.offsetFromOvulation],
  );

  const whelpingTriage = useMemo(() => {
    if (greenMin >= 60 || pushMin >= 30 || fetalBpm < 150) {
      return {
        status: 'URGENT VETERINARY C-SECTION TRIAGE',
        level: 'emergency',
        summary:
          'Active pushing >30 minutes without delivery, green uteroverdin discharge >60 minutes without a pup, or fetal BPM below 150 indicates dystocia / fetal hypoxia. Contact reproductive vet immediately.',
      };
    }
    if (whelpP4 <= 1.9 || damTemp <= 98.8 || pushMin > 0 || greenMin > 0) {
      return {
        status: 'STAGE 1 / ACTIVE WHELPING PREP',
        level: 'active',
        summary:
          'Reverse progesterone below 2.0 ng/mL or sustained temp drop confirms impending or Stage 1 labor within 12–24 hours. Prepare warming box, suction bulb, Doppler, and Plasma™ / Goat Brew™ golden-window syringes.',
      };
    }
    return {
      status: 'LATE GESTATION RESTING',
      level: 'calm',
      summary:
        'Dam remains in luteal progesterone maintenance. Continue calm hydration, weigh food portions across smaller frequent meals, and monitor Reverse P4 + fetal BPM every 12 hours.',
    };
  }, [greenMin, pushMin, fetalBpm, whelpP4, damTemp]);

  const dopplerZone = useMemo(() => {
    if (fetalBpm >= 200) {
      return {
        label: 'Healthy Normal Zone (>200 BPM)',
        color: '#2E5A44',
        bg: '#E3EFE8',
        guidance: 'Strong fetal cardiac tone with clean placental oxygen delivery. Routine monitoring.',
      };
    }
    if (fetalBpm >= 160) {
      return {
        label: 'Early Contraction / Watch Zone (160–199 BPM)',
        color: '#9A6700',
        bg: '#FDF4DC',
        guidance: 'Monitor every 20–30 minutes for transient dips tied to uterine contractions.',
      };
    }
    if (fetalBpm >= 140) {
      return {
        label: 'Hypoxic Stress Alert (140–159 BPM)',
        color: '#D46A4E',
        bg: '#FBECE7',
        guidance: 'Sustained fetal stress. Alert your veterinary reproductive clinic immediately.',
      };
    }
    return {
      label: 'CRITICAL C-SECTION EMERGENCY (<140 BPM)',
      color: '#991B1B',
      bg: '#FEE2E2',
      guidance: 'Immediate surgical intervention required to protect neonatal survival.',
    };
  }, [fetalBpm]);

  const activeStage = useMemo(
    () => LITTER_STAGES.find((s) => s.id === selectedStageId) ?? LITTER_STAGES[0],
    [selectedStageId],
  );

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#1C2621] pb-20">
      <SEO
        title="Reproduction, Ovulation & Whelping Lab | OKC Frenchies"
        description="Free interactive canine progesterone calculator, fetal heart rate Doppler guide, whelping readiness triage, and Mom & Puppy nutritional protocols by OKC Frenchies."
        url="https://okcfrenchies.com/reproduction"
      />

      {/* HERO SECTION */}
      <section className="pt-28 pb-12 px-4 sm:px-6 lg:px-10 border-b border-[#E2DDD2] bg-gradient-to-b from-[#EFECE4] to-[#F6F4EE]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2E5A44] text-white text-xs font-bold uppercase tracking-wider">
              <Microscope size={13} /> OKC Frenchies · Theriogenology Lab
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFECE4] border border-[#D8D1C4] text-[#2E5A44] text-xs font-bold">
              Nutrition Powered by Raw &amp; Paw Co. + K9SS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#1C2621] leading-[1.08] tracking-tight">
                Reproduction, Progesterone{' '}
                <span className="text-[#2E5A44]">&amp; Whelping Lab.</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#5C6B63] leading-relaxed max-w-2xl">
                Our Oklahoma City theriogenology workspace—built to separate precision ovulation &amp;
                whelp-night protocols onto OKC Frenchies while connecting every stage directly to
                clean supplementation from Raw &amp; Paw Co. and K9SS.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#repro-calculators"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white px-6 py-3 text-sm font-bold transition shadow-sm"
                >
                  Open Calculators <ArrowRight size={15} />
                </a>
                <a
                  href="#repro-supplements"
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EFECE4] text-[#1C2621] border border-[#D8D1C4] px-6 py-3 text-sm font-bold transition"
                >
                  <ShoppingBag size={15} className="text-[#D46A4E]" />
                  Shop Repro Supplements
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { label: 'LH Surge', val: '2.0 ng/mL', sub: 'Day 0 Baseline' },
                { label: 'Ovulation', val: '5.0+ ng/mL', sub: '+48h Post-LH' },
                { label: 'Fertile AI', val: '10–20 ng/mL', sub: 'Peak Conception' },
                { label: 'Reverse P4', val: '<2.0 ng/mL', sub: '12–24h Pre-Whelp' },
                { label: 'Fetal Healthy', val: '>200 BPM', sub: 'Normal Doppler' },
                { label: 'Hypoxic Alert', val: '<155 BPM', sub: 'Urgent Vet Call' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white border border-[#E2DDD2] p-3.5 shadow-2xs"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B63]">
                    {stat.label}
                  </div>
                  <div className="font-display font-bold text-lg text-[#1C2621] mt-0.5">
                    {stat.val}
                  </div>
                  <div className="text-[11px] font-medium text-[#2E5A44]">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 5-TOOL CALCULATOR SUITE */}
      <section id="repro-calculators" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-10">
        {/* Tool Tab Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#E2DDD2]">
          {TOOL_TABS.map((tab) => {
            const active = activeTool === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTool(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#2E5A44] text-white shadow-xs'
                    : 'bg-white text-[#1C2621] border border-[#E2DDD2] hover:border-[#2E5A44]'
                }`}
              >
                <span>{tab.shortLabel}</span>
                <span
                  className={`hidden sm:inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-[#EFECE4] text-[#5C6B63]'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tool Panel */}
        <div className="mt-6 rounded-3xl bg-white border border-[#E2DDD2] shadow-sm p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#EFECE4]">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C2621]">
                {TOOL_TABS.find((t) => t.id === activeTool)?.label}
              </h2>
              <p className="mt-1 text-sm text-[#5C6B63]">
                {TOOL_TABS.find((t) => t.id === activeTool)?.description}
              </p>
            </div>
            <a
              href={`https://rawandpawco.com/tools/${activeTool}?brand=okc-frenchies`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EFECE4] hover:bg-[#E2DDD2] text-[#1C2621] px-4 py-2 text-xs font-bold transition"
            >
              Export Social PNG Card <ExternalLink size={13} />
            </a>
          </div>

          {/* 1. PROGESTERONE WORKSTATION */}
          {activeTool === 'progesterone-workstation' && (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5C6B63]">
                    Serum Progesterone Reading
                  </label>
                  <div className="inline-flex rounded-full bg-[#EFECE4] p-1 border border-[#E2DDD2]">
                    {(['ng/mL', 'nmol/L'] as const).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => {
                          if (u === unit) return;
                          setP4Raw(u === 'nmol/L' ? +(p4Raw * 3.18).toFixed(1) : +(p4Raw / 3.18).toFixed(2));
                          setUnit(u);
                        }}
                        className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                          unit === u ? 'bg-[#2E5A44] text-white' : 'text-[#5C6B63]'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display font-bold text-3xl text-[#1C2621]">
                      {p4Raw} <span className="text-base font-sans text-[#5C6B63]">{unit}</span>
                    </span>
                    <span className="text-xs font-bold text-[#2E5A44]">
                      = {p4Ng} ng/mL · {p4Nmol} nmol/L
                    </span>
                  </div>
                  <input
                    type="range"
                    min={unit === 'ng/mL' ? 0.2 : 0.6}
                    max={unit === 'ng/mL' ? 30 : 95.4}
                    step={unit === 'ng/mL' ? 0.2 : 0.5}
                    value={p4Raw}
                    onChange={(e) => setP4Raw(parseFloat(e.target.value))}
                    className="mt-3 w-full accent-[#2E5A44] cursor-pointer"
                  />
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[
                      { ng: 0.8, label: '0.8 Baseline' },
                      { ng: 2.4, label: '2.4 LH Surge' },
                      { ng: 5.8, label: '5.8 Ovulation' },
                      { ng: 12.4, label: '12.4 Peak AI' },
                      { ng: 1.6, label: '1.6 Reverse P4' },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setP4Raw(
                            unit === 'ng/mL' ? preset.ng : +(preset.ng * 3.18).toFixed(1),
                          );
                        }}
                        className="rounded-full border border-[#D8D1C4] bg-white hover:border-[#2E5A44] px-3 py-1 text-[11px] font-bold text-[#1C2621] cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6B63] mb-1.5">
                      Sample Test Date
                    </label>
                    <input
                      type="date"
                      value={testDate}
                      onChange={(e) => setTestDate(e.target.value)}
                      className="w-full rounded-xl border border-[#D8D1C4] bg-[#F6F4EE] px-3.5 py-2.5 text-sm font-semibold text-[#1C2621]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6B63] mb-1.5">
                      Gestation Avg (Ovulation+)
                    </label>
                    <select
                      value={gestationDays}
                      onChange={(e) => setGestationDays(Number(e.target.value))}
                      className="w-full rounded-xl border border-[#D8D1C4] bg-[#F6F4EE] px-3.5 py-2.5 text-sm font-semibold text-[#1C2621]"
                    >
                      <option value={61}>Brachycephalic Early (61d)</option>
                      <option value={62}>French Bulldog Avg (62d)</option>
                      <option value={63}>Standard Canine Avg (63d)</option>
                      <option value={64}>Large Breed Avg (64d)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-5 flex flex-col justify-between">
                <div>
                  <div
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold ${p4Info.tone}`}
                  >
                    <FlaskConical size={13} />
                    {p4Info.phase}
                  </div>
                  <p className="mt-3 text-sm text-[#1C2621] leading-relaxed font-medium">
                    {p4Info.action}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white border border-[#E2DDD2] p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5C6B63]">
                        <Calendar size={12} className="text-[#2E5A44]" /> Est. Whelp Window
                      </div>
                      <div className="mt-1 font-display font-bold text-lg text-[#1C2621]">
                        {estDueDate}
                      </div>
                      <div className="text-[11px] text-[#5C6B63]">
                        Based on Ovulation+{gestationDays}d
                      </div>
                    </div>
                    <div className="rounded-xl bg-white border border-[#E2DDD2] p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5C6B63]">
                        <Sparkles size={12} className="text-[#D46A4E]" /> Status Window
                      </div>
                      <div className="mt-1 font-bold text-sm text-[#1C2621]">
                        {p4Info.windowLabel}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2DDD2] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#5C6B63]">
                    Supporting a conception cycle?
                  </span>
                  <a
                    href="https://rawandpawco.com/products/lets-get-littered-female-dog-fertility-supplement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#D46A4E] hover:bg-[#B8573D] text-white px-4 py-2 text-xs font-bold transition"
                  >
                    Shop Let&apos;s Get Littered™ <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* 2. WHELPING READINESS & LABOR TRIAGE */}
          {activeTool === 'whelping-readiness-simulator' && (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-4">
                  <div className="flex justify-between text-xs font-bold text-[#1C2621]">
                    <span>Reverse Progesterone</span>
                    <span className="text-[#2E5A44]">{whelpP4.toFixed(1)} ng/mL</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={5.0}
                    step={0.1}
                    value={whelpP4}
                    onChange={(e) => setWhelpP4(parseFloat(e.target.value))}
                    className="mt-3 w-full accent-[#2E5A44]"
                  />
                  <div className="mt-1 text-[11px] text-[#5C6B63]">
                    &lt; 2.0 ng/mL = 12–24 hr onset
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-4">
                  <div className="flex justify-between text-xs font-bold text-[#1C2621]">
                    <span>Dam Rectal Temp</span>
                    <span className="text-[#D46A4E]">{damTemp.toFixed(1)}°F</span>
                  </div>
                  <input
                    type="range"
                    min={96.5}
                    max={101.5}
                    step={0.1}
                    value={damTemp}
                    onChange={(e) => setDamTemp(parseFloat(e.target.value))}
                    className="mt-3 w-full accent-[#D46A4E]"
                  />
                  <div className="mt-1 text-[11px] text-[#5C6B63]">
                    Drop &lt;98.8°F signals Stage 1
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-4">
                  <div className="flex justify-between text-xs font-bold text-[#1C2621]">
                    <span>Green Discharge Elapsed</span>
                    <span className="text-[#1C2621]">{greenMin} min</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={120}
                    step={5}
                    value={greenMin}
                    onChange={(e) => setGreenMin(Number(e.target.value))}
                    className="mt-3 w-full accent-[#2E5A44]"
                  />
                  <div className="mt-1 text-[11px] text-[#5C6B63]">Alert at &ge; 60 min with no pup</div>
                </div>

                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-4">
                  <div className="flex justify-between text-xs font-bold text-[#1C2621]">
                    <span>Active Hard Pushing</span>
                    <span className="text-[#1C2621]">{pushMin} min</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={60}
                    step={5}
                    value={pushMin}
                    onChange={(e) => setPushMin(Number(e.target.value))}
                    className="mt-3 w-full accent-[#D46A4E]"
                  />
                  <div className="mt-1 text-[11px] text-[#5C6B63]">Alert at &ge; 30 min with no pup</div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-[#E2DDD2] bg-[#F6F4EE] p-5 flex flex-col justify-between">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                      whelpingTriage.level === 'emergency'
                        ? 'bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5]'
                        : whelpingTriage.level === 'active'
                          ? 'bg-[#FDF4DC] text-[#78530A] border border-[#EED286]'
                          : 'bg-[#E3EFE8] text-[#2E5A44] border border-[#B7D4C3]'
                    }`}
                  >
                    <AlertTriangle size={13} />
                    {whelpingTriage.status}
                  </span>

                  <p className="mt-3 text-sm text-[#1C2621] leading-relaxed font-medium">
                    {whelpingTriage.summary}
                  </p>

                  <div className="mt-4 rounded-xl bg-white border border-[#E2DDD2] p-3.5 space-y-1.5 text-xs text-[#5C6B63]">
                    <div className="font-bold text-[#1C2621]">4-Hour Golden Window Checklist:</div>
                    <div>• Oral Plasma™ + Colostrum (Goat Brew™) immediately post-birth</div>
                    <div>• Record individual pup birth weights AM &amp; PM for first 7 days</div>
                    <div>• Maintain whelping nest at 85–90°F during Week 1 (no drafts)</div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href="https://rawandpawco.com/products/raw-and-paw-naturals-bovine-plasma-dog-supplement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white px-4 py-2 text-xs font-bold"
                  >
                    Shop Plasma™ IgG <ExternalLink size={12} />
                  </a>
                  <a
                    href="https://rawandpawco.com/products/goat-brew-goat-milk-dog-supplement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#D8D1C4] hover:border-[#2E5A44] text-[#1C2621] px-4 py-2 text-xs font-bold"
                  >
                    Shop Goat Brew™ <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* 3. FETAL DOPPLER VS RECTAL TEMP */}
          {activeTool === 'fetal-heart-rate' && (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6B63]">
                      <HeartPulse size={14} className="text-[#D46A4E]" /> Fetal Heart Rate (BPM)
                    </span>
                    <span className="font-display font-bold text-2xl text-[#1C2621]">
                      {fetalBpm} BPM
                    </span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={260}
                    step={5}
                    value={fetalBpm}
                    onChange={(e) => setFetalBpm(Number(e.target.value))}
                    className="mt-3 w-full accent-[#D46A4E]"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      { bpm: 230, label: '230 BPM Healthy' },
                      { bpm: 155, label: '155 BPM Hypoxic Alert' },
                      { bpm: 135, label: '135 BPM Emergency' },
                    ].map((p) => (
                      <button
                        key={p.bpm}
                        type="button"
                        onClick={() => setFetalBpm(p.bpm)}
                        className="rounded-full bg-white border border-[#D8D1C4] hover:border-[#2E5A44] px-3 py-1 text-xs font-bold cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6B63]">
                      <Thermometer size={14} className="text-[#2E5A44]" /> Dam Rectal Temp
                    </span>
                    <span className="font-display font-bold text-2xl text-[#1C2621]">
                      {compareTemp.toFixed(1)}°F
                    </span>
                  </div>
                  <input
                    type="range"
                    min={96.5}
                    max={101.5}
                    step={0.1}
                    value={compareTemp}
                    onChange={(e) => setCompareTemp(parseFloat(e.target.value))}
                    className="mt-3 w-full accent-[#2E5A44]"
                  />
                  <p className="mt-2 text-xs text-[#5C6B63]">
                    In ~65% of dams—especially brachycephalic or small litters—temp dips are missed
                    overnight or never cross below 98.6°F.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-[#E2DDD2] bg-[#F6F4EE] p-5 flex flex-col justify-between">
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold"
                    style={{ backgroundColor: dopplerZone.bg, color: dopplerZone.color }}
                  >
                    <Activity size={13} />
                    {dopplerZone.label}
                  </span>
                  <p className="mt-3 text-sm font-medium text-[#1C2621] leading-relaxed">
                    {dopplerZone.guidance}
                  </p>

                  <div className="mt-4 rounded-xl bg-white border border-[#E2DDD2] p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B63] mb-2">
                      Simulated Doppler Trace ({fetalBpm} BPM)
                    </div>
                    <div className="flex items-end gap-1.5 h-16">
                      {[42, 78, 56, 95, 62, 88, 48, 84, 58, 92, 50, 80, 64, 96, 52, 76].map(
                        (h, idx) => (
                          <div
                            key={idx}
                            className="flex-1 rounded-t"
                            style={{
                              height: `${Math.max(18, Math.round((h * fetalBpm) / 245))}%`,
                              backgroundColor: dopplerZone.color,
                            }}
                          />
                        ),
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <a
                    href="https://rawandpawco.com/lab/clinical-diagnostics-healvet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2E5A44] hover:bg-[#234735] text-white px-5 py-2.5 text-xs font-bold"
                  >
                    Explore Healvet &amp; Doppler Gear on Raw &amp; Paw <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* 4. COLOR STRIPS VS QUANTITATIVE FIA */}
          {activeTool === 'strip-vs-analyzer' && (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-5">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5C6B63]">
                    True Serum P4
                  </span>
                  <span className="font-display font-bold text-3xl text-[#1C2621]">
                    {benchP4.toFixed(1)} ng/mL
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={25.0}
                  step={0.5}
                  value={benchP4}
                  onChange={(e) => setBenchP4(parseFloat(e.target.value))}
                  className="mt-4 w-full accent-[#2E5A44]"
                />
                <div className="mt-4 space-y-2 text-xs text-[#5C6B63]">
                  <div>• Laser FIA reads exact numerical velocity down to 0.1 ng/mL decimals.</div>
                  <div>• Semi-quantitative paper strips rely on subjective eye color matching.</div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#FBECE7] border border-[#D46A4E]/40 p-5">
                  <span className="inline-block rounded-full bg-[#D46A4E] text-white text-[10px] font-bold uppercase px-2.5 py-0.5">
                    Paper Color Strip
                  </span>
                  <h3 className="mt-2 font-display font-bold text-lg text-[#1C2621]">
                    Subjective Color Bucket
                  </h3>
                  <p className="mt-2 text-xs text-[#5C6B63] leading-relaxed">
                    {benchP4 < 2.5
                      ? 'Shows dark pink/red C-line vs. T-line—cannot distinguish 0.8 from 2.4 ng/mL LH surge onset.'
                      : benchP4 < 10.0
                        ? 'Pale pink plateau—clusters 3.5 ng/mL and 8.5 ng/mL into the same faint color box.'
                        : 'White / blank T-line—plateaus completely above 10 ng/mL with zero progression metric.'}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#E3EFE8] border border-[#2E5A44] p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-[#2E5A44] text-white text-[10px] font-bold uppercase px-2.5 py-0.5">
                      Healvet HV-FIA-3000
                    </span>
                    <h3 className="mt-2 font-display font-bold text-lg text-[#1C2621]">
                      {benchP4.toFixed(1)} ng/mL (±0.1 FIA)
                    </h3>
                    <p className="mt-2 text-xs text-[#1C2621] leading-relaxed">
                      Quantitative immunofluorescence (r &gt; 0.94 vs IDEXX) pinpoints whether a dam
                      needs breeding today or in 48 hours.
                    </p>
                  </div>
                  <a
                    href="https://rawandpawco.com/lab/clinical-diagnostics-healvet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2E5A44] text-white px-4 py-2 text-xs font-bold hover:bg-[#234735]"
                  >
                    Inspect Healvet 3000 Specs <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* 5. LITTER CYCLE NAVIGATOR WIDGET */}
          {activeTool === 'litter-cycle-navigator' && (
            <div className="mt-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                {LITTER_STAGES.map((stage) => {
                  const active = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`text-left rounded-2xl p-4 border transition cursor-pointer ${
                        active
                          ? 'bg-[#2E5A44] text-white border-[#2E5A44] shadow-sm'
                          : 'bg-[#F6F4EE] text-[#1C2621] border-[#E2DDD2] hover:border-[#2E5A44]'
                      }`}
                    >
                      <div
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          active ? 'text-[#F4D37E]' : 'text-[#D46A4E]'
                        }`}
                      >
                        Stage {stage.stageNum} · {stage.timing}
                      </div>
                      <div className="font-display font-bold text-base mt-1">{stage.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2E5A44]">
                    {activeStage.timing}
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#1C2621] mt-1">
                    {activeStage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C6B63] leading-relaxed">
                    {activeStage.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {activeStage.focus.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#1C2621]">
                        <CheckCircle2 size={16} className="text-[#2E5A44] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-center gap-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#5C6B63]">
                    Recommended Raw &amp; Paw Stage Stack
                  </div>
                  {activeStage.rawAndPawStack.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-[#E2DDD2] hover:border-[#2E5A44] p-4 transition"
                    >
                      <div>
                        <div className="font-bold text-sm text-[#1C2621]">{item.name}</div>
                        <div className="text-xs text-[#2E5A44] font-medium">{item.note}</div>
                      </div>
                      <ExternalLink size={15} className="text-[#5C6B63] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4-STAGE TIMELINE SUMMARY */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-14">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D46A4E]">
            <Baby size={14} /> Complete Litter Roadmap
          </span>
          <h2 className="font-display font-bold text-3xl text-[#1C2621] mt-1">
            From Day -60 Conditioning to Puppy Weaning
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {LITTER_STAGES.map((stage) => (
            <div
              key={stage.id}
              className="rounded-3xl bg-white border border-[#E2DDD2] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2E5A44] text-white text-xs font-bold">
                    {stage.stageNum}
                  </span>
                  <span className="text-[11px] font-bold text-[#5C6B63]">{stage.timing}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#1C2621] mt-3">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs text-[#5C6B63] leading-relaxed">{stage.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedStageId(stage.id);
                  handleSelectTool('litter-cycle-navigator');
                  document.getElementById('repro-calculators')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2E5A44] hover:text-[#D46A4E] cursor-pointer"
              >
                Inspect Stage Stack <ArrowRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* RAW & PAW + K9SS PRODUCT FUNNEL */}
      <section id="repro-supplements" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block rounded-full bg-[#E3EFE8] text-[#2E5A44] text-xs font-bold px-3.5 py-1 mb-2">
              🛒 Official Fulfillment via RawAndPawCo.com
            </span>
            <h2 className="font-display font-bold text-3xl text-[#1C2621]">
              Reproduction Supplements &amp; Diagnostic Hardware
            </h2>
            <p className="mt-1.5 text-sm text-[#5C6B63] max-w-2xl">
              Every supplement and progesterone bench analyzer referenced in our Oklahoma City
              program ships direct from our sister site Raw &amp; Paw Co. &amp; K9SS.
            </p>
          </div>
          <a
            href="https://rawandpawco.com/shop/supplements-by-goal?goal=breeder"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E5A44] hover:text-[#D46A4E]"
          >
            Browse All Mom &amp; Puppy Stacks <ExternalLink size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REPRO_PRODUCTS.map((product) => (
            <a
              key={product.name}
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl bg-white border border-[#E2DDD2] hover:border-[#2E5A44] p-5 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative w-full aspect-[4/3] mb-4 overflow-hidden rounded-2xl bg-[#F6F4EE] border border-[#E2DDD2] flex items-center justify-center">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="p-6 text-center">
                    <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2E5A44] text-white mb-2">
                      <Microscope size={28} />
                    </div>
                    <div className="font-display font-bold text-lg text-[#1C2621]">
                      HV-FIA-3000 Analyzer
                    </div>
                    <div className="text-xs font-semibold text-[#5C6B63]">
                      0.2–100 ng/mL · r &gt; 0.94 IDEXX
                    </div>
                  </div>
                )}
                <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 border border-[#E2DDD2] px-2.5 py-0.5 text-[10px] font-bold text-[#2E5A44]">
                  {product.tag}
                </span>
              </div>

              <div className="text-[11px] font-bold uppercase tracking-wider text-[#2E5A44]">
                {product.brand}
              </div>
              <h3 className="font-display font-bold text-xl text-[#1C2621] mt-1 group-hover:text-[#2E5A44] transition-colors">
                {product.name}
              </h3>
              <p className="mt-2 text-xs text-[#5C6B63] leading-relaxed flex-1">
                {product.description}
              </p>

              <div className="mt-4 pt-3 border-t border-[#EFECE4] flex items-center justify-between">
                <span className="font-bold text-base text-[#D46A4E]">{product.price}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3EFE8] group-hover:bg-[#2E5A44] text-[#2E5A44] group-hover:text-white px-3.5 py-1.5 text-xs font-bold transition-colors">
                  Shop Raw &amp; Paw <ExternalLink size={12} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* WHOLESALE & BULK KENNEL CTA BANNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-14">
        <div className="rounded-3xl bg-[#1C2621] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F4D37E] mb-2">
              <ShieldCheck size={15} /> Kennel Wholesale &amp; Bulk Packs
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl">
              Need 5 lb Kennel Bags or Vet Clinic Account Pricing?
            </h2>
            <p className="mt-2 text-sm text-[#C7D8CD] leading-relaxed">
              Veterinary theriogenology clinics and established programs qualify for bulk 5 lb bags
              and multi-case bundle tiers through Raw &amp; Paw Co.&apos;s Partner Portal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://rawandpawco.com/wholesale/become-a-retailer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4D37E] hover:bg-[#E7C262] text-[#1C2621] px-6 py-3 text-sm font-bold transition"
            >
              Partner &amp; Clinic Pricing <ExternalLink size={14} />
            </a>
            <a
              href="https://rawandpawco.com/tools"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white px-5 py-3 text-sm font-bold transition"
            >
              Shareable Social Cards <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReproductionLab;
