import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-bd py-24 text-center">
      <h1 className="mb-4 text-[2.4rem]">This page isn&apos;t here.</h1>
      <p className="mb-8 text-[var(--muted)]">The piece or page you were looking for may have moved.</p>
      <Link href="/shop" className="btn-dark">
        Shop All
      </Link>
    </div>
  );
}
