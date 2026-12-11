export default function ScanlineOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] hidden select-none md:block motion-reduce:hidden"
      style={{ transform: "translateZ(0)" }}
    >
      {/* Líneas de escaneo CRT ultra-sutiles: nunca reducen el contraste del texto */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0, 0, 0, 0.22) 2px, rgba(0, 0, 0, 0.22) 4px)",
        }}
      />

      {/* Micro-textura estática de fósforo (3x3 px) */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* Viñeta periférica ultra-sutil */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, transparent 72%, rgba(0, 0, 0, 0.5) 100%)",
        }}
      />
    </div>
  );
}
