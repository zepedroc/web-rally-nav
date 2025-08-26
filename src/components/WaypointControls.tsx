import { IonButton, IonItem, IonLabel, IonList } from '@ionic/react';
import { LatLng } from '../types/navigation';

type WaypointControlsProps = {
  waypoints: LatLng[];
  onRemove: (index: number) => void;
  onReorder: (from: number, to: number) => void;
  onClear: () => void;
  onRecalculate: () => void;
};

export default function WaypointControls({ waypoints, onRemove, onReorder, onClear, onRecalculate }: WaypointControlsProps) {
  return (
    <div style={{ padding: 12 }}>
      <IonList>
        {waypoints.map((wp, idx) => (
          <IonItem key={`${wp.lat},${wp.lng}-${idx}`}>
            <IonLabel>{idx + 1}. {wp.lat.toFixed(5)}, {wp.lng.toFixed(5)}</IonLabel>
            <IonButton color="medium" onClick={() => onRemove(idx)}>Remove</IonButton>
            {idx > 0 && <IonButton color="tertiary" onClick={() => onReorder(idx, idx - 1)}>Up</IonButton>}
            {idx < waypoints.length - 1 && <IonButton color="tertiary" onClick={() => onReorder(idx, idx + 1)}>Down</IonButton>}
          </IonItem>
        ))}
      </IonList>
      <div style={{ display: 'flex', gap: 8, paddingTop: 8 }}>
        <IonButton color="danger" onClick={onClear} disabled={waypoints.length === 0}>Clear</IonButton>
        <IonButton onClick={onRecalculate} disabled={waypoints.length < 2}>Recalculate</IonButton>
      </div>
    </div>
  );
}


