import React from 'react';
import { motion } from 'motion/react';
import { Music, ExternalLink, Sparkles, Pin } from 'lucide-react';

interface StickyNoteData {
  number: string;
  text: string;
  tilt: number;
  tapeTilt: number;
  bgClass: string;
  borderClass: string;
  numColor: string;
  foldClass: string;
}

const STICKY_NOTES: StickyNoteData[] = [
  {
    number: '01',
    text: "i'm an introvert person",
    tilt: -3.5,
    tapeTilt: 2.5,
    bgClass: 'from-[#FFFDF0] via-[#FEF7D6] to-[#FDF0B8]',
    borderClass: 'border-[#F3DC8B]/90',
    numColor: 'text-[#1967D2]',
    foldClass: 'from-[#EBD176]/75 via-[#F7E59D]/80',
  },
  {
    number: '02',
    text: 'i looOovee americano very much',
    tilt: 3,
    tapeTilt: -3,
    bgClass: 'from-[#FFF9F2] via-[#FFEDD5] to-[#FED7AA]',
    borderClass: 'border-[#FDBA74]/85',
    numColor: 'text-[#B06000]',
    foldClass: 'from-[#FDBA74]/75 via-[#FED7AA]/80',
  },
  {
    number: '03',
    text: 'i do cover songs for fun!!',
    tilt: -2.5,
    tapeTilt: 3,
    bgClass: 'from-[#FFF5F5] via-[#FCE8E6] to-[#FAD2CF]',
    borderClass: 'border-[#F5B7B1]/90',
    numColor: 'text-[#C5221F]',
    foldClass: 'from-[#F29B94]/70 via-[#FAD2CF]/80',
  },
  {
    number: '04',
    text: 'i like discover things',
    tilt: 4,
    tapeTilt: -2,
    bgClass: 'from-[#F2FBF5] via-[#E6F4EA] to-[#CEEAD6]',
    borderClass: 'border-[#A8DAB5]/90',
    numColor: 'text-[#137333]',
    foldClass: 'from-[#9BD4AB]/75 via-[#CEEAD6]/80',
  },
  {
    number: '05',
    text: 'say yes!! for new challenges',
    tilt: -3,
    tapeTilt: 2,
    bgClass: 'from-[#F3F8FF] via-[#E8F0FE] to-[#D2E3FC]',
    borderClass: 'border-[#AECBFA]/90',
    numColor: 'text-[#1967D2]',
    foldClass: 'from-[#9BBFF8]/75 via-[#D2E3FC]/80',
  },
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
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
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
        </motion.div>

        {/* 2-Column Layout: 5 Individual Tilted Sticky Notes (Left) + Unchanged Spotify Player (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-5xl mx-auto">
          {/* Left Column: Pinned Fun Facts Sticky Notes Board */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 mb-5 px-3.5 py-1 rounded-full glass-badge text-xs font-heading font-bold text-[#202124] lowercase"
            >
              <Pin className="w-3.5 h-3.5 text-[#EA4335]" />
              <span>fun facts about me</span>
            </motion.div>

            {/* 5 Individual Tilted Pinned Sticky Notes */}
            <div
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 py-2"
              id="sticky-notes-board"
            >
              {STICKY_NOTES.map((note, idx) => (
                <motion.div
                  key={note.number}
                  initial={{
                    opacity: 0,
                    y: 22,
                    scale: 0.9,
                    rotate: note.tilt * 1.4,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: idx % 2 === 1 ? 6 : 0,
                    scale: 1,
                    rotate: note.tilt,
                  }}
                  whileHover={{
                    rotate: 0,
                    scale: 1.07,
                    y: -6,
                    zIndex: 20,
                  }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 20,
                    delay: idx * 0.07,
                  }}
                  className="relative w-[150px] sm:w-[168px] min-h-[146px] sm:min-h-[160px] cursor-default select-none"
                  id={`sticky-note-${idx + 1}`}
                >
                  {/* Transparent Acrylic Tape at Top Edge */}
                  <div
                    style={{ transform: `translateX(-50%) rotate(${note.tapeTilt}deg)` }}
                    className="acrylic-tape absolute -top-2.5 left-1/2 w-14 sm:w-16 h-4 rounded-xs pointer-events-none z-20 overflow-hidden"
                    aria-hidden="true"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12" />
                  </div>

                  {/* Individual Sticky Note Paper */}
                  <div
                    className={`relative h-full min-h-[146px] sm:min-h-[160px] rounded-xl p-4 pt-5 bg-gradient-to-br ${note.bgClass} border ${note.borderClass} shadow-[0_14px_26px_-10px_rgba(15,23,42,0.16),0_4px_10px_-3px_rgba(15,23,42,0.06)] flex flex-col justify-between overflow-hidden`}
                  >
                    {/* Top Gloss Highlight */}
                    <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/55 to-transparent pointer-events-none" />

                    <span
                      className={`relative font-metadata text-[11px] font-bold tracking-tight ${note.numColor}`}
                    >
                      #{note.number}
                    </span>

                    <p className="relative my-auto py-1 font-body font-semibold text-xs sm:text-[13px] text-[#202124] leading-snug lowercase">
                      {note.text}
                    </p>

                    <span className="relative text-[10px] font-metadata text-[#5F6368]/80 lowercase">
                      — joannamt
                    </span>

                    {/* Bottom-Right Paper Fold Corner */}
                    <div
                      className={`absolute bottom-0 right-0 w-5 h-5 bg-gradient-to-tl ${note.foldClass} to-transparent rounded-tl-lg pointer-events-none`}
                      aria-hidden="true"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Spotify Music Player Card (Unchanged) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35, delay: 0.1 }}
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
