export function RollingLoader() {
  return (
    <div className="flex items-center justify-center gap-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-10 w-10 animate-[spin_1.2s_linear_infinite] rounded-full border-4 border-transparent border-t-gold-500 border-r-crimson-500 border-b-violet-500 shadow-[0_0_12px_rgba(201,138,43,0.35)]"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  );
}
