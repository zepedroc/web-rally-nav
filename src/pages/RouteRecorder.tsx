import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonToast, IonButtons, IonBackButton } from '@ionic/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useHistory } from 'react-router-dom';
import MapCanvas from '../components/MapCanvas';
import RecordingControls from '../components/RecordingControls';
import { LatLng, LatLngTimestamped, Recording, RouteRecord } from '../types/navigation';
import { startPositionWatch, stopPositionWatch, getCurrentPosition } from '../services/geolocationService';
import { saveRecording, saveRoute } from '../services/storageService';

export default function RouteRecorder() {
  const history = useHistory();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [points, setPoints] = useState<LatLngTimestamped[]>([]);
  const [toast, setToast] = useState('');
  const startTimeRef = useRef<number | null>(null);
  const [initial, setInitial] = useState<LatLng | undefined>(undefined);

  useEffect(() => {
    getCurrentPosition()
      .then((p) => setInitial({ lat: p.lat, lng: p.lng }))
      .catch(() => {/* ignore */});
    return () => {
      stopPositionWatch();
    };
  }, []);

  function handleStart() {
    setIsRecording(true);
    setIsPaused(false);
    setPoints([]);
    startTimeRef.current = Date.now();
    try {
      startPositionWatch((p) => {
        setPoints((prev) => [...prev, p]);
      });
    } catch (e) {
      setToast((e as Error).message);
    }
  }

  function handlePause() {
    setIsPaused(true);
    stopPositionWatch();
  }

  function handleResume() {
    setIsPaused(false);
    try {
      startPositionWatch((p) => {
        setPoints((prev) => [...prev, p]);
      });
    } catch (e) {
      setToast((e as Error).message);
    }
  }

  async function handleStop() {
    stopPositionWatch();
    setIsRecording(false);
    setIsPaused(false);
    const name = prompt('Recording name?')?.trim();
    if (!name) return;
    const durationSeconds = startTimeRef.current ? Math.round((Date.now() - startTimeRef.current) / 1000) : 0;
    const distanceMeters = computeDistance(points);
    const rec: Recording = {
      id: crypto.randomUUID(),
      name,
      createdAt: Date.now(),
      points,
      distanceMeters,
      durationSeconds,
    };
    await saveRecording(rec);
    // Also save as a route for reuse
    const geometry = points.map((p) => ({ lat: p.lat, lng: p.lng }));
    const route: RouteRecord = {
      id: crypto.randomUUID(),
      name: `${name} (recorded)`,
      createdAt: Date.now(),
      waypoints: geometry.length > 0 ? [geometry[0], geometry[geometry.length - 1]] : [],
      geometry,
      polyline6: '',
      distanceMeters,
      durationSeconds,
      source: 'recording',
    };
    await saveRoute(route);
    setToast('Recording saved');
    history.push('/routes');
  }

  const center = useMemo<LatLng | undefined>(() => {
    if (points.length > 0) return { lat: points[points.length - 1].lat, lng: points[points.length - 1].lng };
    return initial;
  }, [points, initial]);

  const geometry: LatLng[] = useMemo(() => points.map((p) => ({ lat: p.lat, lng: p.lng })), [points]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/routes" />
          </IonButtons>
          <IonTitle>Route Recorder</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ height: '50vh' }}>
          <MapCanvas center={center} zoom={15} forceCenter currentLocation={center} routeGeometry={geometry} />
        </div>
        <RecordingControls
          isRecording={isRecording}
          isPaused={isPaused}
          onStart={handleStart}
          onPause={handlePause}
          onResume={handleResume}
          onStop={handleStop}
        />
        <IonToast isOpen={!!toast} message={toast} duration={2000} onDidDismiss={() => setToast('')} />
      </IonContent>
    </IonPage>
  );
}

function computeDistance(points: LatLngTimestamped[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += haversine(points[i - 1], points[i]);
  }
  return total;
}

function haversine(a: LatLng, b: LatLng): number {
  const R = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return R * c;
}

function toRad(deg: number): number { return (deg * Math.PI) / 180; }


