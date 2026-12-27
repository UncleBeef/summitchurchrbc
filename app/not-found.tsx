import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-full bg-surface">
      <div className="mx-auto min-h-full max-w-6xl bg-white shadow-lg">
        <Header />
        <main className="px-5 py-16 text-center">
          <h1 className="font-serif text-3xl font-semibold text-gray-900">Page not found</h1>
          <p className="mt-4 text-base text-gray-700">
            <Link href="/" className="text-primary underline">
              Return to the Summit Church homepage
            </Link>
          </p>
        </main>
        <Footer />
      </div>
    </div>
  );
}
