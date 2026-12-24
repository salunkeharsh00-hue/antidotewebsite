import { motion, useReducedMotion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow: string;
  headline: string;
  description: string;
}

export function PageHeader({ eyebrow, headline, description }: PageHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="pt-32 sm:pt-40 pb-14 sm:pb-20 border-b border-[#242424] bg-[#080808] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 film-grain opacity-40" />
      <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 bg-[#E63946]/10 blur-[120px]" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-5 max-w-4xl"
        >
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#E63946]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#F5F2EC]">
            {headline}
          </h1>
          <p className="text-base sm:text-lg text-[#858585] max-w-2xl leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
