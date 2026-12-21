import { useSyncExternalStore } from "react";

// Hydration is a one-time transition, so there are no events to subscribe to.
const subscribe = () => () => {};

export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
