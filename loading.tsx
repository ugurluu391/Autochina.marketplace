export default function Loading() {
  return (
    <div className="relative z-10 min-h-screen grid place-items-center">
      <div className="w-10 h-10 rounded-full border-2 border-[var(--border)] border-t-[var(--accent)] animate-spin" />
    </div>
  );
}
