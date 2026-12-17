import { useRef } from "react";

/** Teaching helper: how many times has this component rendered? (Refs don't trigger renders.) */
export function useRenderCount() {
  const count = useRef(0);
  count.current++;
  return count.current;
}
