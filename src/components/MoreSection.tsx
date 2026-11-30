import React from 'react';
import { motion } from 'motion/react';
import { Music, ExternalLink, Sparkles, Feather } from 'lucide-react';

const ITEM_COLORS = [
  'text-[#4285F4]',
  'text-[#EA4335]',
  'text-[#B06000]',
  'text-[#34A853]',
  'text-[#4285F4]',
];

// Die-cut vinyl sticker SVG accessories for "things about me"
const PianoSticker: React.FC = () => (
  <div
    className="absolute -top-5 -left-2 sm:-left-5 z-20 -rotate-8 hover:rotate-0 hover:scale-110 transition-transform duration-200 bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-[0_8px_18px_-4px_rgba(15,23,42,0.16)] select-none"
    title="Piano & Keyboard Covers"
    aria-hidden="true"
  >
    <svg viewBox="0 0 44 36" className="w-9 h-7 sm:w-10 sm:h-8" fill="none">
      <rect x="2" y="8" width="40" height="24" rx="4" fill="#F8FAFC" stroke="#202124" strokeWidth="2" />
      <line x1="12" y1="8" x2="12" y2="32" stroke="#CBD5E1" strokeWidth="1.2" />
      <line x1="22" y1="8" x2="22" y2="32" stroke="#CBD5E1" strokeWidth="1.2" />
      <line x1="32" y1="8" x2="32" y2="32" stroke="#CBD5E1" strokeWidth="1.2" />
      <rect x="9" y="8" width="6" height="14" rx="1.5" fill="#202124" />
      <rect x="19" y="8" width="6" height="14" rx="1.5" fill="#202124" />
      <rect x="29" y="8" width="6" height="14" rx="1.5" fill="#202124" />
      <circle cx="35" cy="6" r="3" fill="#4285F4" />
      <path d="M37.5 6V1L41 2.2" stroke="#4285F4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

const DataEngineerSticker: React.FC = () => (
  <div
    className="absolute -top-5 -right-2 sm:-right-5 z-20 rotate-6 hover:rotate-0 hover:scale-110 transition-transform duration-200 bg-white px-2 py-1.5 rounded-2xl border border-slate-200/90 shadow-[0_8px_18px_-4px_rgba(66,133,244,0.22)] select-none flex items-center gap-1.5"
    title="Data Engineering & Pipelines"
    aria-hidden="true"
  >
    <svg viewBox="0 0 36 34" className="w-7 h-7 sm:w-8 sm:h-8" fill="none">
      {/* Database cylinder + pipeline node */}
      <ellipse cx="14" cy="9" rx="10" ry="4" fill="#E8F0FE" stroke="#4285F4" strokeWidth="2" />
      <path d="M4 9V23C4 25.2 8.5 27 14 27C19.5 27 24 25.2 24 23V9" stroke="#4285F4" strokeWidth="2" />
      <path d="M4 16C4 18.2 8.5 20 14 20C19.5 20 24 18.2 24 16" stroke="#4285F4" strokeWidth="1.8" />
      <circle cx="29" cy="11" r="4" fill="#34A853" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="29" cy="24" r="4" fill="#FBBC04" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M29 15V20" stroke="#202124" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
    <span className="text-[9px] sm:text-[10px] font-metadata font-bold text-[#1967D2] tracking-tight leading-none pr-0.5">
      DATA
      <br />
      ENG
    </span>
  </div>
);

const BookSticker: React.FC = () => (
  <div
    className="absolute -bottom-5 -left-2 sm:-left-5 z-20 rotate-8 hover:rotate-0 hover:scale-110 transition-transform duration-200 bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-[0_8px_18px_-4px_rgba(234,67,53,0.2)] select-none"
    title="Books & Continuous Learning"
    aria-hidden="true"
  >
    <svg viewBox="0 0 42 36" className="w-9 h-7 sm:w-10 sm:h-8" fill="none">
      {/* Open / Stacked Book */}
      <path
        d="M4 8C4 6.5 5.2 5.5 6.8 5.5C11.5 5.5 17 6.8 21 9.5C25 6.8 30.5 5.5 35.2 5.5C36.8 5.5 38 6.5 38 8V27C38 28.2 37 29.2 35.8 29.2C30.8 29.2 25.2 30.2 21 32.5C16.8 30.2 11.2 29.2 6.2 29.2C5 29.2 4 28.2 4 27V8Z"
        fill="#FCE8E6"
        stroke="#EA4335"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="21" y1="9.5" x2="21" y2="32" stroke="#EA4335" strokeWidth="1.8" />
      <path d="M9 12H16M9 17H15M26 12H33M26 17H32" stroke="#C5221F" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M28 5.5V14L30.5 12L33 14V5.5" fill="#FBBC04" stroke="#B06000" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  </div>
);

const CoffeeSticker: React.FC = () => (
  <div
    className="absolute -bottom-5 -right-2 sm:-right-5 z-20 -rotate-6 hover:rotate-0 hover:scale-110 transition-transform duration-200 bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-[0_8px_18px_-4px_rgba(176,96,0,0.2)] select-none"
    title="Iced Americano (Zero Sugar)"
    aria-hidden="true"
  >
    <svg viewBox="0 0 36 40" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
      {/* Iced Americano Cup */}
      <path d="M18 3L21 10" stroke="#34A853" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="7" y="10" width="22" height="4" rx="2" fill="#E2E8F0" stroke="#202124" strokeWidth="1.6" />
      <path
        d="M9 14H27L24.5 34C24.3 35.4 23.1 36.5 21.7 36.5H14.3C12.9 36.5 11.7 35.4 11.5 34L9 14Z"
        fill="#6F4E37"
        stroke="#202124"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="13" y="17" width="4.5" height="4.5" rx="1" fill="#F8FAFC" fillOpacity="0.85" transform="rotate(-10 13 17)" />
      <rect x="19" y="19" width="4.5" height="4.5" rx="1" fill="#F8FAFC" fillOpacity="0.8" transform="rotate(12 19 19)" />
      <path d="M10.2 24H25.8L25 30H11L10.2 24Z" fill="#FEF7E0" stroke="#202124" strokeWidth="1.4" />
    </svg>
  </div>
);

export const MoreSection: React.FC = () => {
  const spotifyPlaylistUrl =
    'https://open.spotify.com/playlist/30WSpzKASlT69XakEIBCo9';
  const spotifyEmbedUrl =
    'https://open.spotify.com/embed/playlist/30WSpzKASlT69XakEIBCo9?utm_source=generator&theme=0';

  const items = [
    'i do cover songs with keyboard (will drop songs cover here soon!!)',
    "i'm obsessed with building things",
    "i'm an introvert person [intj]",
    'americano girl confirmed with zero sugar',
    'want to focus on my future career [data science, ai, & web dev]',
  ];

  return (
    <section id="more" className="py-12 sm:py-16 relative transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="glass-badge inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[#4285F4] text-[11px] font-metadata font-medium lowercase tracking-wider mb-3">
            <Sparkles className="w-3 h-3 text-[#FBBC04]" />
            <span>things abt me</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#202124] tracking-tight lowercase text-balance">
            things that isn&apos;t on my resume
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5F6368] lowercase font-body">
            a personal note &amp; my favorite study soundtrack
          </p>
          <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
        </div>

        {/* 2-Column Balanced Layout: Frosted Note Sheet with Stickers (Left) + Spotify Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-5xl mx-auto">
          {/* Left Column: Frosted Note Sheet Container + Die-Cut Stickers */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 relative my-3"
          >
            {/* Transparent Acrylic Tape at Top Center (unclipped above card) */}
            <div
              className="acrylic-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-6 rounded-sm rotate-[-1.5deg] pointer-events-none z-20 overflow-hidden"
              aria-hidden="true"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12" />
            </div>

            {/* 4 Requested Stickers / Accessories: Piano, Data Engineer, Book, Coffee */}
            <PianoSticker />
            <DataEngineerSticker />
            <BookSticker />
            <CoffeeSticker />

            <div className="card-satin relative p-6 sm:p-8 rounded-2xl text-[#202124] border border-white/90 ring-1 ring-slate-200/70 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.08)]">
              {/* Paper Header Row */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200/80 text-xs text-[#5F6368] lowercase pt-1">
                <h3 className="text-lg sm:text-xl font-heading font-bold text-[#202124] tracking-tight lowercase">
                  things abt me
                </h3>
                <span className="font-metadata text-[11px] text-[#4285F4]">
                  no. 05 · notes
                </span>
              </div>

              {/* Clean Numbered List with Google 4-Color Indices */}
              <ol className="divide-y divide-slate-100">
                {items.map((fact, index) => (
                  <li key={index} className="flex items-baseline gap-3 py-2.5 first:pt-0 last:pb-0 text-xs sm:text-sm">
                    <span
                      className={`font-metadata font-semibold text-xs sm:text-sm shrink-0 tabular-nums ${
                        ITEM_COLORS[index % ITEM_COLORS.length]
                      }`}
                    >
                      0{index + 1}.
                    </span>
                    <span className="font-body font-medium text-[#334155] lowercase tracking-normal leading-relaxed">
                      {fact}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Sign-off Footer */}
              <div className="mt-5 pt-3 pb-1 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-body text-[#5F6368] lowercase">
                <span className="flex items-center gap-1.5 font-medium text-[#202124]">
                  <Feather className="w-3.5 h-3.5 text-[#4285F4]" />
                  <span>— joannamt</span>
                </span>
                <span className="font-metadata text-[10px] text-[#64748B]">
                  personal notes
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Square Spotify Music Player Card */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="w-full max-w-[360px] mx-auto flex flex-col">
              {/* Frosted Glass Header Bar */}
              <div className="glass-badge flex items-center justify-between px-3.5 py-2.5 rounded-xl mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#34A853]/15 text-[#34A853] border border-[#34A853]/25 flex items-center justify-center shrink-0">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-heading font-bold text-[#202124] leading-none lowercase">
                      my jam · joanna
                    </h4>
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

              {/* Square Spotify Embed Frame */}
              <div className="w-full aspect-square rounded-2xl overflow-hidden bg-slate-100 shadow-lg border border-slate-200/90 relative flex items-center justify-center">
                <iframe
                  data-testid="embed-iframe"
                  style={{
                    borderRadius: '16px',
                    border: 'none',
                    width: '100%',
                    height: '100%',
                  }}
                  src={spotifyEmbedUrl}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title="joanna's spotify playlist"
                  className="w-full h-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
