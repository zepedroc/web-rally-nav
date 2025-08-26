import { IonButton, IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { useEffect, useState } from 'react';
import { RouteRecord } from '../types/navigation';
import { listRoutes, deleteRoute } from '../services/storageService';
import { useHistory } from 'react-router-dom';

export default function RoutesList() {
  const history = useHistory();
  const [routes, setRoutes] = useState<RouteRecord[]>([]);

  useEffect(() => {
    listRoutes().then(setRoutes);
  }, []);

  async function handleDelete(id: string) {
    await deleteRoute(id);
    setRoutes(await listRoutes());
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Routes</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ padding: 12, display: 'flex', gap: 8 }}>
          <IonButton data-cy="create-route" onClick={() => history.push('/routes/builder')}>Create Route</IonButton>
          <IonButton data-cy="record-route" onClick={() => history.push('/routes/recorder')}>Record Route</IonButton>
        </div>
        <IonList>
          {routes.map((r) => (
            <IonItem key={r.id}>
              <IonLabel>
                <h2>{r.name}</h2>
                <p>{(r.distanceMeters / 1000).toFixed(1)} km · {(r.durationSeconds / 60).toFixed(0)} min · {r.source}</p>
              </IonLabel>
              <IonButton onClick={() => history.push(`/routes/view/${r.id}`)}>View</IonButton>
              <IonButton color="danger" onClick={() => handleDelete(r.id)}>Delete</IonButton>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}


