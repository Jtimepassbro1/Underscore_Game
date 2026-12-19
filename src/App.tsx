import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowRight, ImageIcon, Maximize2, Minimize2} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {ReserveForm} from './components/ReserveForm';
import {
  BUILD_SPEC_ROWS,
  HIGHLIGHTS,
  KEY_STATS,
  MATERIAL_PALETTE,
  PAINT_FINISHES,
  REFERENCE_PHOTO,
  type PaintId,
} from './data/vehicleData';

export default function App() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [selectedPaint, setSelectedPaint] = useState<PaintId>('cobalt');
  const [viewerExpanded, setViewerExpanded] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  const activeFinish = PAINT_FINISHES.find((f) => f.id === selectedPaint) ?? PAINT_FINISHES[0];

  const postToViewer = useCallback((message: Record<string, unknown>) => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage(message, window.location.origin);
    }
  }, []);

  const applyPaintTheme = useCallback((paint: PaintId) => {
    const found = PAINT_FINISHES.find((f) => f.id === paint);
    if (!found) return;
    setSelectedPaint(paint);
    document.documentElement.style.setProperty('--vehicle-accent', found.accentHex);
    document.documentElement.style.setProperty('--vehicle-accent-hover', found.accentHoverHex);
  }, []);

  const handleSelectPaint = useCallback(
    (paint: PaintId) => {
      applyPaintTheme(paint);
      postToViewer({type: 'setPaint', paint});
    },
    [applyPaintTheme, postToViewer]
  );

  const handleLaunchDrive = useCallback(() => {
    setViewerExpanded(true);
    window.setTimeout(() => {
      postToViewer({type: 'enterDrive'});
      iframeRef.current?.focus();
      postToViewer({type: 'focusCanvas'});
    }, 60);
  }, [postToViewer]);

  const handleExitFullscreen = useCallback(() => {
    setViewerExpanded(false);
  }, []);

  // Listen for live sync updates emitted by /model-viewer.html
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'paintChanged' && typeof msg.paint === 'string') {
        applyPaintTheme(msg.paint as PaintId);
      } else if (msg.type === 'viewerReady') {
        postToViewer({type: 'setPaint', paint: selectedPaint});
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [applyPaintTheme, postToViewer, selectedPaint]);

  // Escape exits fullscreen viewer overlay cleanly
  useEffect(() => {
    if (!viewerExpanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setViewerExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [viewerExpanded]);

  return (
    <div id="top" className="min-h-screen bg-[#EEF2F7] text-[#0C0F14]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0B5FFF] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onLaunchDrive={handleLaunchDrive} />

      <main id="main-content">
        {/* Hero + Live Embedded 3D Studio Viewport */}
        <section id="overview" className="pb-16 pt-10 md:pb-24 md:pt-14">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#475467]">
                  Widebody Electric Off-Road SUV · Interactive 3D Showcase
                </p>
                <h1 className="mt-3 text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#0C0F14] [text-wrap:balance]">
                  Built to carve deep snow in silence.
                </h1>
              </div>

              <div className="max-w-md lg:pb-1">
                <p className="text-base leading-relaxed text-[#475467]">
                  Angular wedge bodywork, 35-inch all-terrain tires, and independent suspension on a
                  5.20 m electric platform. Spin the live 3D model below or launch it onto alpine
                  hills.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={handleLaunchDrive}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                    style={{backgroundColor: 'var(--vehicle-accent)'}}
                  >
                    Drive in Snow
                  </button>
                  <a
                    href="#specs"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0C0F14] underline decoration-[#C2C8D1] underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:decoration-[#0C0F14]"
                  >
                    View build spec
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Live Single-Instance 3D Viewer (inline or expanded fullscreen) */}
            <div className="mt-8 md:mt-10">
              <div
                className={
                  viewerExpanded
                    ? 'fixed inset-0 z-50 bg-[#EEF2F7]'
                    : 'relative h-[460px] w-full overflow-hidden border border-[#DCE2EC] bg-[#EDF1F6] sm:h-[520px] lg:h-[600px]'
                }
              >
                <iframe
                  ref={iframeRef}
                  src="/model-viewer.html"
                  title="Interactive 3D Tundra widebody electric SUV viewer and snow drive simulation"
                  className="h-full w-full border-0"
                  allow="fullscreen"
                />

                <button
                  type="button"
                  onClick={() => {
                    if (viewerExpanded) {
                      handleExitFullscreen();
                    } else {
                      setViewerExpanded(true);
                      iframeRef.current?.focus();
                    }
                  }}
                  aria-label={viewerExpanded ? 'Exit fullscreen viewer' : 'Expand 3D viewer'}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#0C0F14]/15 bg-white/95 px-3 py-1.5 text-xs font-medium text-[#0C0F14] shadow-sm transition-colors hover:bg-white ${
                    viewerExpanded ? 'fixed right-5 top-5 z-50' : 'absolute bottom-20 right-4 z-10'
                  }`}
                >
                  {viewerExpanded ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Exit Fullscreen
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Fullscreen
                    </>
                  )}
                </button>
              </div>
              {!viewerExpanded && (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#667085]">
                  <span>
                    Drag to orbit · Scroll to zoom · Click Drive inside the viewer for WASD / Arrow
                    snow driving
                  </span>
                  <span className="font-mono tabular-nums">
                    Active finish: {activeFinish.name} ({activeFinish.hex})
                  </span>
                </div>
              )}
            </div>

            {/* Full-width 4-Column Key Specs Strip */}
            <div className="mt-10 grid grid-cols-2 border-y border-[#DCE2EC] lg:grid-cols-4">
              {KEY_STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`py-6 pr-6 ${
                    index > 0 ? 'lg:border-l lg:border-[#DCE2EC] lg:pl-8' : ''
                  } ${index % 2 === 1 ? 'border-l border-[#DCE2EC] pl-6 lg:pl-8' : ''} ${
                    index >= 2 ? 'border-t border-[#DCE2EC] lg:border-t-0' : ''
                  }`}
                >
                  <p className="font-display text-3xl font-semibold tracking-tight text-[#0C0F14] tabular-nums">
                    {stat.value}
                    <span className="ml-2 font-sans text-sm font-normal text-[#667085]">
                      {stat.unit}
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0C0F14]">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-[#667085]">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design & Engineering Asymmetric Bento Grid */}
        <section id="design" className="border-t border-[#DCE2EC] bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium" style={{color: 'var(--vehicle-accent)'}}>
                  Design & Engineering
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0C0F14] [text-wrap:balance] md:text-4xl">
                  Sculpted planes paired with utilitarian off-road hardware
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#475467] md:text-base">
                  Every flare, intake, light pod, and wheel spoke in the 3D showcase is built
                  directly from the vehicle concept proportions and surface finish breakdown.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <article
                  key={item.number}
                  className={`flex flex-col border border-[#DCE2EC] bg-[#F6F8FB] p-7 md:p-8 ${
                    item.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                  }`}
                >
                  <h3 className="text-xl font-semibold tracking-tight text-[#0C0F14] md:text-2xl">
                    <span className="mr-2 font-mono text-base font-medium text-[#667085] tabular-nums">
                      {item.number}
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#475467] md:text-[15px]">
                    {item.summary}
                  </p>
                  <div className="mt-auto pt-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E2E7F0] pt-4 text-xs font-medium text-[#475467]">
                      {item.specs.map((spec, idx) => (
                        <span key={spec} className="inline-flex items-center gap-3">
                          {idx > 0 && (
                            <span className="text-[#C2C8D1]" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Concept Photo Reference Adjacent to Design Claims */}
            <div className="mt-12 grid grid-cols-1 gap-8 border border-[#DCE2EC] bg-[#EEF2F7] lg:grid-cols-12 lg:items-stretch">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#DCE2EC] lg:col-span-7 lg:aspect-auto">
                {photoFailed ? (
                  <div
                    role="img"
                    aria-label="Original front three-quarter concept reference photo"
                    className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-2 bg-[#E3E8EF] text-[#475467]"
                  >
                    <ImageIcon className="h-7 w-7 text-[#667085]" aria-hidden="true" />
                    <span className="text-sm font-medium">Concept Reference Photo</span>
                  </div>
                ) : (
                  <img
                    src={REFERENCE_PHOTO}
                    alt="Front three-quarter view of the widebody electric off-road SUV concept in pearl gloss white"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5">
                <p className="text-xs font-medium text-[#667085]">Source Reference · Front 3/4</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#0C0F14]">
                  From concept photograph to drivable 3D build
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475467]">
                  The interactive viewer preserves the exact widebody stance, triple stacked
                  headlight pods, twin 6-LED roof light bars, and red recovery shackles—then lifts
                  the finish into vibrant Electric Cobalt Metallic with optional factory colors.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleSelectPaint('pearl')}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#CFD7E3] bg-white px-4 py-2 text-xs font-medium text-[#0C0F14] transition-colors hover:bg-[#F6F8FB]"
                  >
                    Match Pearl White in 3D
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectPaint('cobalt')}
                    className="inline-flex min-h-[40px] items-center justify-center text-xs font-medium text-[#0C0F14] underline decoration-[#C2C8D1] underline-offset-4 hover:decoration-[#0C0F14]"
                  >
                    Back to Electric Cobalt
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Build Spec & Live Finish Configurator */}
        <section id="specs" className="border-t border-[#DCE2EC] py-20 md:py-24">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left: Structured Build Spec Table */}
              <div className="lg:col-span-7">
                <p className="text-sm font-medium" style={{color: 'var(--vehicle-accent)'}}>
                  Build Specification
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0C0F14] [text-wrap:balance]">
                  Dimensions, running gear, and visible hardware
                </h2>
                <p className="mt-2 text-sm text-[#475467]">
                  Entries labeled Est. or Guess are inferred from three-quarter perspective
                  proportions and unseen rear/underbody geometry.
                </p>

                <div className="mt-8 overflow-x-auto border border-[#DCE2EC] bg-white">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE2EC] bg-[#F6F8FB] text-xs font-medium text-[#667085]">
                        <th className="px-5 py-3">Attribute</th>
                        <th className="px-5 py-3">Specification</th>
                        <th className="px-5 py-3 text-right">Basis</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF2F7]">
                      {BUILD_SPEC_ROWS.map((row) => (
                        <tr key={row.label}>
                          <td className="px-5 py-3.5 font-medium text-[#0C0F14] whitespace-nowrap">
                            {row.label}
                          </td>
                          <td className="px-5 py-3.5 text-[#344054] tabular-nums">{row.value}</td>
                          <td className="px-5 py-3.5 text-right text-xs text-[#667085] whitespace-nowrap">
                            {row.source}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right: Live Exterior Finish Configurator & Material Palette */}
              <div id="configure" className="scroll-mt-24 lg:col-span-5">
                <p className="text-sm font-medium" style={{color: 'var(--vehicle-accent)'}}>
                  Exterior Finish
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0C0F14] [text-wrap:balance]">
                  Configure the 3D paint
                </h2>
                <p className="mt-2 text-sm text-[#475467]">
                  Selecting a finish updates both the page accent and the live 3D vehicle model at
                  the top of the page.
                </p>

                <div className="mt-8 space-y-3">
                  {PAINT_FINISHES.map((finish) => {
                    const isActive = selectedPaint === finish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => handleSelectPaint(finish.id)}
                        aria-pressed={isActive}
                        className={`flex w-full items-start gap-4 border bg-white p-4 text-left transition-colors ${
                          isActive
                            ? 'border-[#0C0F14]'
                            : 'border-[#DCE2EC] hover:border-[#B6C0D0]'
                        }`}
                      >
                        <span
                          className="mt-0.5 h-8 w-8 shrink-0 rounded-full border border-[#0C0F14]/15"
                          style={{background: finish.swatchStyle}}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0C0F14]">
                              {finish.name}
                            </span>
                            <span className="font-mono text-xs text-[#667085] tabular-nums">
                              {finish.hex}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#475467]">
                            {finish.description}
                          </p>
                          <p className="mt-1.5 text-xs text-[#667085]">{finish.caliperNote}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Core Materials Hex Reference */}
                <div className="mt-8 border border-[#DCE2EC] bg-white p-5">
                  <h3 className="text-sm font-semibold text-[#0C0F14]">Core Material Palette</h3>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {MATERIAL_PALETTE.map((swatch) => (
                      <div key={swatch.zone} className="flex items-center gap-2.5">
                        <span
                          className="h-5 w-5 shrink-0 border border-[#0C0F14]/15"
                          style={{backgroundColor: swatch.hex}}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[#0C0F14]">
                            {swatch.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#667085] tabular-nums">
                            {swatch.hex}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Drive Callout & Reservation Form */}
        <section id="reserve" className="border-t border-[#DCE2EC] bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium" style={{color: 'var(--vehicle-accent)'}}>
                  Reserve Interest
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0C0F14] [text-wrap:balance]">
                  Test the handling now or follow the concept build
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475467]">
                  Jump into fullscreen snow drive mode with Arrow keys or WASD, or leave your
                  preferred exterior finish to receive build updates.
                </p>
                <button
                  type="button"
                  onClick={handleLaunchDrive}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                  style={{backgroundColor: 'var(--vehicle-accent)'}}
                >
                  Launch Snow Drive
                </button>
              </div>

              <div className="lg:col-span-7">
                <ReserveForm
                  selectedPaint={selectedPaint}
                  onSelectPaint={handleSelectPaint}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DCE2EC] bg-[#EEF2F7] py-12">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-tight text-[#0C0F14]"
            >
              Tundra
            </a>
            <p className="mt-1 text-xs text-[#667085] tabular-nums">
              5.20 m L · 2.22 m W · 1.90 m H · Interactive Three.js Showcase
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#475467]">
            <a href="#overview" className="transition-colors hover:text-[#0C0F14]">
              Overview
            </a>
            <a href="#design" className="transition-colors hover:text-[#0C0F14]">
              Design
            </a>
            <a href="#specs" className="transition-colors hover:text-[#0C0F14]">
              Specs
            </a>
            <a href="#configure" className="transition-colors hover:text-[#0C0F14]">
              Configure
            </a>
            <a href="#reserve" className="transition-colors hover:text-[#0C0F14]">
              Reserve
            </a>
          </nav>

          <p className="text-xs text-[#667085] tabular-nums">© 2026 Tundra Concept</p>
        </div>
      </footer>
    </div>
  );
}
