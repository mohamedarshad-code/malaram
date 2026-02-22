'use client';

export default function Watermark() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden select-none opacity-[0.03]">
      <div className="absolute inset-0 flex flex-wrap gap-x-32 gap-y-32 items-center justify-center -rotate-[35deg] scale-125">
        {Array.from({ length: 100 }).map((_, i) => (
          <span key={i} className="text-4xl md:text-6xl font-bold whitespace-nowrap">
            MALARAM CATERERS - PREVIEW ONLY
          </span>
        ))}
      </div>
    </div>
  );
}
