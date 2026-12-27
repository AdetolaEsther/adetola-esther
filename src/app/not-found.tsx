import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 px-6 py-24 text-center">
      <h1 className="text-3xl">This room does not exist.</h1>
      <Link href="/" className="mt-6 inline-block underline">Back home</Link>
    </main>
  );
}
