import React, { useState } from 'react';
import { ArrowUpRight, FileDown, Images, X } from 'lucide-react';
import {
  DESIGN_OPTIONS,
  DesignOptionMeta,
  OptionId,
  PRESENTATION_BRAND,
} from './optionsRegistry';
import { DeviceMockupPair } from './DeviceMockupPair';
import {
  exportAllJpgs,
  exportAllPdfDeck,
  exportOptionJpg,
  exportOptionPdf,
  ExportProgress,
} from './exportEngine';

interface CoverPageProps {
  onOpenOption: (optionId: OptionId) => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onOpenOption }) => {
  const [exportProgress, setExportProgress] = useState<ExportProgress | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const isExporting = exportProgress !== null;

  const runExport = async (task: (onProgress: (p: ExportProgress) => void) => Promise<void>) => {
    if (isExporting) return;
    setExportError(null);
    setExportProgress({ label: 'Preparing export…', percent: 12 });
    try {
      await task((p) => setExportProgress(p));
      window.setTimeout(() => setExportProgress(null), 450);
    } catch (err) {
      setExportProgress(null);
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Export failed. Please try again.';
      setExportError(message);
    }
  };

  const handleOptionJpg = (option: DesignOptionMeta) => {
    void runExport((onProgress) => exportOptionJpg(option, onProgress));
  };

  const handleOptionPdf = (option: DesignOptionMeta) => {
    void runExport((onProgress) => exportOptionPdf(option, onProgress));
  };

  const handleAllJpgs = () => {
    void runExport((onProgress) => exportAllJpgs(DESIGN_OPTIONS, onProgress));
  };

  const handleAllPdf = () => {
    void runExport((onProgress) => exportAllPdfDeck(DESIGN_OPTIONS, onProgress));
  };

  return (
    <main className="min-h-screen w-full bg-[#F6F4EF] text-[#1D232A] flex flex-col justify-center px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
      <div className="w-full max-w-[1340px] mx-auto">
        {/* Centered Headerless Title Block */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <img
            src={PRESENTATION_BRAND.logoSrc}
            alt={PRESENTATION_BRAND.name}
            width={190}
            height={70}
            className="h-14 sm:h-16 w-auto object-contain mb-5"
          />

          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-normal tracking-[-0.015em] leading-[1.12] text-[#1D232A] text-balance mb-6">
            {PRESENTATION_BRAND.title}
          </h1>

          <div className="flex items-center justify-center gap-2.5">
            <button
              type="button"
              disabled={isExporting}
              onClick={handleAllPdf}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.02em] text-white bg-[#1F335C] hover:bg-[#162544] disabled:opacity-55 disabled:cursor-not-allowed transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F335C]"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All PDF</span>
            </button>

            <button
              type="button"
              disabled={isExporting}
              onClick={handleAllJpgs}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.02em] text-[#1D232A] bg-[#FBF9F5] border border-[#D4CEC2] hover:border-[#1F335C] hover:text-[#1F335C] disabled:opacity-55 disabled:cursor-not-allowed transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F335C]"
            >
              <Images className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All JPGs</span>
            </button>
          </div>

          {/* Minimal Inline Progress Bar (shown only while exporting) */}
          {exportProgress && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 w-full max-w-[340px]"
            >
              <div className="h-[3px] w-full bg-[#E1DCD2] overflow-hidden rounded-full">
                <div
                  className="h-full bg-[#1F335C] transition-all duration-300 ease-out"
                  style={{ width: `${Math.max(8, Math.min(100, exportProgress.percent))}%` }}
                />
              </div>
              <div className="mt-2 text-[11px] font-medium text-[#64615A] tabular-nums">
                {exportProgress.label}
              </div>
            </div>
          )}

          {/* Dismissible Export Error Message */}
          {exportError && (
            <div
              role="alert"
              className="mt-5 inline-flex items-center gap-3 px-4 py-2.5 bg-[#FDF3F2] border border-[#E6C5C1] text-[#8A2C22] text-xs rounded-sm max-w-md"
            >
              <span className="text-left">{exportError}</span>
              <button
                type="button"
                aria-label="Dismiss error message"
                onClick={() => setExportError(null)}
                className="p-0.5 hover:opacity-70 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Balanced 2-Column Options Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 xl:gap-16 items-start">
          {DESIGN_OPTIONS.map((option) => (
            <div key={option.id} className="flex flex-col min-w-0">
              <DeviceMockupPair option={option} onOpen={onOpenOption} />

              {/* Hairline Divider + Single Clean Row */}
              <div className="mt-5 pt-4 border-t border-[#DDD8CE] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                <div className="min-w-0 flex items-baseline gap-2 text-sm whitespace-nowrap truncate">
                  <span className="text-xs font-medium text-[#64615A] tabular-nums shrink-0">
                    {option.number}
                  </span>
                  <span className="text-[#BDB6A8] shrink-0" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-[#1D232A] shrink-0">
                    {option.label}
                  </span>
                  <span className="text-[#BDB6A8] shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span className="font-display text-[15px] text-[#3E3C37] truncate">
                    {option.title}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenOption(option.id)}
                    className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 text-xs font-medium text-white bg-[#1F335C] hover:bg-[#162544] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F335C]"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={() => handleOptionJpg(option)}
                    className="inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#1D232A] bg-[#FBF9F5] border border-[#D4CEC2] hover:border-[#1F335C] hover:text-[#1F335C] disabled:opacity-55 disabled:cursor-not-allowed transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F335C]"
                  >
                    JPG
                  </button>

                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={() => handleOptionPdf(option)}
                    className="inline-flex items-center justify-center min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#1D232A] bg-[#FBF9F5] border border-[#D4CEC2] hover:border-[#1F335C] hover:text-[#1F335C] disabled:opacity-55 disabled:cursor-not-allowed transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F335C]"
                  >
                    PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
