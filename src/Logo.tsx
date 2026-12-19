/** Picked Studio wordmark: "picked" whose i-dot is the one picked colour, then "studio". */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className={`logo logo--${size}`} role="img" aria-label="Picked Studio">
      <span className="logo__word" aria-hidden="true">
        p<span className="logo__i" />cked
      </span>
      <span className="logo__sub" aria-hidden="true">studio</span>
    </span>
  );
}
