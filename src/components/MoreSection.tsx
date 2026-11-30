import React from 'react';
import { motion } from 'motion/react';
import { Music, ExternalLink, Sparkles } from 'lucide-react';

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
            <span>more</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#202124] tracking-tight lowercase text-balance">
            things that isn&apos;t on my resume
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5F6368] lowercase font-body">
            my favorite study &amp; coding soundtrack
          </p>
          <div className="mt-3 w-16 h-1 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] mx-auto rounded-full" />
        </div>

        {/* Centered Spotify Music Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-center items-center w-full"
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
    </section>
  );
};
