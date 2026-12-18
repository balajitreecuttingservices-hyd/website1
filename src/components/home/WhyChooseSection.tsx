import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Headphones,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WHY_CHOOSE_VALUES } from "@/data/business";

const VALUE_ICONS = [
  ClipboardCheck,
  Clock,
  Wrench,
  ShieldCheck,
  Headphones,
  CheckCircle2,
];

export function WhyChooseSection() {
  return (
    <section className="bg-[#F5F3EC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
              Why Choose Balaji
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#14251B] sm:text-4xl lg:text-[42px]">
              Dependable Tree Cutting Built Around Safety &amp; Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#202522]/80">
              Homeowners, apartment societies, and commercial property managers
              across Hyderabad rely on a clear, safety-conscious process from
              first call to final clean-up.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_VALUES.map((item, idx) => {
            const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
            return (
              <Reveal key={item.title} delayMs={(idx % 3) * 70}>
                <div className="flex h-full flex-col rounded-xl border border-[#14251B]/10 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#315C3B]/35 hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#14251B] text-[#D9A441]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#14251B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#202522]/80">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
