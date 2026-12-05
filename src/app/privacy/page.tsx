import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How the Joyora website handles your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Privacy", href: "/privacy" }]} />
      <h1 className="mt-4 text-5xl">Privacy policy</h1>
      <div className="prose-joy mt-8 text-night/85">
        <p>Last updated: 5 December 2026</p>
        <p>
          This website is a catalogue of {site.name} products. It has no accounts, no checkout and no forms, so we
          don&apos;t collect your name, address or payment details here.
        </p>
        <h2>Orders on Meesho</h2>
        <p>
          When you click a buy button you go to Meesho. Anything you share there — address, phone number, payment — is
          handled by Meesho under its own privacy policy. As the seller, we receive only the order details Meesho shares
          with us to pack and ship your order.
        </p>
        <h2>Hosting and basic logs</h2>
        <p>
          The site is hosted on Vercel, which may keep standard technical logs (such as IP address and browser type) to
          run and protect the service. We don&apos;t use advertising trackers.
        </p>
        <h2>Messages you send us</h2>
        <p>
          If you contact us by WhatsApp, email or Instagram, we use what you send only to reply to you, and we
          don&apos;t sell or share it.
        </p>
        <h2>Contact</h2>
        <p>Questions about this policy can be sent through the contact options on our Contact page.</p>
      </div>
    </div>
  );
}
