import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap min-h-[70vh] pt-40">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-[clamp(3rem,8vw,7rem)]">This page has wandered off.</h1>
      <p className="mt-6 max-w-md text-[15px] text-muted">Perhaps it is in the archive.</p>
      <div className="mt-10 flex gap-6">
        <Link href="/works" className="btn btn-primary">
          Explore the works
        </Link>
        <Link href="/" className="link self-center text-[14px]">
          Home
        </Link>
      </div>
    </div>
  );
}
