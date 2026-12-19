import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  RotateCcw,
  Music,
  ExternalLink,
  MessageSquareText,
} from 'lucide-react';

type PromptKey =
  | 'intro'
  | 'funfacts'
  | 'learning'
  | 'tools'
  | 'whatsnext'
  | 'music'
  | 'menu'
  | 'unknown';

interface ChatMessage {
  id: string;
  sender: 'system' | 'user';
  type: PromptKey;
  rawText?: string;
}

const SPOTIFY_PLAYLIST_URL =
  'https://open.spotify.com/playlist/30WSpzKASlT69XakEIBCo9';
const SPOTIFY_EMBED_URL =
  'https://open.spotify.com/embed/playlist/30WSpzKASlT69XakEIBCo9?utm_source=generator&theme=0';

const QUICK_KEYS: {
  num: string;
  label: string;
  keyName: Exclude<PromptKey, 'menu' | 'unknown'>;
  chipClass: string;
}[] = [
  {
    num: '1',
    label: '1. intro',
    keyName: 'intro',
    chipClass:
      'bg-[#4285F4]/10 text-[#1967D2] border-[#4285F4]/25 hover:bg-[#4285F4] hover:text-white',
  },
  {
    num: '2',
    label: '2. funfacts',
    keyName: 'funfacts',
    chipClass:
      'bg-[#FBBC04]/15 text-[#B06000] border-[#FBBC04]/35 hover:bg-[#FBBC04] hover:text-[#202124]',
  },
  {
    num: '3',
    label: '3. learning',
    keyName: 'learning',
    chipClass:
      'bg-[#34A853]/10 text-[#137333] border-[#34A853]/25 hover:bg-[#34A853] hover:text-white',
  },
  {
    num: '4',
    label: '4. tools',
    keyName: 'tools',
    chipClass:
      'bg-[#EA4335]/10 text-[#C5221F] border-[#EA4335]/25 hover:bg-[#EA4335] hover:text-white',
  },
  {
    num: '5',
    label: "5. what's next?",
    keyName: 'whatsnext',
    chipClass:
      'bg-[#4285F4]/10 text-[#1967D2] border-[#4285F4]/25 hover:bg-[#4285F4] hover:text-white',
  },
  {
    num: '6',
    label: '6. music',
    keyName: 'music',
    chipClass:
      'bg-[#34A853]/10 text-[#137333] border-[#34A853]/25 hover:bg-[#34A853] hover:text-white',
  },
];

const FUN_FACTS_LINES = [
  '-Was born in Bandung and raised in Pekanbaru. And now i’m here in bandung for college!!',
  '-I’m an introvert person [intj], but i can socialize tho',
  '-i do cover songs with keyboards!! Here’s my cover account (soon!!)',
  '-looOOvee americano that much w/ zero sugar',
  '-mostly morning person',
];

const LEARNING_ITEMS = [
  'SQL & Database Management',
  'ETL/ELT Pipelines',
  'Data Warehouse & Data Modeling',
  'Python for Data Engineering',
  'Frontend & Backend Development',
  'Laravel & PHP',
  'JavaScript & jQuery',
  'API & Database Integration',
  'Project Planning & Monitoring',
  'Task & Team Coordination',
  'Agile & Scrum',
  'Risk Management',
  'etc.',
];

const TOOLS_ITEMS = [
  'Python, C/C++, PHP, JavaScript',
  'Pandas, NumPy, Matplotlib, Seaborn',
  'MySQL, SQLite',
  'Laravel, Bootstrap, jQuery',
  'VS Code, Git, GitHub, Postman',
  'Cisco Packet Tracer, Mininet, Wireshark',
  'Trello, Notion, Microsoft Excel',
  'etc.',
];

const resolvePromptKey = (input: string): PromptKey => {
  const normalized = input.trim().toLowerCase();
  if (normalized === '1' || normalized === 'intro' || normalized === '1. intro') {
    return 'intro';
  }
  if (
    normalized === '2' ||
    normalized === 'funfacts' ||
    normalized === 'fun facts' ||
    normalized === '2. funfacts'
  ) {
    return 'funfacts';
  }
  if (
    normalized === '3' ||
    normalized === 'learning' ||
    normalized === 'currently learning' ||
    normalized === '3. learning'
  ) {
    return 'learning';
  }
  if (
    normalized === '4' ||
    normalized === 'tools' ||
    normalized === 'tools & technologies' ||
    normalized === '4. tools'
  ) {
    return 'tools';
  }
  if (
    normalized === '5' ||
    normalized === 'whats next' ||
    normalized === 'whats next?' ||
    normalized === 'whats next??' ||
    normalized === "what's next" ||
    normalized === "what's next?" ||
    normalized === "what's next??" ||
    normalized === "5. what's next?" ||
    normalized === 'next'
  ) {
    return 'whatsnext';
  }
  if (normalized === '6' || normalized === 'music' || normalized === '6. music') {
    return 'music';
  }
  if (normalized === 'menu' || normalized === 'help' || normalized === 'key') {
    return 'menu';
  }
  return 'unknown';
};

