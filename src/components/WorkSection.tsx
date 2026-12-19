import {useEffect, useState} from 'react';
import {ArrowUpRight, ImageIcon, X} from 'lucide-react';
import {CASE_STUDIES, type CaseStudy, type WorkCategory} from '../data/siteData';

const CATEGORIES: WorkCategory[] = ['All', 'Editorial', 'Product', 'Hospitality'];

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

function ResilientImage({src, alt, fallbackLabel, className = ''}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#EEF2F6] text-[#475467] ${className}`}
      >
        <ImageIcon className="h-6 w-6 text-[#667085]" aria-hidden="true" />
        <span className="text-xs font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeCategory);

  useEffect(() => {
    if (!selectedStudy) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedStudy(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedStudy]);

  return (
    <section id="work" className="border-t border-[#E4E7EC] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8]">Selected Work</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#101828] [text-wrap:balance] md:text-4xl">
              Recent sites measured by speed and real outcomes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by category"
            className="inline-flex items-center gap-1 self-start rounded-lg bg-[#EEF1F5] p-1 md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isActive
                      ? 'bg-white text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="group flex flex-col border border-[#E4E7EC] bg-white transition-colors duration-150 hover:border-[#CFD5DF]"
            >
              <button
                type="button"
                onClick={() => setSelectedStudy(study)}
                className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F6]">
                  <ResilientImage
                    src={study.image}
                    alt={study.imageAlt}
                    fallbackLabel={study.fallbackLabel}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#667085]">
                    <span>{study.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{study.year}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#101828]">
                    {study.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                    {study.summary}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-4 border-t border-[#F2F4F7] pt-4">
                      <span className="text-sm font-medium text-[#101828] tabular-nums">
                        {study.metric}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#475467] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101828]/55 p-4 backdrop-blur-[2px] md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedStudy(null);
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#E4E7EC] bg-white shadow-xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF2F6]">
              <ResilientImage
                src={selectedStudy.image}
                alt={selectedStudy.imageAlt}
                fallbackLabel={selectedStudy.fallbackLabel}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/95 text-[#101828] border border-[#E4E7EC] transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085]">
                <span>{selectedStudy.client}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedStudy.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedStudy.year}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedStudy.stack}</span>
              </div>

              <h3
                id="case-study-modal-title"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#101828] md:text-3xl"
              >
                {selectedStudy.title}
              </h3>

              <p className="mt-3 text-base font-medium text-[#1D4ED8] tabular-nums">
                {selectedStudy.metric}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E4E7EC] pt-6 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold text-[#101828]">The challenge</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                    {selectedStudy.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#101828]">Our approach</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                    {selectedStudy.approach}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E4E7EC] pt-6">
                <h4 className="text-sm font-semibold text-[#101828]">Measured outcomes</h4>
                <ul className="mt-3 space-y-2 text-sm text-[#344054]">
                  {selectedStudy.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#1D4ED8]" aria-hidden="true" />
                      <span className="tabular-nums">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E7EC] pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  className="min-h-[40px] px-4 py-2 text-sm font-medium text-[#475467] transition-colors hover:text-[#101828]"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedStudy(null)}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1D4ED8] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF]"
                >
                  Discuss a Similar Build
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
