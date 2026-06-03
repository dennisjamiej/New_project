interface MarqueeProps {
  items: string[];
  bg?: string;
  textColor?: string;
  speed?: number;
  reverse?: boolean;
}

export default function Marquee({
  items,
  bg = "#2563EB",
  textColor = "#FFF5E4",
  speed = 25,
  reverse = false,
}: MarqueeProps) {
  return (
    <div
      className="overflow-hidden py-4 border-y-2 border-[#0A0A0A]"
      style={{ backgroundColor: bg }}
    >
      <div
        className="flex whitespace-nowrap gap-0"
        style={{
          width: "max-content",
          animation: `marquee ${speed}s linear infinite ${reverse ? "reverse" : ""}`,
        }}
      >
        {Array.from({ length: 6 }).map((_, i) =>
          items.map((item, j) => (
            <span
              key={`${i}-${j}`}
              className="font-display font-bold text-lg uppercase tracking-widest px-6"
              style={{ color: textColor }}
            >
              {item} <span className="opacity-50">✦</span>&nbsp;
            </span>
          ))
        )}
      </div>
    </div>
  );
}
