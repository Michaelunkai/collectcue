import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link className="text-moss" href="/">Back to CollectCue</Link>
      <h1 className="mt-6 text-3xl font-semibold">Terms of Use</h1>
      <p className="mt-4 text-slate">CollectCue helps draft invoice reminders and collection workflows. It is not legal, accounting, or debt-collection advice.</p>
      <h2 className="mt-8 text-xl font-semibold">User responsibility</h2>
      <p className="mt-2 text-slate">You are responsible for confirming invoice accuracy, payment terms, customer relationships, and applicable collection laws before sending any message.</p>
      <h2 className="mt-8 text-xl font-semibold">Subscriptions</h2>
      <p className="mt-2 text-slate">When Stripe billing is configured, paid access is managed through Stripe Checkout and the Stripe customer portal.</p>
      <h2 className="mt-8 text-xl font-semibold">Acceptable use</h2>
      <p className="mt-2 text-slate">Do not use CollectCue to harass customers, misrepresent balances, or send unlawful collection communications.</p>
    </main>
  );
}
