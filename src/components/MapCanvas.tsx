import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, useMapEvents, useMap, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L, { LeafletMouseEvent } from 'leaflet';
import { LatLng } from '../types/navigation';

type MapCanvasProps = {
  center?: LatLng;
  zoom?: number;
  waypoints?: LatLng[];
  routeGeometry?: LatLng[];
  onMapClick?: (position: LatLng) => void;
  forceCenter?: boolean;
  currentLocation?: LatLng;
};

const defaultCenter: LatLng = { lat: 51.505, lng: -0.09 };

function ClickHandler({ onMapClick }: { onMapClick?: (position: LatLng) => void }) {
  useMapEvents({
    click(e: LeafletMouseEvent) {
      onMapClick?.({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

function useFixDefaultMarkerIcon() {
  const fixedRef = useRef(false);
  useEffect(() => {
    if (fixedRef.current) return;
    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });
    fixedRef.current = true;
  }, []);
}

function InvalidateSizeOnResize() {
  const map = useMap();
  useEffect(() => {
    const resize = () => map.invalidateSize();
    // Invalidate right after mount and next frame to catch Ionic transitions
    resize();
    const raf = requestAnimationFrame(resize);
    window.addEventListener('resize', resize);
    const ro = new ResizeObserver(() => resize());
    ro.observe(map.getContainer());
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      ro.disconnect();
    };
  }, [map]);
  return null;
}


function SetViewOnChange({ center, zoom, enabled }: { center?: LatLng; zoom?: number; enabled?: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (!enabled || !center) return;
    map.setView([center.lat, center.lng], zoom ?? map.getZoom());
  }, [enabled, center?.lat, center?.lng, zoom, map]);
  return null;
}

export default function MapCanvas({ center, zoom = 13, waypoints = [], routeGeometry = [], onMapClick, forceCenter = false, currentLocation }: MapCanvasProps) {
  useFixDefaultMarkerIcon();
  return (
    <MapContainer center={[center?.lat ?? defaultCenter.lat, center?.lng ?? defaultCenter.lng]} zoom={zoom} style={{ height: '100%', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {routeGeometry.length > 0 && (
        <Polyline positions={routeGeometry.map((p) => [p.lat, p.lng]) as [number, number][]} pathOptions={{ color: '#1976d2' }} />
      )}
      {waypoints.map((wp, idx) => (
        <Marker key={`${wp.lat},${wp.lng}-${idx}`} position={[wp.lat, wp.lng]} />
      ))}
      {currentLocation && (
        <CircleMarker
          center={[currentLocation.lat, currentLocation.lng]}
          radius={8}
          pathOptions={{ color: '#1976d2', fillColor: '#1976d2', fillOpacity: 0.8 }}
        />
      )}
      <ClickHandler onMapClick={onMapClick} />
      <InvalidateSizeOnResize />
      <SetViewOnChange center={center} zoom={zoom} enabled={forceCenter} />
    </MapContainer>
  );
}


