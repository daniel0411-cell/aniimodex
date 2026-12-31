import detailsSnapshot from '@/data/current-wiki-details.json';
import type { OfficialAniimoDetail } from '@/data/aniimo-details';
import { getAllAniimos } from '@/lib/aniimo';
import { ELEMENTS } from '@/lib/aniimo-ui';
import { bestAttackers, effectiveness } from '@/lib/type-chart';
import type { Element } from '@/types/aniimo';

type AniimoEntry = ReturnType<typeof getAllAniimos>[number];

export interface StatBenchmarkRow {
  name: string;
  value: number;
  roleAvg: number;
  delta: number;
  maxInDataset: number;
}

export interface MechanicTag {
  id: string;
  en: string;
  hans: string;
  hant: string;
}

export interface DexInsight {
  bst: number;
  bstRank: number;
  totalEntries: number;
  topPercent: number;
  roleCount: number;
  standoutStat: StatBenchmarkRow | null;
  statRows: StatBenchmarkRow[];
  weaknesses: { element: Element; value: number }[];
  resistances: { element: Element; value: number }[];
  strongAgainst: Element[];
  mechanicTags: MechanicTag[];
}

const details = detailsSnapshot.details as OfficialAniimoDetail[];
const detailByNumber = new Map(details.map((d) => [d.number, d]));

function sumAttributes(detail: OfficialAniimoDetail): number {
  return (detail.attributes ?? []).reduce((acc, a) => acc + (Number(a.value) || 0), 0);
}

const MECHANIC_RULES: { pattern: RegExp; tag: MechanicTag }[] = [
  {
    pattern: /\bcrit(?:ical)?\b/i,
    tag: { id: 'crit', en: 'Crit Synergy', hans: '暴击联动', hant: '暴擊聯動' },
  },
  {
    pattern: /\b(?:lockdown|paraly[sz]|charm|confus|stun|freeze|slow|pull)\b/i,
    tag: { id: 'control', en: 'Crowd Control', hans: '控制 / 聚怪', hant: '控制 / 聚怪' },
  },
  {
    pattern: /\b(?:restores?\s+\d+.*?(?:energy|\bep\b)|energy regeneration)\b/i,
    tag: { id: 'energy', en: 'Energy / EP Recovery', hans: '能量回复', hant: '能量回復' },
  },
  {
    pattern: /\b(?:shield|damage reduction|reduces? damage taken)\b/i,
    tag: { id: 'shield', en: 'Shield / Mitigation', hans: '护盾 / 减伤', hant: '護盾 / 減傷' },
  },
  {
    pattern: /\b(?:restores?.*?\bhp\b|healing)\b/i,
    tag: { id: 'heal', en: 'HP Sustain', hans: '生命回复', hant: '生命回復' },
  },
  {
    pattern: /\bbreak\b/i,
    tag: { id: 'break', en: 'Break Pressure', hans: '破韧 / 削韧', hant: '破韌 / 削韌' },
  },
  {
    pattern: /\b(?:lowering.*?resistance|reduces?.*?resistance)\b/i,
    tag: { id: 'shred', en: 'Resistance Shred', hans: '减抗增益', hant: '減抗增益' },
  },
  {
    pattern: /\b(?:removes? debuffs?|removes? the control)\b/i,
    tag: { id: 'cleanse', en: 'Debuff Cleanse', hans: '净化解控', hant: '淨化解控' },
  },
  {
    pattern: /\b(?:dodg(?:e|ing)|blink|dash(?:es)?)\b/i,
    tag: { id: 'mobility', en: 'Dash / Dodge Trigger', hans: '位移 / 闪避触发', hant: '位移 / 閃避觸發' },
  },
];

let cachedContext: {
  allAniimos: AniimoEntry[];
  bstSorted: number[];
  maxByStat: Map<string, number>;
  roleAverages: Map<string, { count: number; avgByStat: Map<string, number> }>;
} | null = null;

function getContext() {
  if (cachedContext) return cachedContext;
  const allAniimos = getAllAniimos();
  const bstSorted = details.map(sumAttributes).sort((a, b) => b - a);
  const maxByStat = new Map<string, number>();
  const roleBuckets = new Map<string, OfficialAniimoDetail[]>();

  for (const entry of allAniimos) {
    const detail = detailByNumber.get(entry.number);
    if (!detail) continue;
    for (const attr of detail.attributes ?? []) {
      const val = Number(attr.value) || 0;
      maxByStat.set(attr.name, Math.max(maxByStat.get(attr.name) ?? 0, val));
    }
    const role = entry.officialRole ?? 'Unknown';
    const list = roleBuckets.get(role) ?? [];
    list.push(detail);
    roleBuckets.set(role, list);
  }

  const roleAverages = new Map<string, { count: number; avgByStat: Map<string, number> }>();
  roleBuckets.forEach((list, role) => {
    const avgByStat = new Map<string, number>();
    const sums = new Map<string, number>();
    for (const d of list) {
      for (const a of d.attributes ?? []) {
        sums.set(a.name, (sums.get(a.name) ?? 0) + (Number(a.value) || 0));
      }
    }
    sums.forEach((sum, statName) => {
      avgByStat.set(statName, Math.round(sum / list.length));
    });
    roleAverages.set(role, { count: list.length, avgByStat });
  });

  cachedContext = { allAniimos, bstSorted, maxByStat, roleAverages };
  return cachedContext;
}

