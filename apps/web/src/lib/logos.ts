/** Networks with a logo file in public/logos/<id>.png (square, 128px). */
const WITH_LOGO = new Set(['wog', 'okko', 'socar', 'upg', 'klo', 'shell', 'amic', 'ukrnafta']);

/** Relative URL (works under any base path), or null when the network has no logo. */
export const logoUrl = (networkId: string) => (WITH_LOGO.has(networkId) ? `logos/${networkId}.png` : null);
