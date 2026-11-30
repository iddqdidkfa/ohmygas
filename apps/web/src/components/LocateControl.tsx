import L from 'leaflet';
import { useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Circle, CircleMarker, useMap } from 'react-leaflet';
import { uk } from '../uk';

interface Pos { lat: number; lng: number; acc: number }

/** View diameter around the user, in metres. */
const VIEW_SIZE_M = 2000;
const GEO_OPTS: PositionOptions = { enableHighAccuracy: true, maximumAge: 60_000, timeout: 15_000 };

/**
 * Shows the user's position and zooms to a ~2 km area around it on first fix.
 * Exposes `center()` through centerRef so a button outside the map can return to that view
 * (a button inside the Leaflet container would have its clicks swallowed before React sees them).
 */
export default function LocateControl({
  onError,
  centerRef,
}: {
  onError: (msg: string) => void;
  centerRef: MutableRefObject<(() => void) | null>;
}) {
  const map = useMap();
  const [pos, setPos] = useState<Pos | null>(null);
  const centeredOnce = useRef(false);

  const fit = useCallback((p: Pos) => map.fitBounds(L.latLng(p.lat, p.lng).toBounds(VIEW_SIZE_M)), [map]);
  const toPos = (g: GeolocationPosition): Pos => ({ lat: g.coords.latitude, lng: g.coords.longitude, acc: g.coords.accuracy });
  const errText = (e: GeolocationPositionError) => (e.code === e.PERMISSION_DENIED ? uk.geoDenied : uk.geoFailed);

  useEffect(() => {
    if (!('geolocation' in navigator)) return;
    const id = navigator.geolocation.watchPosition(
      (g) => {
        const p = toPos(g);
        setPos(p);
        if (!centeredOnce.current) {
          centeredOnce.current = true;
          fit(p);
        }
      },
      // stay on the Ukraine overview silently; errors are reported when the user presses the button
      () => {},
      GEO_OPTS,
    );
    return () => navigator.geolocation.clearWatch(id);
  }, [fit]);

  const center = () => {
    if (pos) return fit(pos);
    if (!('geolocation' in navigator)) return onError(uk.geoUnsupported);
    navigator.geolocation.getCurrentPosition(
      (g) => {
        const p = toPos(g);
        setPos(p);
        centeredOnce.current = true;
        fit(p);
      },
      (e) => onError(errText(e)),
      GEO_OPTS,
    );
  };
  centerRef.current = center;

  return (
    <>
      {pos && (
        <>
          {pos.acc < 1000 && <Circle center={[pos.lat, pos.lng]} radius={pos.acc} pathOptions={{ color: '#0b6bcb', weight: 1, fillOpacity: 0.1 }} />}
          <CircleMarker center={[pos.lat, pos.lng]} radius={7} pathOptions={{ color: '#fff', weight: 2, fillColor: '#0b6bcb', fillOpacity: 1 }} />
        </>
      )}
    </>
  );
}
