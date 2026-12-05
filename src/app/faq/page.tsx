import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ — ordering, delivery, returns and lantern safety",
  description: "Answers about buying Joyora products on Meesho: cash on delivery, delivery times, returns, bulk orders and using sky lanterns safely.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
      <h1 className="mt-4 text-5xl">Frequently asked questions</h1>
      <div className="mt-10 space-y-10">
        {faqs.map((f) => (
          <section key={f.q}>
            <h2 className="text-2xl">{f.q}</h2>
            <p className="mt-2 text-lg text-night/80">{f.a}</p>
          </section>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </div>
  );
}
