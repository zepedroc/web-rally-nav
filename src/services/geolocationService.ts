import { LatLngTimestamped } from '../types/navigation';

type PositionListener = (position: LatLngTimestamped) => void;

let watchId: number | null = null;

export function startPositionWatch(listener: PositionListener, options?: PositionOptions): void {
  if (!('geolocation' in navigator)) {
    throw new Error('Geolocation not supported');
  }
  if (watchId !== null) {
    stopPositionWatch();
  }
  watchId = navigator.geolocation.watchPosition(
    (pos) => {
      const coords = pos.coords;
      listener({
        lat: coords.latitude,
        lng: coords.longitude,
        accuracy: coords.accuracy ?? undefined,
        timestamp: pos.timestamp,
      });
    },
    () => {
      // Swallow errors and leave it to UI to show message from outside
    },
    options ?? { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
  );
}

export function stopPositionWatch(): void {
  if (watchId !== null && 'geolocation' in navigator) {
    navigator.geolocation.clearWatch(watchId);
  }
  watchId = null;
}

export function getCurrentPosition(options?: PositionOptions): Promise<LatLngTimestamped> {
  if (!('geolocation' in navigator)) {
    return Promise.reject(new Error('Geolocation not supported'));
  }
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = pos.coords;
        resolve({
          lat: coords.latitude,
          lng: coords.longitude,
          accuracy: coords.accuracy ?? undefined,
          timestamp: pos.timestamp,
        });
      },
      (err) => reject(new Error(err.message)),
      options ?? { enableHighAccuracy: true, maximumAge: 10000, timeout: 10000 }
    );
  });
}


