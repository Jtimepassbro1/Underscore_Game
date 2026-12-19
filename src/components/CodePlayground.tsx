import {useState} from 'react';
import {Check, Copy, RotateCcw} from 'lucide-react';

type CodeTab = 'html' | 'css' | 'js';
type SurfaceTheme = 'light' | 'slate' | 'ink';
type AccentPreset = 'cobalt' | 'spruce' | 'graphite';
type CornerStyle = 'sharp' | 'soft';

const THEME_TOKENS: Record<
  SurfaceTheme,
  {label: string; bg: string; surface: string; border: string; text: string; muted: string}
> = {
  light: {
    label: 'Light',
    bg: '#F8F9FB',
    surface: '#FFFFFF',
    border: '#D8DEE6',
    text: '#101828',
    muted: '#475467',
  },
  slate: {
    label: 'Slate',
    bg: '#E8ECF2',
    surface: '#F4F6F9',
    border: '#CBD4E1',
    text: '#0F172A',
    muted: '#475569',
  },
  ink: {
    label: 'Ink',
    bg: '#0D1321',
    surface: '#151E30',
    border: '#253147',
    text: '#F2F4F7',
    muted: '#A8B3C7',
  },
};

const ACCENT_TOKENS: Record<AccentPreset, {label: string; hex: string; hover: string}> = {
  cobalt: {label: 'Cobalt', hex: '#1D4ED8', hover: '#1E40AF'},
  spruce: {label: 'Spruce', hex: '#0F766E', hover: '#115E59'},
  graphite: {label: 'Graphite', hex: '#18181B', hover: '#27272A'},
};

const CORNER_RADIUS: Record<CornerStyle, {label: string; px: string}> = {
  sharp: {label: 'Sharp', px: '0px'},
  soft: {label: 'Soft', px: '8px'},
};

