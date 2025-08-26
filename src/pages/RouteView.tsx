import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButtons, IonBackButton } from '@ionic/react';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import MapCanvas from '../components/MapCanvas';
import { LatLng, RouteRecord } from '../types/navigation';
import { getRoute } from '../services/storageService';

type Params = { id: string };

export default function RouteView() {
  const { id } = useParams<Params>();
  const [route, setRoute] = useState<RouteRecord | null>(null);

  useEffect(() => {
    getRoute(id).then(setRoute);
  }, [id]);

  const center = useMemo<LatLng | undefined>(() => {
    const g = route?.geometry;
    if (!g || g.length === 0) return undefined;
    const mid = g[Math.floor(g.length / 2)];
    return mid;
  }, [route]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/routes" />
          </IonButtons>
          <IonTitle>{route?.name ?? 'Route'}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ height: '70vh' }}>
          <MapCanvas center={center} zoom={14} forceCenter routeGeometry={route?.geometry ?? []} />
        </div>
      </IonContent>
    </IonPage>
  );
}


