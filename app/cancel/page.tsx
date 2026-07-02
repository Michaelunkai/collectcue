import Link from 'next/link';

export default function CancelPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Checkout canceled</h1>
      <p className="mt-3 text-slate">No payment was made. You can continue using the workspace and return to upgrade later.</p>
      <Link className="mt-6 inline-flex rounded-md bg-moss px-4 py-3 font-semibold text-white" href="/#pricing">
        Return to pricing
      </Link>
    </main>
  );
}