export function CodePlayground() {
  const [activeTab, setActiveTab] = useState<CodeTab>('html');
  const [theme, setTheme] = useState<SurfaceTheme>('light');
  const [accent, setAccent] = useState<AccentPreset>('cobalt');
  const [corners, setCorners] = useState<CornerStyle>('soft');
  const [savedCount, setSavedCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentTheme = THEME_TOKENS[theme];
  const currentAccent = ACCENT_TOKENS[accent];
  const currentRadius = CORNER_RADIUS[corners];

  const htmlCode = `<article class="feature-card">
  <p class="eyebrow">HTML, CSS & JavaScript</p>
  <h3>Built for fast, accessible reading</h3>
  <p class="summary">
    Clean semantic markup paired with custom CSS
    properties and a lightweight interaction layer.
  </p>
  <button id="bookmark-btn" type="button">
    Bookmark Snippet (<span id="count">0</span>)
  </button>
</article>`;

  const cssCode = `:root {
  --surface: ${currentTheme.surface};
  --border: ${currentTheme.border};
  --ink: ${currentTheme.text};
  --muted: ${currentTheme.muted};
  --accent: ${currentAccent.hex};
  --radius: ${currentRadius.px};
}

.feature-card {
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2rem;
}

.feature-card button {
  background: var(--accent);
  color: #ffffff;
  border-radius: var(--radius);
  padding: 0.625rem 1.25rem;
}`;

  const jsCode = `const button = document.getElementById('bookmark-btn');
const countOutput = document.getElementById('count');
let saved = 0;

button.addEventListener('click', () => {
  saved += 1;
  countOutput.textContent = String(saved);
  button.setAttribute('aria-pressed', 'true');
});`;

  const codeByTab: Record<CodeTab, string> = {
    html: htmlCode,
    css: cssCode,
    js: jsCode,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeByTab[activeTab]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setTheme('light');
    setAccent('cobalt');
    setCorners('soft');
    setSavedCount(0);
  };

  return (
    <section id="starter" className="border-t border-[#E4E7EC] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1D4ED8]">Live Starter Kit</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#101828] [text-wrap:balance] md:text-4xl">
            Inspect the HTML, CSS, and JavaScript behind the layout
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475467]">
            Adjust the surface, accent, and corner tokens below to preview how clean CSS custom
            properties update the component and source snippet together.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col border border-[#E4E7EC] lg:col-span-5">
            <div className="border-b border-[#E4E7EC] bg-[#F8F9FB] px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#101828]">Live Preview</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475467] whitespace-nowrap shrink-0 transition-colors hover:text-[#101828]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                <div>
                  <span className="block text-xs text-[#667085]">Surface</span>
                  <div className="mt-1.5 inline-flex gap-1 bg-[#E8ECF2] p-0.5">
                    {(Object.keys(THEME_TOKENS) as SurfaceTheme[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTheme(key)}
                        className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                          theme === key
                            ? 'bg-white text-[#101828]'
                            : 'text-[#475467] hover:text-[#101828]'
                        }`}
                      >
                        {THEME_TOKENS[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-[#667085]">Accent</span>
                  <div className="mt-1.5 inline-flex gap-1 bg-[#E8ECF2] p-0.5">
                    {(Object.keys(ACCENT_TOKENS) as AccentPreset[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setAccent(key)}
                        className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                          accent === key
                            ? 'bg-white text-[#101828]'
                            : 'text-[#475467] hover:text-[#101828]'
                        }`}
                      >
                        {ACCENT_TOKENS[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-[#667085]">Corners</span>
                  <div className="mt-1.5 inline-flex gap-1 bg-[#E8ECF2] p-0.5">
                    {(Object.keys(CORNER_RADIUS) as CornerStyle[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCorners(key)}
                        className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                          corners === key
                            ? 'bg-white text-[#101828]'
                            : 'text-[#475467] hover:text-[#101828]'
                        }`}
                      >
                        {CORNER_RADIUS[key].label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="flex flex-1 items-center justify-center p-8 transition-colors duration-200"
              style={{backgroundColor: currentTheme.bg}}
            >
              <article
                className="w-full max-w-sm border p-7 transition-all duration-200"
                style={{
                  backgroundColor: currentTheme.surface,
                  borderColor: currentTheme.border,
                  color: currentTheme.text,
                  borderRadius: currentRadius.px,
                }}
              >
                <p className="text-xs font-medium" style={{color: currentAccent.hex === '#18181B' && theme === 'ink' ? '#E4E7EC' : currentAccent.hex}}>
                  HTML, CSS & JavaScript
                </p>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight">
                  Built for fast, accessible reading
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{color: currentTheme.muted}}>
                  Clean semantic markup paired with custom CSS properties and a lightweight
                  interaction layer.
                </p>
                <button
                  type="button"
                  onClick={() => setSavedCount((prev) => prev + 1)}
                  className="mt-6 inline-flex min-h-[40px] items-center justify-center px-4 py-2 text-sm font-medium text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap"
                  style={{
                    backgroundColor: currentAccent.hex,
                    borderRadius: currentRadius.px,
                  }}
                >
                  <span className="tabular-nums">Bookmark Snippet ({savedCount})</span>
                </button>
              </article>
            </div>
          </div>

          <div className="flex flex-col border border-[#1E293B] bg-[#0F172A] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#1E293B] px-4 py-2.5">
              <div role="tablist" aria-label="Source code language" className="flex items-center gap-1">
                {(
                  [
                    {id: 'html', label: 'index.html'},
                    {id: 'css', label: 'styles.css'},
                    {id: 'js', label: 'main.js'},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setCopied(false);
                    }}
                    className={`rounded px-3 py-1.5 font-mono text-xs whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#1E293B] text-[#F8FAFC]'
                        : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[#334155] px-3 py-1 font-mono text-xs text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E293B]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex-1 overflow-x-auto p-6">
              <pre className="font-mono text-[13px] leading-6 text-[#E2E8F0]">
                <code>{codeByTab[activeTab]}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
