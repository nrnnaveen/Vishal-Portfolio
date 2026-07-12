export default function BlueprintBackground({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-blueprint bg-grid opacity-70 ${className}`}
      style={{
        maskImage: "radial-gradient(ellipse at 50% 0%, black 40%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse at 50% 0%, black 40%, transparent 75%)",
      }}
    />
  );
}
