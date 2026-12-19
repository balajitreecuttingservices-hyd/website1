interface PageHeaderBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

/**
 * Shared dark forest-green inner page banner with repeating botanical leaf & floral filigree.
 */
export function PageHeaderBanner({
  eyebrow,
  title,
  description,
}: PageHeaderBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#14251B] py-16 text-white lg:py-24">
      {/* Repeating Botanical Leaf & Floral Filigree + Golden Crest */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full select-none opacity-40"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="balaji-leaf-filigree"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 60C36 42 54 38 64 52C52 66 34 70 24 60Z"
              stroke="#F5F3EC"
              strokeWidth="1"
              fill="none"
              opacity="0.45"
            />
            <path
              d="M64 52C76 34 94 30 104 44C92 58 74 62 64 52Z"
              stroke="#D9A441"
              strokeWidth="1"
              fill="none"
              opacity="0.45"
            />
            <path
              d="M60 18C68 30 68 44 60 52C52 44 52 30 60 18Z"
              stroke="#F5F3EC"
              strokeWidth="1"
              fill="none"
              opacity="0.35"
            />
            <circle
              cx="60"
              cy="92"
              r="3"
              stroke="#D9A441"
              strokeWidth="1"
              fill="none"
              opacity="0.55"
            />
            <path
              d="M60 82C63 85 63 89 60 90C57 89 57 85 60 82ZM70 92C67 95 63 95 62 92C63 89 67 89 70 92ZM60 102C57 99 57 95 60 94C63 95 63 99 60 102ZM50 92C53 89 57 89 58 92C57 95 53 95 50 92Z"
              stroke="#D9A441"
              strokeWidth="0.9"
              fill="none"
              opacity="0.45"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#balaji-leaf-filigree)" />
        <circle
          cx="92%"
          cy="50%"
          r="110"
          stroke="#D9A441"
          strokeWidth="1.2"
          strokeDasharray="6 5"
          fill="none"
          opacity="0.55"
        />
      </svg>

      {/* Subtle left-side scrim for crisp typography contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14251B] via-[#14251B]/80 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A441]">
          {eyebrow}
        </span>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F3EC]/85 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
