import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-svh flex-col justify-center">
      <h1 className="title max-w-[14ch]">404 is not the answer</h1>
      <p className="mt-6 text-soft md:text-lg">
        This page doesn&rsquo;t exist.{" "}
        <Link href="/" className="text-teal underline underline-offset-4">
          Go back to 42
        </Link>
      </p>
    </main>
  );
}
