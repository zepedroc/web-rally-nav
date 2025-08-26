import { IonButton } from '@ionic/react';

type RecordingControlsProps = {
  isRecording: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
};

export default function RecordingControls({ isRecording, isPaused, onStart, onPause, onResume, onStop }: RecordingControlsProps) {
  return (
    <div style={{ display: 'flex', gap: 8, padding: 12 }}>
      {!isRecording && <IonButton color="success" onClick={onStart}>Start</IonButton>}
      {isRecording && !isPaused && <IonButton color="warning" onClick={onPause}>Pause</IonButton>}
      {isRecording && isPaused && <IonButton color="tertiary" onClick={onResume}>Resume</IonButton>}
      {isRecording && <IonButton color="danger" onClick={onStop}>Stop</IonButton>}
    </div>
  );
}


