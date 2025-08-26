import { LatLng } from '../types/navigation';
import poly from '@mapbox/polyline';

export type RouteResponse = {
  geometry: LatLng[];
  distanceMeters: number;
  durationSeconds: number;
};

function decodePolyline(encoded: string): LatLng[] {
  const coords: [number, number][] = poly.decode(encoded, 6);
  return coords.map(([lat, lng]) => ({ lat, lng }));
}

export async function osrmRoute(waypoints: LatLng[]): Promise<RouteResponse> {
  if (waypoints.length < 2) {
    return { geometry: [], distanceMeters: 0, durationSeconds: 0 };
  }
  const coords = waypoints.map((p) => `${p.lng},${p.lat}`).join(';');
  const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=polyline6&continue_straight=true`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`OSRM request failed: ${res.status}`);
  }
  const data = await res.json();
  const route = data.routes?.[0];
  if (!route) {
    throw new Error('No route found');
  }
  const geometry = decodePolyline(route.geometry);
  const distanceMeters = route.distance ?? 0;
  const durationSeconds = route.duration ?? 0;
  return { geometry, distanceMeters, durationSeconds };
}


