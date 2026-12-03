/** Skeleton shown while the 3D canvas loads, and kept if WebGL isn't available. */
export default function ScenePlaceholder() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink" aria-hidden="true">
      <div className="scene-placeholder absolute inset-0" />
      {/* Ticket-shaped skeletons where the 3D tickets will appear */}
      <div className="absolute right-[8%] top-[22%] hidden w-[34%] max-w-md flex-col gap-6 lg:flex">
        <div className="skeleton h-28 w-4/5 -rotate-6 rounded-2xl opacity-70" />
        <div className="skeleton ml-auto h-28 w-4/5 rotate-3 rounded-2xl opacity-60" />
        <div className="skeleton h-28 w-3/4 -rotate-2 rounded-2xl opacity-50" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
