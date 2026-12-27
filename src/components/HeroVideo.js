export default function HeroVideo() {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#f2eee9] shadow-[0_12px_32px_-16px_rgba(49,25,92,0.22)] ring-1 ring-black/[0.06] dark:ring-white/10">
      <img
        src="/apparely/hero-convo.webp"
        alt="security research? ai + algorithms? yes. read it — a:"
        width="760"
        height="428"
        fetchPriority="high"
        className="h-full w-full object-cover select-none"
      />
    </div>
  );
}
