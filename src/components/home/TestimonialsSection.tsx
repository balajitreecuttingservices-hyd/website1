import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export interface TestimonialItem {
  name: string;
  timeframe: string;
  rating: number;
  highlight?: string;
  quote: string;
}

export const GOOGLE_REVIEW_SUMMARY = {
  rating: "4.9",
  totalReviews: 85,
  source: "Google Reviews",
};

/**
 * Genuine customer reviews transcribed from Balaji Tree Cutting Services' Google Business Profile.
 */
export const GENUINE_TESTIMONIALS: TestimonialItem[] = [
  {
    name: "aamerkhan mohammed",
    timeframe: "6 months ago",
    rating: 5,
    highlight: "Safe Around Live Wires",
    quote:
      "Best tree cutting service completed the task without any delay even though there were current wires they ensured no wire is cut",
  },
  {
    name: "Nagendra S.R.",
    timeframe: "2 years ago",
    rating: 5,
    highlight: "Bolaram, Hyderabad",
    quote:
      "Thoroughly satisfied by their tree cutting service rendered today @ Bolaram house. They are the ones to approach me first in my google search. Their fee is far less compared to others & unmatched service. Good Job. ATB",
  },
  {
    name: "Abdul Mujeeb Mohammed",
    timeframe: "a year ago",
    rating: 5,
    highlight: "Coconut Tree Cutting",
    quote:
      "Excellent Service by Nandu and his team... it was a seamless experience of cutting coconut trees ... Good Work",
  },
  {
    name: "Kilari Nagaprabhakara Rao",
    timeframe: "a year ago",
    rating: 5,
    highlight: "50 ft Tree Pruning",
    quote:
      "They are professional tree cutters. They pruned my 50 feet height badam tree without out damaging any thing around. They are good workers.",
  },
  {
    name: "Shahruk Faizunissa",
    timeframe: "2 years ago",
    rating: 5,
    highlight: "Prompt Disposal",
    quote:
      "Very prompt and professional .Did the work of tree cutting and disposing it very efficiently 5/5 Mr Nandu was very cooperative and his team coordinated very well with him.",
  },
  {
    name: "Satya Giri",
    timeframe: "2 years ago",
    rating: 5,
    highlight: "Clean Finishing",
    quote: "Overall good work with clean finishing at a reasonable price",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-[#D9A441] text-[#D9A441]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
                Verified Google Reviews
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#14251B] sm:text-4xl lg:text-[42px]">
                Trusted by Homeowners &amp; Properties Across Hyderabad
              </h2>
            </div>

            {/* Google Rating Summary Badge */}
            <div className="inline-flex items-center gap-4 self-start rounded-xl border border-[#14251B]/12 bg-[#F5F3EC] px-5 py-3.5 shadow-xs md:self-auto">
              <span className="font-serif text-4xl font-bold leading-none text-[#14251B]">
                {GOOGLE_REVIEW_SUMMARY.rating}
              </span>
              <div>
                <StarRow count={5} />
                <p className="mt-1 text-xs font-semibold text-[#202522]/80">
                  {GOOGLE_REVIEW_SUMMARY.totalReviews} {GOOGLE_REVIEW_SUMMARY.source}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GENUINE_TESTIMONIALS.map((item, idx) => (
            <Reveal key={`${item.name}-${idx}`} delayMs={(idx % 3) * 70}>
              <blockquote className="flex h-full flex-col rounded-xl border border-[#14251B]/10 bg-[#F5F3EC]/75 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#315C3B]/35 hover:bg-[#F5F3EC] hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <StarRow count={item.rating} />
                  <Quote
                    className="h-6 w-6 shrink-0 text-[#D9A441]/70"
                    aria-hidden="true"
                  />
                </div>

                {item.highlight && (
                  <span className="mt-4 inline-block self-start rounded-full bg-[#14251B]/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#315C3B]">
                    {item.highlight}
                  </span>
                )}

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#202522]/90 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <footer className="mt-6 flex items-center justify-between border-t border-[#14251B]/10 pt-4">
                  <p className="font-serif text-lg font-semibold text-[#14251B]">
                    {item.name}
                  </p>
                  <span className="text-xs font-medium text-[#202522]/60">
                    {item.timeframe}
                  </span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
