export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <div className="h-6 w-36 animate-pulse rounded-full bg-subtle" />
        <div className="h-12 w-full max-w-xl animate-pulse rounded-2xl bg-subtle" />
        <div className="h-5 w-full max-w-2xl animate-pulse rounded-xl bg-subtle/70" />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 animate-pulse rounded-3xl border border-line bg-surface" />
        ))}
      </div>
    </div>
  );
}
