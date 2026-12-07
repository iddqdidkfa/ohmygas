/** Networks with a logo file in public/logos/<id>.png (square, 128px). */
const WITH_LOGO = new Set(['amic', 'avtotrans', 'bars', 'brentoil', 'brsm', 'bvs', 'chipo', 'dnipronafta', 'euro5', 'grandpetrol', 'klo', 'mango', 'market', 'marshal', 'neftek', 'okko', 'ovis', 'parallel', 'rls', 'rodnik', 'shell', 'socar', 'ukrnafta', 'upg', 'wog', 'zog']);

/** Relative URL (works under any base path), or null when the network has no logo. */
export const logoUrl = (networkId: string) => (WITH_LOGO.has(networkId) ? `logos/${networkId}.png` : null);
