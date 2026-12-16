export type CategoryId =
  | 'all'
  | 'sets'
  | 'tops'
  | 'dresses'
  | 'outerwear'
  | 'bottoms'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه استایل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک، ست‌های پیشنهادی و اکسسوری‌های منتخب هانیا استور',
  },
  {
    id: 'sets',
    title: 'ست‌های آماده استایل',
    shortTitle: 'ست‌ها',
    description: 'ترکیب‌های هماهنگ و آماده پوشیدن با پیشنهاد استایل هانیا',
  },
  {
    id: 'tops',
    title: 'شومیز و بافت',
    shortTitle: 'بالاتنه',
    description: 'شومیزهای نخی پاپلین، کاردیگان‌های لطیف و مدل‌های روزمره',
  },
  {
    id: 'dresses',
    title: 'پیراهن و سارافون',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی ساتن و مدل‌های شیک مناسب مهمانی و قرارهای خاص',
  },
  {
    id: 'outerwear',
    title: 'کت و ترنچ‌کت',
    shortTitle: 'رویه',
    description: 'کت‌های جین دخترانه، بلیزرهای خوش‌دوخت و ترنچ‌کت‌های کلاسیک',
  },
  {
    id: 'bottoms',
    title: 'شلوار و دامن',
    shortTitle: 'پایین‌تنه',
    description: 'شلوارهای پارچه‌ای وایدلگ و دامن‌های پلیسه خوش‌فرم',
  },
  {
    id: 'accessories',
    title: 'کیف، شال و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'تکمیل‌کننده‌های ظریف استایل از کیف کراس‌بادی تا شال ابریشمی',
  },
];
