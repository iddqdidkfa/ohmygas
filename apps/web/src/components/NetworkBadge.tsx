import type { Network } from '@ohmygas/shared';
import { logoUrl } from '../lib/logos';

/** Network logo, or a coloured circle with initials for networks without one. */
export default function NetworkBadge({ network, size = 22 }: { network: Network; size?: number }) {
  const url = logoUrl(network.id);
  const style = { width: size, height: size };
  if (url) return <img className="net-logo" src={url} alt="" style={style} loading="lazy" />;
  const initials = network.name.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 2).toUpperCase();
  return (
    <span className="net-logo net-initials" style={{ ...style, background: network.color, fontSize: size * 0.42 }} aria-hidden="true">
      {initials}
    </span>
  );
}
