import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Home } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const RESIDENTIAL_POINTS = [
  "Independent houses, villas, and private gardens",
  "Overhanging branches near roofs, balconies, and compound walls",
  "Coconut palm crown trimming & tight-space tree cutting",
  "Residential apartment associations and gated communities",
];

const COMMERCIAL_POINTS = [
  "Commercial buildings, office complexes, and IT parks",
  "Construction companies and pre-development plot clearing",
  "Industrial compounds, warehouses, and institutional campuses",
  "Large tree removal, stump clearing, and site replantation",
];

export function SolutionsSection() {
  return (
    <section className="bg-[#14251B] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A441]">
              Tailored Property Pathways
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[42px]">
              Residential &amp; Commercial Tree Solutions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F5F3EC]/80">
              Whether protecting a family home or preparing an active commercial
              compound in Hyderabad, our workflow adapts to your property&apos;s
              access and safety needs.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Residential Pathway */}
          <Reveal delayMs={60}>
            <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1D3527] transition-all duration-300 hover:border-[#D9A441]/50">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/editorial/residential-trimming.jpg"
                  alt="Residential tree trimming and cutting at a Hyderabad villa courtyard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D3527] via-[#1D3527]/20 to-transparent" />
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-[#14251B]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A441] backdrop-blur-sm">
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Residential</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-8 sm:p-10">
                <h3 className="font-serif text-3xl font-semibold text-white">
                  Residential Tree Services
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F3EC]/85 sm:text-base">
                  For homes, gardens, private properties, and residential
                  communities across Hyderabad. We protect roofs, boundary walls,
                  and neighbouring structures with careful rope rigging and
                  clean debris removal.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 text-sm text-[#F5F3EC]/90">
                  {RESIDENTIAL_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A441]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <Link
                    href="/services?audience=residential"
                    className="inline-flex items-center gap-2.5 rounded-md bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#14251B] transition-colors hover:bg-[#C49132]"
                  >
                    <span>Explore Residential Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Commercial Pathway */}
          <Reveal delayMs={140}>
            <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1D3527] transition-all duration-300 hover:border-[#D9A441]/50">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/editorial/commercial-clearing.jpg"
                  alt="Commercial tree removal and site clearing at a Hyderabad apartment and office property"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D3527] via-[#1D3527]/20 to-transparent" />
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-[#14251B]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A441] backdrop-blur-sm">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Commercial</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-8 sm:p-10">
                <h3 className="font-serif text-3xl font-semibold text-white">
                  Commercial Tree Services
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F3EC]/85 sm:text-base">
                  For commercial properties, industrial premises, apartment
                  communities, construction firms, and property managers needing
                  dependable large tree removal, land clearing, and ongoing site
                  support.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 text-sm text-[#F5F3EC]/90">
                  {COMMERCIAL_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A441]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <Link
                    href="/services?audience=commercial"
                    className="inline-flex items-center gap-2.5 rounded-md border border-[#D9A441] bg-transparent px-6 py-3.5 text-sm font-bold text-[#D9A441] transition-colors hover:bg-[#D9A441] hover:text-[#14251B]"
                  >
                    <span>Explore Commercial Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
