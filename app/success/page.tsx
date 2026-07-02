import Link from 'next/link';

export default function SuccessPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">CollectCue subscription started</h1>
      <p className="mt-3 text-slate">Stripe accepted the checkout session. Return to the workspace to keep organizing invoice follow-ups.</p>
      <Link className="mt-6 inline-flex rounded-md bg-moss px-4 py-3 font-semibold text-white" href="/">
        Open workspace
      </Link>
    </main>
  );
}
