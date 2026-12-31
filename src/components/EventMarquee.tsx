import { useState } from 'react';
import { marqueeEvents, type MarqueeEvent } from '../data/instagram';
import { EventGalleryModal } from './EventGalleryModal';

export function EventMarquee() {
  const [activeEvent, setActiveEvent] = useState<MarqueeEvent | null>(null);

  return (
    <>
      <div
        className="border-y border-[#242424] bg-[#151515] py-3.5 overflow-hidden select-none"
        aria-label="Interactive event archive — click any event name to view photos and reels"
      >
        <div className="animate-marquee items-center gap-8 sm:gap-10">
          {[...marqueeEvents, ...marqueeEvents].map((event, idx) => (
            <div
              key={`${event.id}-${idx}`}
              className="flex items-center gap-8 sm:gap-10 shrink-0"
            >
              <button
                type="button"
                onClick={() => setActiveEvent(event)}
                className="font-mono text-xs uppercase tracking-[0.26em] text-[#F5F2EC]/85 hover:text-[#E63946] focus:text-[#E63946] underline decoration-transparent hover:decoration-[#E63946] underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                title={`View ${event.title} photos & reels`}
              >
                {event.label}
              </button>
              <span className="w-1.5 h-1.5 bg-[#E63946]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <EventGalleryModal
        event={activeEvent}
        onSelectEvent={setActiveEvent}
        onClose={() => setActiveEvent(null)}
      />
    </>
  );
}
