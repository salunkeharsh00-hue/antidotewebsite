import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found — ANTIDOTE ENTERTAINMENT | Pune"
        description="The page you are looking for could not be found. Explore Antidote Entertainment experiences, portfolio, and partnerships in Pune."
      />

      <section className="min-h-[75vh] bg-[#080808] flex items-center pt-28 pb-20">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#E63946]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
              ERROR 404
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.92] text-[#F5F2EC]">
            OFF THE <span className="text-[#E63946]">GUESTLIST.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#858585] max-w-xl leading-relaxed">
            This page doesn&apos;t exist or may have moved. Head back to the mainstage or explore
            our recent productions across Pune.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 border border-[#242424] hover:border-[#E63946] bg-[#151515] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-4 transition-colors"
            >
              View Our Work
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
