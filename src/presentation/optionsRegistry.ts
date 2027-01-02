export type OptionId = 'option1' | 'option2';
export type AppView = 'cover' | OptionId;
export type PreviewDevice = 'desktop' | 'mobile';

export interface DesignOptionMeta {
  id: OptionId;
  number: string;
  label: string;
  title: string;
  filenameSlug: string;
  previewWidth: number;
  previewHeight: number;
}

export const DESIGN_OPTIONS: DesignOptionMeta[] = [
  {
    id: 'option1',
    number: '01',
    label: 'Option 1',
    title: 'Full Resort Showcase',
    filenameSlug: 'ocean-paradise-option-1-full-resort-showcase',
    previewWidth: 1440,
    previewHeight: 900,
  },
  {
    id: 'option2',
    number: '02',
    label: 'Option 2',
    title: 'Streamlined Beachfront',
    filenameSlug: 'ocean-paradise-option-2-streamlined-beachfront',
    previewWidth: 1440,
    previewHeight: 900,
  },
];

export const PRESENTATION_BRAND = {
  name: 'Ocean Paradise Resort & Spa',
  location: 'Pwani Mchangani, Zanzibar',
  logoSrc: '/images/opr/opr-logo-new.png',
  title: 'Homepage Options',
  allPdfFilename: 'ocean-paradise-homepage-options-deck.pdf',
};

export function resolvePreviewDevice(): PreviewDevice | null {
  if (typeof window === 'undefined') return null;
  const param = new URLSearchParams(window.location.search).get('preview')?.toLowerCase();
  if (param === 'desktop' || param === 'mobile') return param;
  return null;
}

export function isCaptureMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('capture') === '1';
}

export function buildPreviewUrl(optionId: OptionId, device: PreviewDevice): string {
  return `/?view=${encodeURIComponent(optionId)}&preview=${encodeURIComponent(device)}`;
}

export function buildCaptureUrl(optionId: OptionId): string {
  return `/?view=${encodeURIComponent(optionId)}&capture=1`;
}
