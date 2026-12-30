import { lazy, Suspense, useSyncExternalStore } from "react";
import { inactive, isNewYear, subscribe } from "@/lib/new-year-greeting";
const NewYearStage = lazy(() => import("./NewYearStage"));
export default function NewYearStageSlot({ onVisibility }: { onVisibility: (visible: boolean) => void }) {
  const active = useSyncExternalStore(subscribe, isNewYear, inactive);
  return active ? <Suspense fallback={null}><NewYearStage onVisibility={onVisibility} /></Suspense> : null;
}
