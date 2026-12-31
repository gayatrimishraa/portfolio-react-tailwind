import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F5] flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 pt-[72px]">
        <div className="text-center space-y-6 max-w-md">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
            Error 404
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
            Page not found
          </h1>
          <p className="text-base text-[#A1A1AA] leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F5F5] text-[#0A0A0B] text-sm font-medium hover:bg-[#60A5FA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
