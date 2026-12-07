import { describe, expect, it } from 'vitest';
import { detectNetwork, NETWORKS } from './networks';

describe('detectNetwork', () => {
  it('matches spelling variants', () => {
    expect(detectNetwork('Параллель')).toBe('parallel');
    expect(detectNetwork('Parallel.ua')).toBe('parallel');
    expect(detectNetwork('Avantage7')).toBe('avantazh7');
    expect(detectNetwork(undefined, 'АЗС «ОВІС»')).toBe('ovis');
    expect(detectNetwork('Восток-Газ')).toBe('vostokgaz');
  });
  it('matches short names only as whole words', () => {
    expect(detectNetwork('БАРС')).toBe('bars');
    expect(detectNetwork('Барсук')).toBe('other');
  });
  it('matches generic words only when they are the whole name', () => {
    expect(detectNetwork('АЗС "Маркет"')).toBe('market');
    expect(detectNetwork('Маркет при АЗС')).toBe('other');
    expect(detectNetwork('Фактор успіху')).toBe('other');
  });
  it('has unique ids and keeps "other" last', () => {
    expect(new Set(NETWORKS.map((n) => n.id)).size).toBe(NETWORKS.length);
    expect(NETWORKS.at(-1)?.id).toBe('other');
  });
});
