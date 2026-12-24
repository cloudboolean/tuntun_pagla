import { useSyncExternalStore } from "react";
import { useSearchParams } from "react-router-dom";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

// Each static document represents the unfiltered route. React uses the server
// snapshot during hydration, then the live value on this and later navigations.
export function useHydrated() {
  return useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
}

export function useHydratedSearchParams(): ReturnType<typeof useSearchParams> {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  return [hydrated ? params : new URLSearchParams(), setParams];
}
