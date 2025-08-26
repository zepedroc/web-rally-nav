import localforage from 'localforage';
import { RouteRecord, Recording } from '../types/navigation';

const routesStore = localforage.createInstance({ name: 'webRallyNav', storeName: 'routes' });
const recordingsStore = localforage.createInstance({ name: 'webRallyNav', storeName: 'recordings' });

export async function saveRoute(route: RouteRecord): Promise<void> {
  await routesStore.setItem(route.id, route);
}

export async function listRoutes(): Promise<RouteRecord[]> {
  const results: RouteRecord[] = [];
  await routesStore.iterate<RouteRecord, void>((value) => {
    results.push(value);
  });
  results.sort((a, b) => b.createdAt - a.createdAt);
  return results;
}

export function getRoute(id: string): Promise<RouteRecord | null> {
  return routesStore.getItem<RouteRecord>(id);
}

export async function deleteRoute(id: string): Promise<void> {
  await routesStore.removeItem(id);
}

export async function saveRecording(recording: Recording): Promise<void> {
  await recordingsStore.setItem(recording.id, recording);
}

export async function listRecordings(): Promise<Recording[]> {
  const results: Recording[] = [];
  await recordingsStore.iterate<Recording, void>((value) => {
    results.push(value);
  });
  results.sort((a, b) => b.createdAt - a.createdAt);
  return results;
}

export function getRecording(id: string): Promise<Recording | null> {
  return recordingsStore.getItem<Recording>(id);
}

export async function deleteRecording(id: string): Promise<void> {
  await recordingsStore.removeItem(id);
}


