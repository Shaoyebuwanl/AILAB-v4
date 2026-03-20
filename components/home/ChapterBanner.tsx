type Chapter = {
  stageLabel: string;
  title: string;
};

type ChapterBannerProps = {
  chapter: Chapter;
};

export default function ChapterBanner({ chapter }: ChapterBannerProps) {
  return (
    <div className="app-card app-hero-surface rounded-[28px] bg-[linear-gradient(135deg,#7c3aed_0%,#c026d3_48%,#fb7185_100%)] px-5 py-5 shadow-[0_24px_46px_rgba(192,38,211,0.32)]">
      <p className="relative inline-flex rounded-full bg-white/16 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-white/92">
        {chapter.stageLabel}
      </p>
      <h2 className="relative mt-2 text-[32px] font-extrabold leading-[1.02] tracking-[-0.02em]">
        {chapter.title}
      </h2>
    </div>
  );
}
