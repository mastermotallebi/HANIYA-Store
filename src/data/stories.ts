import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'shirt'
  | 'crown'
  | 'bag'
  | 'layers'
  | 'heart'
  | 'palette'
  | 'ribbon';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-signature-set',
    title: 'ست امضای هانیا',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-h-1-1',
        headline: 'ست کت بلیزر و شلوار وایدلگ رزگلد',
        caption: 'ترکیب آماده با تن‌خور کشیده و رنگ گرم که برای قرار کاری و دورهمی کاملاً هماهنگ است.',
        accentLabel: 'پیشنهاد استایلیست',
        targetProductId: 'haniya-blazer-suit',
        gradientClass: 'from-[#24171e] via-[#51253d] to-[#2b1822]',
      },
      {
        id: 'st-h-1-2',
        headline: 'من برات استایل می‌کنم، تو فقط آماده شو',
        caption: 'در صفحه هر محصول پیشنهاد ست و سایزبندی دقیق قرار دارد تا انتخاب ساده‌تر شود.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'haniya-linen-set',
        gradientClass: 'from-[#291822] via-[#662c4a] to-[#24171e]',
      },
    ],
  },
  {
    id: 'story-linen-set',
    title: 'ست لنین رز',
    icon: 'layers',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-h-2-1',
        headline: 'ست دو تکه شومیز لنین و شلوار کرم',
        caption: 'ترکیب خنک، مینیمال و بی‌دردسر در تناژ رز خاکی و کرم استخوانی.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'haniya-linen-set',
        gradientClass: 'from-[#2e1c26] via-[#5c2c44] to-[#24171e]',
      },
    ],
  },
  {
    id: 'story-satin-dress',
    title: 'پیراهن ساتن',
    icon: 'crown',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-h-3-1',
        headline: 'پیراهن میدی چپ‌وراست مدل ویولت',
        caption: 'ریزش نرم پارچه ساتن با دراپه کمر برای مهمانی‌ها و عصرهای خاص.',
        accentLabel: 'مجلسی و شیک',
        targetProductId: 'haniya-satin-dress',
        gradientClass: 'from-[#26161f] via-[#4f2238] to-[#24171e]',
      },
    ],
  },
  {
    id: 'story-pleated-look',
    title: 'شومیز و پلیسه',
    icon: 'heart',
    slides: [
      {
        id: 'st-h-4-1',
        headline: 'ترکیب دخترانه شومیز پاپلین و دامن پلیسه',
        caption: 'تضاد لطیف کرم روشن با یاسی خاکی؛ استایلی جوان‌پسند و راحت.',
        accentLabel: 'لوک رمانتیک',
        targetProductId: 'haniya-pleated-set',
        gradientClass: 'from-[#2c1a24] via-[#5a3249] to-[#24171e]',
      },
    ],
  },
  {
    id: 'story-denim-girl',
    title: 'کت جین کراپ',
    icon: 'shirt',
    slides: [
      {
        id: 'st-h-5-1',
        headline: 'کت جین دخترانه شست‌روشن اسکای',
        caption: 'بهترین همراه شلوارهای فاق بلند و دامن‌های میدی برای استایل کژوال شهری.',
        accentLabel: 'کژوال ترند',
        targetProductId: 'haniya-denim-cropped',
        gradientClass: 'from-[#241820] via-[#3a2841] to-[#24171e]',
      },
    ],
  },
  {
    id: 'story-mini-bag',
    title: 'کیف مینی رز',
    icon: 'bag',
    badge: 'ست‌پذیر',
    slides: [
      {
        id: 'st-h-6-1',
        headline: 'کیف کراس‌بادی کرم با روبان ابریشمی',
        caption: 'جزئیات ظریفی که هر استایل ساده‌ای را یک پله خاص‌تر نشان می‌دهد.',
        accentLabel: 'اکسسوری منتخب',
        targetProductId: 'haniya-crossbody-bag',
        gradientClass: 'from-[#2a1a22] via-[#5e3148] to-[#24171e]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ‌کت کلاسیک',
    icon: 'palette',
    slides: [
      {
        id: 'st-h-7-1',
        headline: 'ترنچ‌کت شتری روشن کمربنددار',
        caption: 'آیتم همیشگی کمد کپسولی که روی پیراهن، شلوار وایدلگ و دامن عالی می‌نشیند.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'haniya-trench-sand',
        gradientClass: 'from-[#2b1b23] via-[#563340] to-[#24171e]',
      },
    ],
  },
  {
    id: 'story-silk-shawl',
    title: 'شال ابریشمی',
    icon: 'ribbon',
    slides: [
      {
        id: 'st-h-8-1',
        headline: 'شال رز پاستلی ضدلغزش',
        caption: 'تکمیل‌کننده هماهنگ پالت رنگی رز و کرم در استایل‌های روزمره.',
        accentLabel: 'نکته استایل',
        targetProductId: 'haniya-silk-shawl',
        gradientClass: 'from-[#291721] via-[#6b2d4d] to-[#24171e]',
      },
    ],
  },
];
