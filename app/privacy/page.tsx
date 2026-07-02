import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link className="text-moss" href="/">Back to CollectCue</Link>
      <h1 className="mt-6 text-3xl font-semibold">Privacy Policy</h1>
      <p className="mt-4 text-slate">CollectCue stores invoice workflow data you enter so it can generate reminders, risk labels, exports, and payment follow-up material.</p>
      <h2 className="mt-8 text-xl font-semibold">Data collected</h2>
      <p className="mt-2 text-slate">Invoice number, client name, client email, amount, due date, work description, payment link, reminder tone, generated workflow metadata, payment promise dates and notes, and paid-beta lead details such as work email, business type, invoice volume, and submitted collection pain.</p>
      <h2 className="mt-8 text-xl font-semibold">Payment data</h2>
      <p className="mt-2 text-slate">When Stripe is configured, payment details are handled by Stripe Checkout. CollectCue does not store card numbers.</p>
      <h2 className="mt-8 text-xl font-semibold">Operational note</h2>
      <p className="mt-2 text-slate">This deployment is an MVP. Do not enter sensitive personal data beyond what is needed to manage invoice follow-up.</p>
    </main>
  );
}
