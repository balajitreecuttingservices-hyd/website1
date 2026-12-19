import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const INTRO_HIGHLIGHTS = [
  "Safe sectional dismantling near homes, balconies, and compound walls",
  "Dedicated support for homeowners, apartment associations, and commercial sites",
  "Complete end-to-end care from cutting and stump removal to tree replantation",
];

export function IntroSection() {
  return (
    <section className="bg-[#F5F3EC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Genuine Field Photograph Collage */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
                <div className="col-span-7 overflow-hidden rounded-xl shadow-md">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src="/images/projects/apartment-canopy-rigging.jpg"
                      alt="Trained tree climber performing canopy rigging next to a Hyderabad apartment building"
                      fill
                      sizes="(max-width: 1024px) 60vw, 30vw"
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
                <div className="col-span-5 flex flex-col justify-between gap-3 pt-4 sm:gap-4 sm:pt-8">
                  <div className="overflow-hidden rounded-xl shadow-md">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src="/images/projects/crew-branch-clearing.jpg"
                        alt="Balaji Tree Cutting Services team clearing cut tree branches on site"
                        fill
                        sizes="(max-width: 1024px) 40vw, 20vw"
                        className="object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#14251B] p-3 text-[#F5F3EC] shadow-md sm:p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D9A441] sm:text-xs sm:tracking-[0.16em]">
                      Hyderabad Region
                    </p>
                    <p className="mt-1 font-serif text-sm font-semibold leading-snug text-white sm:mt-1.5 sm:text-lg">
                      Care for Trees... Care for Tomorrow...
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial Content */}
          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
                About Balaji Tree Cutting Services
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#14251B] sm:text-4xl lg:text-[42px]">
                Your Trusted Partner for Professional Tree Cutting
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-[#D9A441]" />

              <p className="mt-6 text-base leading-relaxed text-[#202522]/85 sm:text-lg">
                Managing tall, overgrown, or hazardous trees in Hyderabad&apos;s
                busy residential neighbourhoods and commercial properties requires
                careful planning, the right rigging gear, and steady hands.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#202522]/80">
                At Balaji Tree Cutting Services, we focus on practical,
                safety-conscious execution—assessing each tree&apos;s position
                before cutting, protecting adjacent buildings and property
                boundaries, and clearing branches cleanly after work is complete.
              </p>

              <ul className="mt-7 space-y-3">
                {INTRO_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#315C3B]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#202522] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#14251B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#315C3B]"
                >
                  <span>About Our Approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-md border border-[#14251B]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#14251B] transition-colors hover:border-[#14251B]"
                >
                  <span>Discuss Your Requirement</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