export function getDexInsight(number: string): DexInsight | null {
  const detail = detailByNumber.get(number);
  const attrs = detail?.attributes ?? [];
  if (!detail || attrs.length === 0) return null;
  const { allAniimos, bstSorted, maxByStat, roleAverages } = getContext();
  const aniimo = allAniimos.find((a) => a.number === number);
  if (!aniimo || aniimo.archived) return null;

  const bst = sumAttributes(detail);
  const higherCount = bstSorted.filter((score) => score > bst).length;
  const bstRank = higherCount + 1;
  const totalEntries = bstSorted.length;
  const topPercent = Math.max(1, Math.round((bstRank / totalEntries) * 100));

  const roleKey = aniimo.officialRole ?? 'Unknown';
  const roleInfo = roleAverages.get(roleKey);
  const statRows: StatBenchmarkRow[] = attrs.map((attr) => {
    const value = Number(attr.value) || 0;
    const roleAvg = roleInfo?.avgByStat.get(attr.name) ?? value;
    return {
      name: attr.name,
      value,
      roleAvg,
      delta: value - roleAvg,
      maxInDataset: maxByStat.get(attr.name) ?? Math.max(value, 140),
    };
  });

  const standoutStat = [...statRows].sort((a, b) => b.delta - a.delta || b.value - a.value)[0] ?? null;

  const elements = (aniimo.officialElements ?? []) as Element[];
  const attackers = elements.length > 0 ? bestAttackers(elements) : [];
  const weaknesses = attackers.filter((item) => item.value > 1);
  const resistances = attackers.filter((item) => item.value < 1).sort((a, b) => a.value - b.value);

  const strongSet = new Set<Element>();
  for (const atkEl of elements) {
    for (const defEl of ELEMENTS) {
      const mult = effectiveness(atkEl, defEl);
      if (mult !== null && mult > 1) strongSet.add(defEl);
    }
  }

  const combinedKitText = [...detail.traits, ...detail.skills]
    .map((s) => `${s.name} ${s.description ?? ''}`)
    .join(' ');
  const mechanicTags = MECHANIC_RULES.filter(({ pattern }) => pattern.test(combinedKitText)).map(
    ({ tag }) => tag
  );

  return {
    bst,
    bstRank,
    totalEntries,
    topPercent,
    roleCount: roleInfo?.count ?? 0,
    standoutStat,
    statRows,
    weaknesses,
    resistances,
    strongAgainst: [...strongSet],
    mechanicTags,
  };
}

export function getTeamBuilderBenchmarks() {
  const { allAniimos } = getContext();
  const rows = allAniimos
    .map((entry) => {
      const detail = detailByNumber.get(entry.number);
      if (!detail || entry.archived) return null;
      const getStat = (k: string) => Number((detail.attributes ?? []).find((a) => a.name === k)?.value ?? 0);
      return {
        number: entry.number,
        officialNumber: entry.officialNumber ?? entry.number,
        enName: entry.enName,
        name: entry.name,
        elements: entry.officialElements ?? [],
        role: entry.officialRole ?? 'Unknown',
        bst: sumAttributes(detail),
        atk: getStat('ATK'),
        brk: getStat('BREAK'),
        hp: getStat('HP'),
        regen: getStat('REGEN'),
        mobility: detail.mobility.map((m) => m.name),
      };
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  const topDps = [...rows].filter((r) => r.role === 'DPS').sort((a, b) => b.atk - a.atk || b.bst - a.bst).slice(0, 5);
  const topBreakers = [...rows].filter((r) => r.role === 'Break').sort((a, b) => b.brk - a.brk || b.bst - a.bst).slice(0, 5);
  const topSustain = [...rows]
    .filter((r) => ['Support', 'Heal', 'Regen'].includes(r.role))
    .sort((a, b) => b.bst - a.bst)
    .slice(0, 5);
  const dualElement = [...rows]
    .filter((r) => r.elements.length >= 2)
    .sort((a, b) => b.bst - a.bst)
    .slice(0, 8);

  return { topDps, topBreakers, topSustain, dualElement };
}

export function getTwineTraversalStandouts() {
  const { allAniimos } = getContext();
  return allAniimos
    .map((entry) => {
      const detail = detailByNumber.get(entry.number);
      if (!detail || entry.archived || detail.mobility.length < 2) return null;
      return {
        number: entry.number,
        officialNumber: entry.officialNumber ?? entry.number,
        enName: entry.enName,
        name: entry.name,
        elements: entry.officialElements ?? [],
        role: entry.officialRole ?? 'Unknown',
        abilities: detail.mobility.map((m) => m.name),
        habitats: detail.habitats,
      };
    })
    .filter((r): r is NonNullable<typeof r> => r !== null)
    .sort((a, b) => b.abilities.length - a.abilities.length || a.officialNumber.localeCompare(b.officialNumber))
    .slice(0, 12);
}
