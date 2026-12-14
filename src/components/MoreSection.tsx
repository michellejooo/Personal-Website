import React from 'react';
import { motion } from 'motion/react';
import { Music, ExternalLink, Sparkles, Feather } from 'lucide-react';

const NOTE_ITEMS = [
  "i'm an introvert person",
  'i looOovee americano very much',
  'i do cover songs for fun!!',
  'i like discover things',
  'say yes!! for new challenges',
];

const ITEM_COLORS = [
  'text-[#4285F4]',
  'text-[#B06000]',
  'text-[#EA4335]',
  'text-[#34A853]',
  'text-[#4285F4]',
];

export const MoreSection: React.FC = () => {
  const spotifyPlaylistUrl =
    'https://open.spotify.com/playlist/30WSpzKASlT69XakEIBCo9';
  const spotifyEmbedUrl =
    'https://open.spotify.com/embed/playlist/30WSpzKASlT69XakEIBCo9?utm_source=generator&theme=0';

  return (
    <section id="more" className="py-12 sm:py-16 relative transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="glass-badge inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[#4285F4] text-[11px] font-metadata font-medium lowercase tracking-wider mb-3">
            <Sparkles className="w-3 h-3 text-[#FBBC04]" />
            <span>off the resume</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#202124] tracking-tight lowercase text-balance">
            more than just my resume
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5F6368] lowercase font-body">
            a little sticky note about me &amp; my go-to soundtrack
          </p>
          <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
        </div>

        {/* 2-Column Layout: Tilted Sticky Note (Left) + Unchanged Spotify Player (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-5xl mx-auto">
          {/* Left Column: Tilted Sticky Note Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 flex justify-center"
          >
            <div className="relative w-full max-w-md sm:max-w-lg -rotate-2 hover:rotate-0 transition-transform duration-300 ease-out my-2">
              {/* Transparent Acrylic Tape at Top Center */}
              <div
                className="acrylic-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-6 rounded-sm rotate-[2deg] pointer-events-none z-20 overflow-hidden"
                aria-hidden="true"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12" />
              </div>

              {/* Sticky Note Body */}
              <div
                className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#FFFDF0] via-[#FEF7D6] to-[#FDF0B8] border border-[#F3DC8B]/90 shadow-[0_18px_36px_-12px_rgba(176,122,12,0.18),0_4px_12px_-4px_rgba(15,23,42,0.08)] text-[#202124] overflow-hidden"
                id="sticky-note-card"
              >
                {/* Top Gloss Highlight */}
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/55 to-transparent pointer-events-none" />

                {/* Sticky Note Header */}
                <div className="relative flex items-center justify-between pb-3 mb-4 border-b border-[#E8D282]/70 pt-1">
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-[#202124] tracking-tight lowercase">
                    fun facts about me
                  </h3>
                  <span className="font-metadata text-[11px] font-medium text-[#B06000]">
                    5 things
                  </span>
                </div>

                {/* Exact 5 Numbered Items */}
                <ol className="relative divide-y divide-[#E8D282]/50">
                  {NOTE_ITEMS.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline gap-3 py-2.5 first:pt-0 last:pb-0 text-xs sm:text-sm"
                    >
                      <span
                        className={`font-metadata font-bold text-xs sm:text-sm shrink-0 tabular-nums ${
                          ITEM_COLORS[idx % ITEM_COLORS.length]
                        }`}
                      >
                        {idx + 1}.
                      </span>
                      <span className="font-body font-medium text-[#2D2A24] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>

                {/* Sign-off Footer */}
                <div className="relative mt-5 pt-3 border-t border-[#E8D282]/70 flex items-center justify-between text-[11px] font-body text-[#6B5B35] lowercase">
                  <span className="flex items-center gap-1.5 font-medium text-[#202124]">
                    <Feather className="w-3.5 h-3.5 text-[#B06000]" />
                    <span>— joannamt</span>
                  </span>
                  <span className="font-metadata text-[10px] text-[#8C7540]">
                    note to self
                  </span>
                </div>

                {/* Subtle Bottom-Right Paper Fold Accent */}
                <div
                  className="absolute bottom-0 right-0 w-7 h-7 bg-gradient-to-tl from-[#EBD176]/75 via-[#F7E59D]/80 to-transparent rounded-tl-xl pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Spotify Music Player Card (Unchanged) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 flex flex-col justify-center items-center w-full"
          >
            <div className="w-full max-w-[380px] mx-auto flex flex-col">
              {/* Frosted Glass Header Bar */}
              <div className="glass-badge flex items-center justify-between px-3.5 py-2.5 rounded-xl mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#34A853]/15 text-[#34A853] border border-[#34A853]/25 flex items-center justify-center shrink-0">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-heading font-bold text-[#202124] leading-none lowercase">
                      here&apos;s my jam
                    </h3>
                    <p className="text-[11px] text-[#5F6368] lowercase font-body mt-0.5">
                      study &amp; coding soundtrack
                    </p>
                  </div>
                </div>

                <a
                  href={spotifyPlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#34A853] hover:text-white text-[#202124] text-[10px] font-metadata font-medium border border-slate-200/90 flex items-center gap-1 transition-colors shrink-0 lowercase whitespace-nowrap"
                  title="Open playlist in Spotify app"
                  id="btn-open-spotify-playlist"
                >
                  <span>open in spotify</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>

              {/* Spotify Embed Frame (Explicit 380px height so full tracklist displays cleanly on mobile & desktop) */}
              <div className="w-full h-[380px] min-h-[352px] rounded-2xl overflow-hidden bg-slate-100 shadow-lg border border-slate-200/90 relative">
                <iframe
                  data-testid="embed-iframe"
                  style={{
                    borderRadius: '16px',
                    border: 'none',
                    width: '100%',
                    height: '380px',
                  }}
                  src={spotifyEmbedUrl}
                  width="100%"
                  height="380"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  title="here's my jam - spotify playlist"
                  className="w-full h-[380px] block"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
