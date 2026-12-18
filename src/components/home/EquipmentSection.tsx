import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const EQUIPMENT_HIGHLIGHTS = [
  {
    title: "Chainsaws & Ground Cutting Gear",
    detail:
      "Used on site for clean trunk sectioning, limb dismantling, and efficient branch processing.",
  },
  {
    title: "Climbing Ropes, Rigging & Ladders",
    detail:
      "Controlled rope-lowering keeps heavy branches and palm sections clear of roofs, gates, and nearby walls.",
  },
  {
    title: "Utility Transport & Lifting Support",
    detail:
      "Site transport vehicles and crane-assisted lifting support deployed for tall palms and heavy trunks.",
  },
];

export function EquipmentSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
                Equipment &amp; Field Operations
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#14251B] sm:text-4xl lg:text-[42px]">
                Equipped for Tall Palms, Tight Plots &amp; Heavy Removals
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-[#D9A441]" />

              <p className="mt-6 text-base leading-relaxed text-[#202522]/80">
                Every tree presents different height, canopy spread, and site
                access conditions. Our crew selects suitable cutting tools,
                climbing ropes, and lifting support matched to the property.
              </p>

              <div className="mt-8 space-y-5">
                {EQUIPMENT_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="border-l-2 border-[#D9A441] pl-4"
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#14251B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#202522]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Link
                  href="/our-work"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#315C3B] transition-colors hover:text-[#14251B]"
                >
                  <span>See Our Field Operations Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Editorial Genuine Field Photos Grid */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7 overflow-hidden rounded-xl shadow-md">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src="/images/projects/crane-palm-lifting.jpg"
                      alt="Crane-assisted lifting of a tall palm tree next to a building in Hyderabad"
                      fill
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14251B]/90 via-[#14251B]/40 to-transparent p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#D9A441]">
                        Heavy Lifting Support
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        Controlled crane-assisted palm removal near structures
                      </p>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col gap-4">
                  <div className="overflow-hidden rounded-xl shadow-md">
                    <div className="relative aspect-[4/4.3]">
                      <Image
                        src="/images/projects/chainsaw-truck-site.jpg"
                        alt="Chainsaw operator cutting felled palm trunk beside Hyderabad Telangana utility vehicle"
                        fill
                        sizes="(max-width: 1024px) 100vw, 24vw"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14251B]/90 via-[#14251B]/35 to-transparent p-4">
                        <p className="text-xs font-semibold text-white">
                          Chainsaw Sectioning &amp; Field Transport
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-xl shadow-md">
                    <div className="relative aspect-[4/4.3]">
                      <Image
                        src="/images/projects/ladder-palm-cutting.jpg"
                        alt="Operator using chainsaw and rigging rope on a ladder beside a Hyderabad home"
                        fill
                        sizes="(max-width: 1024px) 100vw, 24vw"
                        className="object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14251B]/90 via-[#14251B]/35 to-transparent p-4">
                        <p className="text-xs font-semibold text-white">
                          Tight-Access Ladder &amp; Rigging Work
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
