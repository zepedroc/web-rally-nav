export type LatLng = {
  lat: number;
  lng: number;
};

export type LatLngTimestamped = LatLng & {
  timestamp: number;
  accuracy?: number;
};

export type Waypoint = {
  id: string;
  position: LatLng;
  label?: string;
};

export type RouteSource = 'builder' | 'recording';

export type RouteRecord = {
  id: string;
  name: string;
  createdAt: number;
  waypoints: LatLng[];
  geometry: LatLng[];
  polyline6: string;
  distanceMeters: number;
  durationSeconds: number;
  source: RouteSource;
};

export type Recording = {
  id: string;
  name: string;
  createdAt: number;
  points: LatLngTimestamped[];
  distanceMeters: number;
  durationSeconds: number;
};


