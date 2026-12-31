import { useState } from 'react';
import { marqueeEvents, type MarqueeEvent } from '../data/instagram';
import { EventGalleryModal } from './EventGalleryModal';

export function EventMarquee() {
  const [activeEvent, setActiveEvent] = useState<MarqueeEvent | null>(null);

  return (
    <>
      <div
        className="border-y border-[#c92a37] bg-gradient-to-r from-[#d6323f] via-[#E63946] to-[#d6323f] py-3.5 overflow-hidden select-none shadow-lg shadow-black/30"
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
                className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#F5F2EC] hover:text-[#080808] focus:text-[#080808] underline decoration-transparent hover:decoration-[#080808] underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                title={`View ${event.title} photos & reels`}
              >
                {event.label}
              </button>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#080808]/60" aria-hidden="true" />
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