export const PromptKeyBox: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'initial-menu', sender: 'system', type: 'menu' },
  ]);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  const hasMusicMessage = messages.some((m) => m.type === 'music' && m.sender === 'system');

  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const triggerPrompt = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const resolvedType = resolvePromptKey(trimmed);
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    setMessages((prev) => [
      ...prev,
      { id: `user-${stamp}`, sender: 'user', type: resolvedType, rawText: trimmed },
      { id: `sys-${stamp}`, sender: 'system', type: resolvedType },
    ]);
    setInputValue('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerPrompt(inputValue);
  };

  const handleReset = () => {
    setMessages([{ id: `reset-menu-${Date.now()}`, sender: 'system', type: 'menu' }]);
    setInputValue('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.35 }}
      className="mt-12 sm:mt-14 max-w-4xl mx-auto"
    >
      {/* Prompt Title & Explanation */}
      <div className="mb-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200/80">
          <MessageSquareText className="w-5 h-5 text-[#4285F4] shrink-0" />
          <h2 className="text-lg sm:text-xl font-heading font-bold text-[#202124] tracking-tight">
            Interactive Prompt
          </h2>
        </div>
        <p className="mt-3 text-xs sm:text-sm font-body text-[#475569] leading-relaxed">
          A quick chat-style prompt to explore my portfolio beyond my CV — type a key (<span className="font-metadata font-semibold text-[#202124]">1–6</span>) or click a topic below to check my intro, fun facts, what I&apos;m learning, tools, what&apos;s next, and Spotify jam.
        </p>
      </div>

      <div
        className="rounded-2xl bg-white/92 sm:bg-white/88 sm:backdrop-blur-md border border-slate-200/90 shadow-[0_12px_32px_-12px_rgba(66,133,244,0.16)] overflow-hidden"
        id="profile-prompt-chat"
      >
        {/* Google 4-Color Top Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853]" />

        {/* Scrollable Messages Area (smoothly expands taller when Spotify embed is displayed) */}
        <div
          ref={chatScrollRef}
          className={`overflow-y-auto p-3.5 sm:p-5 space-y-3 bg-slate-50/45 transition-[height] duration-300 ease-out ${
            hasMusicMessage ? 'h-[400px] sm:h-[440px]' : 'h-[255px] sm:h-[285px]'
          }`}
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              if (msg.sender === 'user') {
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="flex justify-end"
                  >
                    <div className="max-w-[82%] px-3.5 py-2 rounded-xl rounded-br-xs bg-[#4285F4] text-white text-xs sm:text-[13px] font-metadata font-medium shadow-xs">
                      {msg.rawText}
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-start"
                >
                  <div
                    className={`${
                      msg.type === 'music' ? 'w-full max-w-[540px]' : 'max-w-[92%] sm:max-w-[85%]'
                    } p-3.5 rounded-xl rounded-bl-xs bg-white border border-slate-200/90 text-[#202124] shadow-[0_2px_8px_-3px_rgba(15,23,42,0.06)]`}
                  >
                    {msg.type === 'menu' && (
                      <div className="space-y-1.5">
                        <p className="text-xs sm:text-[13px] font-heading font-bold text-[#202124]">
                          Type key to explore my portfolio!!
                        </p>
                        <div className="text-xs font-metadata text-[#334155] space-y-0.5">
                          <p className="font-bold text-[#202124]">Available Keys:</p>
                          {QUICK_KEYS.map((item) => (
                            <button
                              key={item.num}
                              type="button"
                              onClick={() => triggerPrompt(item.num)}
                              className="block w-full text-left px-2 py-0.5 rounded-md hover:bg-slate-100 hover:text-[#4285F4] transition-all hover:-translate-y-0.5 cursor-pointer"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {msg.type === 'intro' && (
                      <div className="space-y-1">
                        <span className="inline-block text-[10px] font-metadata font-semibold uppercase tracking-wider text-[#4285F4]">
                          1. intro
                        </span>
                        <p className="text-xs sm:text-[13px] font-body text-[#202124] leading-relaxed">
                          Hellooo. Joanna’s here! IT Student in Telkom University with passionate in data engineering
                        </p>
                      </div>
                    )}

                    {msg.type === 'funfacts' && (
                      <div className="space-y-1.5">
                        <span className="inline-block text-[10px] font-metadata font-semibold uppercase tracking-wider text-[#B06000]">
                          2. funfacts
                        </span>
                        <div className="space-y-1 text-xs sm:text-[13px] font-body text-[#202124] leading-relaxed">
                          {FUN_FACTS_LINES.map((line, i) => (
                            <p key={i}>{line}</p>
                          ))}
                        </div>
                      </div>
                    )}

                    {msg.type === 'learning' && (
                      <div className="space-y-1.5">
                        <p className="text-xs sm:text-[13px] font-heading font-bold text-[#137333]">
                          currently learning
                        </p>
                        <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] font-body text-[#202124] leading-relaxed">
                          {LEARNING_ITEMS.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {msg.type === 'tools' && (
                      <div className="space-y-1.5">
                        <p className="text-xs sm:text-[13px] font-heading font-bold text-[#C5221F]">
                          tools &amp; technologies
                        </p>
                        <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] font-body text-[#202124] leading-relaxed">
                          {TOOLS_ITEMS.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {msg.type === 'whatsnext' && (
                      <div className="space-y-1">
                        <span className="inline-block text-[10px] font-metadata font-semibold uppercase tracking-wider text-[#4285F4]">
                          5. what&apos;s next?
                        </span>
                        <p className="text-xs sm:text-[13px] font-body text-[#202124] leading-relaxed">
                          Focusing on building my career in the tech industry, particularly in Data Engineering, Web Development, and Project Management, while gaining more hands-on experience through meaningful projects and new challenges. Beyond technology, I also want to grow as a keyboardist, create music, share more keyboard covers, and hopefully launch my own music account. My goal is to become both an engineer and a musician, combining technical skills with creativity while continuing to explore new things, meet new people, step outside my comfort zone, and collect more meaningful experiences along the way!
                        </p>
                      </div>
                    )}

                    {msg.type === 'music' && (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-[#34A853]/15 text-[#34A853] border border-[#34A853]/25 flex items-center justify-center shrink-0">
                              <Music className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-heading font-bold text-[#202124] lowercase leading-none">
                                here&apos;s my jam
                              </p>
                              <p className="text-[10px] text-[#5F6368] lowercase font-body mt-0.5 truncate">
                                study &amp; coding soundtrack
                              </p>
                            </div>
                          </div>

                          <a
                            href={SPOTIFY_PLAYLIST_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#34A853] hover:text-white text-[#202124] text-[10px] font-metadata font-medium border border-slate-200/90 flex items-center gap-1 transition-all hover:-translate-y-0.5 shrink-0 lowercase whitespace-nowrap"
                            title="Open playlist in Spotify app"
                            id="btn-open-spotify-playlist"
                          >
                            <span>open in spotify</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>

                        <div className="w-full h-[352px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/90">
                          <iframe
                            data-testid="embed-iframe"
                            style={{
                              borderRadius: '12px',
                              border: 'none',
                              width: '100%',
                              height: '352px',
                            }}
                            src={SPOTIFY_EMBED_URL}
                            width="100%"
                            height="352"
                            frameBorder="0"
                            allowFullScreen={true}
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            title="here's my jam - spotify playlist"
                            className="w-full h-[352px] block"
                          />
                        </div>
                      </div>
                    )}

                    {msg.type === 'unknown' && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-body text-[#5F6368]">
                          Key not found. Type{' '}
                          <span className="font-metadata font-semibold text-[#202124]">1–6</span> or
                          pick a key below:
                        </p>
                        <div className="text-[11px] font-metadata text-[#334155] space-y-0.5">
                          {QUICK_KEYS.map((item) => (
                            <button
                              key={item.num}
                              type="button"
                              onClick={() => triggerPrompt(item.num)}
                              className="block w-full text-left px-2 py-0.5 rounded-md hover:bg-slate-100 hover:text-[#4285F4] transition-colors cursor-pointer"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Quick Keys + Chat Input Footer */}
        <div className="p-3 sm:p-3.5 border-t border-slate-200/80 bg-white space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_KEYS.map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => triggerPrompt(item.label)}
                className={`px-2.5 py-0.5 rounded-md border text-[10px] sm:text-[11px] font-metadata font-semibold transition-all hover:-translate-y-0.5 cursor-pointer ${item.chipClass}`}
                id={`more-quick-key-${item.keyName}`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleReset}
              className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 hover:bg-slate-100 text-[#5F6368] hover:text-[#202124] border border-slate-200/90 text-[10px] font-metadata font-medium transition-all hover:-translate-y-0.5 cursor-pointer shrink-0"
              title="Reset chat"
              id="btn-reset-more-chat"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>reset</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type key (1-6 or intro, funfacts, learning, tools, what's next?, music)..."
              aria-label="Prompt key input"
              id="more-prompt-input"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90 focus:border-[#4285F4] focus:bg-white focus:outline-none text-xs font-metadata text-[#202124] placeholder:text-[#94A3B8] transition-colors"
            />
            <button
              type="submit"
              className="btn-satin-blue px-4 py-2 rounded-xl text-white text-xs font-heading font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 active:scale-[0.98]"
              id="more-prompt-send"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};
