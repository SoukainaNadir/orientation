import { Component, useSyncExternalStore, type ReactNode } from 'react';

export const useEnLigne = () =>
  useSyncExternalStore(
    (f) => {
      window.addEventListener('online', f);
      window.addEventListener('offline', f);
      return () => {
        window.removeEventListener('online', f);
        window.removeEventListener('offline', f);
      };
    },
    () => navigator.onLine,
  );

/** Le moteur de carte peut échouer à se charger : la liste des écoles reste alors utilisable. */
export class Secours extends Component<{ children: ReactNode; secours: ReactNode }, { panne: boolean }> {
  override state = { panne: false };
  static getDerivedStateFromError = () => ({ panne: true });
  override render() {
    return this.state.panne ? this.props.secours : this.props.children;
  }
}
