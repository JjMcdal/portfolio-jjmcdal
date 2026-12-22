import Link from "next/link";

// Shown for unknown URLs and whenever notFound() is called
export default function NotFound() {
  return (
    <main className="nf-page">
      <p className="eyebrow">404 - NOT FOUND</p>
      <h1>This page doesn&apos;t exist</h1>
      <p>The link may be broken, or the page was moved.</p>
      <div className="nf-actions">
        <Link href="/" className="btn solid">Back to home</Link>
        <Link href="/#projects" className="btn">View projects</Link>
      </div>
    </main>
  );
}