import { Reveal } from "@/components/Reveal";

function RootsIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-14 text-[#14251B]"
      aria-hidden="true"
    >
      {/* Trunk */}
      <path
        d="M27 8C27.5 14 27.5 21 26 26C23 32 16 36 9 39M37 8C36.5 14 36.5 21 38 26C41 32 48 36 55 39"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M27 8H37L36 25C36 25 32 27 28 25L27 8Z"
        fill="currentColor"
      />
      {/* Spreading organic roots */}
      <path
        d="M29 25C26 32 20 39 12 45M31 26C29 34 25 42 20 48M33 26C35 34 39 42 44 48M35 25C38 32 44 39 52 45"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M20 34C17 38 15 41 11 43M44 34C47 38 49 41 53 43M27 38C26 42 25 46 25 50M37 38C38 42 39 46 39 50"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ShieldTreeIcon() {
  return (
    <svg
      viewBox="0 0 56 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-12 text-[#14251B]"
      aria-hidden="true"
    >
      {/* Outer shield */}
      <path
        d="M28 5L48 12V31C48 44.5 39.2 54.5 28 59C16.8 54.5 8 44.5 8 31V12L28 5Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Inner tree silhouette */}
      <path
        d="M28 15L19 26H24L17 35H23L16 44H26V51H30V44H40L33 35H39L32 26H37L28 15Z"
        fill="currentColor"
      />
    </svg>
  );
}

function HandLeafIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-14 text-[#14251B]"
      aria-hidden="true"
    >
      {/* Leaf above hand */}
      <path
        d="M21 15C28 8 40 9 46 19C38 24 27 23 21 15Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M17 19C22 14 31 14 44 19"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Cradling hand */}
      <path
        d="M12 34H25C27.5 34 29.5 35.2 31.5 37L37 37C39 37 40.5 38.5 40.5 40.2C40.5 41.8 39.2 43 37.5 43H31L46 40.2C48 39.8 50 40.8 50.5 42.5C51 44.2 49.8 46 47.8 46.6L32.5 50.5C29.5 51.2 26.2 51 23.4 49.8L12 45V34Z"
        fill="currentColor"
      />
    </svg>
  );
}

const BRAND_PILLARS = [
  {
    title: "COMPREHENSIVE CARE",
    subtitle: "Cutting, removal, pruning, stump clearing & replantation",
    Icon: RootsIcon,
  },
  {
    title: "EXPERT GUIDANCE",
    subtitle: "Careful on-site assessment for Hyderabad homes & properties",
    Icon: ShieldTreeIcon,
  },
  {
    title: "PERSONAL SERVICE",
    subtitle: "Direct phone & WhatsApp coordination with our local team",
    Icon: HandLeafIcon,
  },
];

export function BrandPillarsStrip() {
  return (
    <section
      aria-label="Balaji Tree Cutting Service Values"
      className="border-b border-[#14251B]/10 bg-[#F5F3EC] py-12 lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {BRAND_PILLARS.map(({ title, subtitle, Icon }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-14 items-center justify-center">
                  <Icon />
                </div>
                <h2 className="mt-4 font-sans text-sm font-bold tracking-[0.18em] text-[#14251B] sm:text-[15px]">
                  {title}
                </h2>
                <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#202522]/75">
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
