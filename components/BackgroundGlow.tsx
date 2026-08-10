export function BackgroundGlow() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(15,22,38,0.05) 1.4px, transparent 1.4px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute left-1/2 top-[-220px] h-[900px] w-[900px] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(243,66,19,0.10) 0%, rgba(243,66,19,0) 65%)",
          }}
        />
        <div
          className="absolute right-[-200px] top-[600px] h-[600px] w-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(107,95,214,0.08) 0%, rgba(107,95,214,0) 65%)",
          }}
        />
      </div>
    </>
  );
}
