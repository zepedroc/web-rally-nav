import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonToast, IonButtons, IonBackButton } from '@ionic/react';
import { useEffect, useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import MapCanvas from '../components/MapCanvas';
import WaypointControls from '../components/WaypointControls';
import { LatLng, RouteRecord } from '../types/navigation';
import { osrmRoute } from '../services/routingService';
import { saveRoute } from '../services/storageService';
import { getCurrentPosition } from '../services/geolocationService';

export default function RouteBuilder() {
  const history = useHistory();
  const [waypoints, setWaypoints] = useState<LatLng[]>([]);
  const [geometry, setGeometry] = useState<LatLng[]>([]);
  const [distanceMeters, setDistanceMeters] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [toast, setToast] = useState<string>('');
  const [initial, setInitial] = useState<LatLng | undefined>(undefined);

  useEffect(() => {
    getCurrentPosition().then((p) => setInitial({ lat: p.lat, lng: p.lng })).catch(() => {});
  }, []);

  function addWaypoint(p: LatLng) {
    setWaypoints((prev) => [...prev, p]);
  }

  function removeWaypoint(index: number) {
    setWaypoints((prev) => prev.filter((_, i) => i !== index));
  }

  function reorderWaypoint(from: number, to: number) {
    setWaypoints((prev) => {
      const next = prev.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  }

  async function recalculate() {
    try {
      const res = await osrmRoute(waypoints);
      setGeometry(res.geometry);
      setDistanceMeters(res.distanceMeters);
      setDurationSeconds(res.durationSeconds);
    } catch (e) {
      setToast((e as Error).message);
    }
  }

  function clearAll() {
    setWaypoints([]);
    setGeometry([]);
    setDistanceMeters(0);
    setDurationSeconds(0);
  }

  const center = useMemo<LatLng | undefined>(() => waypoints[0] ?? initial, [waypoints, initial]);

  async function handleSave() {
    const name = prompt('Route name?')?.trim();
    if (!name) return;
    const route: RouteRecord = {
      id: crypto.randomUUID(),
      name,
      createdAt: Date.now(),
      waypoints: waypoints,
      geometry: geometry,
      polyline6: '',
      distanceMeters,
      durationSeconds,
      source: 'builder',
    };
    await saveRoute(route);
    setToast('Route saved');
    history.push('/routes');
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/routes" />
          </IonButtons>
          <IonTitle>Route Builder</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ height: '50vh' }}>
          <MapCanvas center={center} forceCenter currentLocation={initial} waypoints={waypoints} routeGeometry={geometry} onMapClick={addWaypoint} />
        </div>
        <WaypointControls waypoints={waypoints} onRemove={removeWaypoint} onReorder={reorderWaypoint} onClear={clearAll} onRecalculate={recalculate} />
        <div style={{ padding: 12 }}>
          <IonButton disabled={geometry.length === 0} onClick={handleSave}>Save</IonButton>
        </div>
        <IonToast isOpen={!!toast} message={toast} duration={2000} onDidDismiss={() => setToast('')} />
      </IonContent>
    </IonPage>
  );
}


