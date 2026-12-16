export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  latinBadge: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  featuredProductId: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'haniya_store',
  persianName: 'هانیا استور',
  latinName: 'haniyastore.ir',
  latinBadge: 'HANIYA Store',
  domainTitle: 'پوشاک و استایل زنانه و دخترانه',
  slogan: 'من برات استایل می‌کنم، تو فقط آماده شو',
  description:
    'فروشگاه آنلاین پوشاک زنانه و دخترانه هانیا استور با تمرکز بر استایل‌های خاص، مدرن و ترند؛ همراه با پیشنهادهای ست و ترکیب لباس برای انتخاب راحت‌تر و ساخت استایل شخصی شما.',
  previewNotice:
    'پیش‌نمایش طراحی هانیا استور؛ محصولات، قیمت‌ها و مشخصات این نسخه برای نمایش چیدمان و تجربه خرید به‌صورت نمونه درج شده‌اند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/883244245_18106138001271693_80999941470425576_n_e079f416.jpg`,
  featuredProductId: 'haniya-linen-set',
  palette: {
    primary: '#ba4778',
    primaryHover: '#9e3563',
    primarySoft: 'rgba(186, 71, 120, 0.1)',
    secondary: '#7d3f5c',
    background: '#fdf9fb',
    surface: '#ffffff',
    surfaceAlt: '#f8eef3',
    text: '#23171d',
    muted: '#6e5662',
    border: '#eedce5',
    dark: '#24171e',
    darkElevated: '#32212a',
  },
  searchKeywords: [
    'ست لنین دو تکه',
    'پیراهن ساتن',
    'کت جین دخترانه',
    'دامن پلیسه و شومیز',
    'ترنچ‌کت بهاره',
    'کیف کراس‌بادی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
