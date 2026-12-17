import { useRenderCount } from "./useRenderCount";

/** Shows how many times the component that renders it has rendered. Watch it climb. */
export function RenderCount() {
  const n = useRenderCount();
  return (
    <span className={n > 20 ? "renders hot" : "renders"} title="Renders so far (doubled in dev by StrictMode)">
      ⟳ {n}
    </span>
  );
}
