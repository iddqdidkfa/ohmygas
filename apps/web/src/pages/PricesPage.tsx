import { FUEL_LABELS, FUEL_TYPES, NETWORKS, type FuelType } from '@ohmygas/shared';
import { useMemo, useState } from 'react';
import { usePrices } from '../lib/api';
import { indexPrices, priced } from '../lib/pricing';
import { useDiscounts } from '../store/discounts';
import { uk } from '../uk';
import NetworkBadge from '../components/NetworkBadge';

export default function PricesPage() {
  const { data, isLoading, error } = usePrices();
  const discounts = useDiscounts((s) => s.discounts);
  const idx = useMemo(() => indexPrices(data ?? []), [data]);
  const [fuel, setFuel] = useState<FuelType>('A95');
  const ranked = useMemo(
    () =>
      NETWORKS.flatMap((n) => {
        const p = priced(idx, discounts, n.id, fuel);
        return p ? [{ n, p }] : [];
      }).sort((a, b) => a.p.final - b.p.final),
    [idx, discounts, fuel],
  );
  // desktop table: click a fuel header to sort by it (ascending, then descending); networks without a price stay last
  const [sort, setSort] = useState<{ fuel: FuelType; dir: 'asc' | 'desc' } | null>(null);
  const rows = useMemo(() => {
    if (!sort) return NETWORKS;
    const price = (id: string) => priced(idx, discounts, id, sort.fuel)?.final;
    return [...NETWORKS].sort((a, b) => {
      const pa = price(a.id);
      const pb = price(b.id);
      if (pa == null || pb == null) return pa == null ? (pb == null ? 0 : 1) : -1;
      return sort.dir === 'asc' ? pa - pb : pb - pa;
    });
  }, [idx, discounts, sort]);
  const toggleSort = (f: FuelType) =>
    setSort((s) => (s?.fuel === f ? { fuel: f, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { fuel: f, dir: 'asc' }));
  const ariaSort = (f: FuelType) => (sort?.fuel === f ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none');

  if (isLoading) return <div className="page">{uk.loading}</div>;
  if (error) return <div className="page error">{uk.error}</div>;

  const updated = data?.[0]?.updatedAt;
  return (
    <div className="page">
      <h1>{uk.nav.prices}</h1>
      {updated && <p className="hint">{uk.updated}: {new Date(updated).toLocaleString('uk-UA')}</p>}
      <div className="mobile-only">
        <div className="chips" role="tablist">
          {FUEL_TYPES.map((f) => (
            <button key={f} role="tab" aria-selected={f === fuel} className={f === fuel ? 'on' : ''} onClick={() => setFuel(f)}>
              {FUEL_LABELS[f]}
            </button>
          ))}
        </div>
        <ol className="ranking">
          {ranked.map(({ n, p }, i) => (
            <li key={n.id} className={i === 0 ? 'best' : ''}>
              <span className="rank">{i + 1}</span>
              <span className="rname">
                <NetworkBadge network={n} /> {n.name}
              </span>
              <span className="rprice">
                {p.final < p.base && <s className="muted">{p.base.toFixed(2)}</s>}
                <strong className={p.final < p.base ? 'good' : ''}>{p.final.toFixed(2)}</strong>
              </span>
            </li>
          ))}
          {!ranked.length && <li className="muted">{uk.noPrice}</li>}
        </ol>
      </div>
      <div className="table-wrap desktop-only">
        <table>
          <thead>
            <tr>
              <th aria-sort={sort ? 'none' : 'ascending'}>
                <button type="button" className="sort-btn" onClick={() => setSort(null)} title={uk.sortReset}>
                  {uk.network}
                </button>
              </th>
              {FUEL_TYPES.map((f) => (
                <th key={f} aria-sort={ariaSort(f)} className={sort?.fuel === f ? 'sorted' : ''}>
                  <button type="button" className="sort-btn" onClick={() => toggleSort(f)} title={uk.sortBy}>
                    {FUEL_LABELS[f]}
                    <span className="sort-arrow" aria-hidden="true">{sort?.fuel === f ? (sort.dir === 'asc' ? '▲' : '▼') : '↕'}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((n) => (
              <tr key={n.id}>
                <td>
                  <NetworkBadge network={n} /> {n.name}
                </td>
                {FUEL_TYPES.map((f) => {
                  const p = priced(idx, discounts, n.id, f);
                  const cls = sort?.fuel === f ? 'sorted' : '';
                  if (!p) return <td key={f} className={`muted ${cls}`}>—</td>;
                  const has = p.final < p.base;
                  return (
                    <td key={f} className={cls}>
                      {has ? (
                        <>
                          <s className="muted">{p.base.toFixed(2)}</s> <strong className="good">{p.final.toFixed(2)}</strong>
                        </>
                      ) : (
                        p.base.toFixed(2)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
