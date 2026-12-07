import type { Network } from './types';

export const NETWORKS: Network[] = [
  { id: 'wog', name: 'WOG', color: '#00a651', aliases: ['wog', 'вог'] },
  { id: 'okko', name: 'OKKO', color: '#6bba45', aliases: ['okko', 'окко'] },
  { id: 'socar', name: 'SOCAR', color: '#0072bc', aliases: ['socar', 'сокар'] },
  { id: 'upg', name: 'UPG', color: '#f7941d', aliases: ['upg', 'упг'] },
  { id: 'klo', name: 'KLO', color: '#0b3d91', aliases: ['klo', 'кло'] },
  { id: 'shell', name: 'Shell', color: '#fbce07', aliases: ['shell', 'шелл'] },
  { id: 'brsm', name: 'БРСМ-Нафта', color: '#7b1fa2', aliases: ['брсм', 'brsm'] },
  { id: 'amic', name: 'AMIC', color: '#00838f', aliases: ['amic', 'аміc', 'амік'] },
  { id: 'glusco', name: 'Glusco', color: '#c2185b', aliases: ['glusco', 'глуско'] },
  { id: 'ukrnafta', name: 'Укрнафта', color: '#1565c0', aliases: ['ukrnafta', 'укрнафта'] },
  { id: 'chipo', name: 'Chipo', color: '#ef6c00', aliases: ['chipo', 'чіпо'] },
  { id: 'marshal', name: 'Marshal', color: '#455a64', aliases: ['marshal', 'маршал'] },
  { id: 'neftek', name: 'Neftek', color: '#6d4c41', aliases: ['neftek', 'нефтек'] },
  { id: 'greenwave', name: 'Green Wave', color: '#2e7d32', aliases: ['green wave', 'грін вейв'] },
  { id: 'grandpetrol', name: 'Grand Petrol', color: '#ad1457', aliases: ['grand petrol'] },
  { id: 'mango', name: 'Mango', color: '#f9a825', aliases: ['mango', 'манго'] },
  { id: 'bvs', name: 'BVS', color: '#283593', aliases: ['bvs', 'бвс'] },
  { id: 'vst', name: 'VST', color: '#00695c', aliases: ['vst', 'встт'] },
  { id: 'bars', name: 'BARS', color: '#8d1c1c', aliases: [], words: ['bars', 'барс'] },
  { id: 'brentoil', name: 'Brent Oil', color: '#004d40', aliases: [], words: ['brent oil', 'brentoil', 'брент оіл', 'брент ойл'] },
  { id: 'euro5', name: 'EURO5', color: '#1e5aa8', aliases: [], words: ['euro5', 'euro 5', 'євро5', 'євро 5', 'евро5', 'евро 5'] },
  { id: 'ovis', name: 'Ovis', color: '#9c27b0', aliases: [], words: ['ovis', 'овіс', 'овис'] },
  { id: 'parallel', name: 'Parallel', color: '#d32f2f', aliases: [], words: ['parallel', 'паралель', 'параллель'] },
  { id: 'rls', name: 'RLS', color: '#37474f', aliases: [], words: ['rls', 'рлс'] },
  { id: 'rodnik', name: 'Rodnik', color: '#0288d1', aliases: [], words: ['rodnik', 'rod-nik', 'родник', 'роднік', 'род-ник', 'род-нік'] },
  { id: 'sunoil', name: 'SUN OIL', color: '#e65100', aliases: [], words: ['sun oil', 'sunoil', 'сан ойл', 'сан оіл'] },
  { id: 'vostokgaz', name: 'VostokGaz', color: '#5d4037', aliases: [], words: ['vostokgaz', 'vostok gaz', 'востокгаз', 'восток газ', 'восток-газ'] },
  { id: 'zog', name: 'ZOG', color: '#4527a0', aliases: [], words: ['zog', 'зог'] },
  { id: 'avantazh7', name: 'Авантаж 7', color: '#c62828', aliases: [], words: ['avantage 7', 'avantage7', 'авантаж 7', 'авантаж7'], exact: ['avantage', 'авантаж'] },
  { id: 'avtotrans', name: 'Автотранс', color: '#558b2f', aliases: [], exact: ['автотранс', 'avtotrans'] },
  { id: 'dnipronafta', name: 'Дніпронафта', color: '#01579b', aliases: [], words: ['дніпронафта', 'дніпронефть', 'днепронефть', 'dnipronafta'] },
  { id: 'katral', name: 'Катрал', color: '#6a1b9a', aliases: [], words: ['катрал', 'katral'] },
  { id: 'kvorum', name: 'Кворум', color: '#827717', aliases: [], words: ['кворум', 'kvorum', 'quorum'] },
  { id: 'market', name: 'Маркет', color: '#bf360c', aliases: [], exact: ['маркет', 'market'] },
  { id: 'olas', name: 'Олас', color: '#00796b', aliases: [], words: ['олас', 'olas'] },
  { id: 'rurgrup', name: 'Рур груп', color: '#3e2723', aliases: [], words: ['rur', 'рур груп', 'рур'] },
  { id: 'svoi', name: 'СВОЇ', color: '#1a237e', aliases: [], exact: ['свої', 'svoi'] },
  { id: 'faktor', name: 'Фактор', color: '#880e4f', aliases: [], exact: ['фактор', 'faktor', 'factor'] },
  { id: 'other', name: 'Інші', color: '#757575', aliases: [] },
];

export const NETWORK_BY_ID: Record<string, Network> = Object.fromEntries(
  NETWORKS.map((n) => [n.id, n]),
);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasWord = (hay: string, word: string) => new RegExp(`(?<![\\p{L}\\p{N}])${escape(word)}(?![\\p{L}\\p{N}])`, 'u').test(hay);
/** "АЗС «Маркет»" -> "маркет" */
const bare = (s: string) => s.toLowerCase().replace(/["'«»“”]/g, '').replace(/^\s*азс\s+/, '').trim();

/** Map free-form OSM brand/name/operator text to a canonical network id. */
export function detectNetwork(...texts: (string | undefined)[]): string {
  const fields = texts.filter((t): t is string => !!t);
  if (!fields.length) return 'other';
  const hay = fields.join(' ').toLowerCase();
  const whole = fields.map(bare);
  for (const n of NETWORKS) {
    if (
      n.aliases.some((a) => hay.includes(a)) ||
      n.words?.some((w) => hasWord(hay, w)) ||
      n.exact?.some((e) => whole.includes(e))
    )
      return n.id;
  }
  return 'other';
}
